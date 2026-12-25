-- MarketHub Global: secure marketplace foundation
-- Apply this migration to a new Supabase project using the SQL editor.
create extension if not exists pgcrypto;

create type public.account_role as enum ('buyer', 'seller', 'admin');
create type public.store_status as enum ('pending', 'active', 'suspended');
create type public.product_kind as enum ('physical', 'digital');
create type public.product_status as enum ('draft', 'pending_review', 'active', 'rejected', 'archived');
create type public.seller_application_status as enum ('pending', 'approved', 'rejected');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  avatar_url text,
  country_code char(2),
  role public.account_role not null default 'buyer',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.seller_applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  business_name text not null,
  country_code char(2) not null,
  description text,
  status public.seller_application_status not null default 'pending',
  reviewer_note text,
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  unique (user_id)
);

create table public.stores (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null unique references public.profiles(id) on delete restrict,
  name text not null,
  slug text not null unique,
  description text,
  country_code char(2) not null,
  status public.store_status not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint stores_slug_format check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$')
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  description text,
  created_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  category_id uuid references public.categories(id) on delete set null,
  title text not null,
  slug text not null,
  description text not null,
  kind public.product_kind not null,
  price numeric(12,2) not null check (price >= 0),
  currency char(3) not null,
  inventory_quantity integer check (inventory_quantity is null or inventory_quantity >= 0),
  status public.product_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (store_id, slug),
  constraint physical_inventory_required check (kind <> 'physical' or inventory_quantity is not null)
);

create table public.product_media (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  storage_path text not null unique,
  alt_text text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.product_downloads (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null unique references public.products(id) on delete cascade,
  storage_path text not null,
  original_file_name text not null,
  content_type text,
  file_size_bytes bigint check (file_size_bytes is null or file_size_bytes >= 0),
  created_at timestamptz not null default now()
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  buyer_id uuid not null references public.profiles(id) on delete restrict,
  order_number text not null unique,
  status text not null default 'pending_payment'
    check (status in ('pending_payment','paid','processing','shipped','completed','cancelled','refunded','disputed')),
  currency char(3) not null,
  subtotal numeric(12,2) not null check (subtotal >= 0),
  shipping_total numeric(12,2) not null default 0 check (shipping_total >= 0),
  platform_fee numeric(12,2) not null default 0 check (platform_fee >= 0),
  total numeric(12,2) not null check (total >= 0),
  shipping_address jsonb,
  payment_provider text,
  payment_reference text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  store_id uuid references public.stores(id) on delete set null,
  product_title text not null,
  kind public.product_kind not null,
  quantity integer not null check (quantity > 0),
  unit_price numeric(12,2) not null check (unit_price >= 0),
  currency char(3) not null,
  created_at timestamptz not null default now()
);

create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  buyer_id uuid not null references public.profiles(id) on delete cascade,
  order_item_id uuid not null unique references public.order_items(id) on delete cascade,
  rating integer not null check (rating between 1 and 5),
  body text,
  created_at timestamptz not null default now(),
  unique (product_id, buyer_id)
);

create index products_store_status_idx on public.products(store_id, status);
create index products_category_idx on public.products(category_id);
create index orders_buyer_created_idx on public.orders(buyer_id, created_at desc);
create index order_items_store_idx on public.order_items(store_id);
create index reviews_product_idx on public.reviews(product_id);

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_updated_at before update on public.profiles
for each row execute function public.set_updated_at();
create trigger stores_updated_at before update on public.stores
for each row execute function public.set_updated_at();
create trigger products_updated_at before update on public.products
for each row execute function public.set_updated_at();
create trigger orders_updated_at before update on public.orders
for each row execute function public.set_updated_at();

-- Create a buyer profile automatically when Supabase Auth creates an account.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    coalesce(new.email, ''),
    nullif(new.raw_user_meta_data ->> 'full_name', '')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- Prevent account owners from changing their own role or email through profile updates.
create or replace function public.protect_profile_privileges()
returns trigger language plpgsql as $$
begin
  if auth.role() <> 'service_role' then
    if new.role is distinct from old.role then
      raise exception 'Account role can only be changed by marketplace administration';
    end if;
    if new.email is distinct from old.email then
      raise exception 'Email changes must be completed through account verification';
    end if;
  end if;
  return new;
end;
$$;

create trigger profiles_protect_privileges
before update on public.profiles
for each row execute function public.protect_profile_privileges();

-- Store status is controlled by trusted server-side administration, not store owners.
create or replace function public.protect_store_status()
returns trigger language plpgsql as $$
begin
  if auth.role() <> 'service_role' and new.status is distinct from old.status then
    raise exception 'Store status can only be changed by marketplace administration';
  end if;
  return new;
end;
$$;

create trigger stores_protect_status
before update on public.stores
for each row execute function public.protect_store_status();

alter table public.profiles enable row level security;
alter table public.seller_applications enable row level security;
alter table public.stores enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_media enable row level security;
alter table public.product_downloads enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.reviews enable row level security;

create policy "Profiles are visible to their owner"
on public.profiles for select to authenticated
using (id = (select auth.uid()));

create policy "Owners can update permitted profile fields"
on public.profiles for update to authenticated
using (id = (select auth.uid()))
with check (id = (select auth.uid()));

create policy "Users can create their own seller application"
on public.seller_applications for insert to authenticated
with check (user_id = (select auth.uid()) and status = 'pending');

create policy "Users can view their own seller application"
on public.seller_applications for select to authenticated
using (user_id = (select auth.uid()));

create policy "Public can view active stores"
on public.stores for select to anon, authenticated
using (status = 'active');

create policy "Owners can view their store"
on public.stores for select to authenticated
using (owner_id = (select auth.uid()));

create policy "Approved sellers can create a pending store"
on public.stores for insert to authenticated
with check (
  owner_id = (select auth.uid())
  and status = 'pending'
  and exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid()) and p.role in ('seller','admin')
  )
);

create policy "Owners can edit store details"
on public.stores for update to authenticated
using (owner_id = (select auth.uid()))
with check (owner_id = (select auth.uid()));

create policy "Categories are public"
on public.categories for select to anon, authenticated
using (true);

create policy "Active products are public"
on public.products for select to anon, authenticated
using (
  status = 'active'
  and exists (select 1 from public.stores s where s.id = store_id and s.status = 'active')
);

create policy "Store owners can view their products"
on public.products for select to authenticated
using (
  exists (select 1 from public.stores s where s.id = store_id and s.owner_id = (select auth.uid()))
);

create policy "Store owners can create draft products"
on public.products for insert to authenticated
with check (
  status = 'draft'
  and exists (select 1 from public.stores s where s.id = store_id and s.owner_id = (select auth.uid()) and s.status = 'active')
);

create policy "Store owners can update their draft products"
on public.products for update to authenticated
using (
  status in ('draft','rejected')
  and exists (select 1 from public.stores s where s.id = store_id and s.owner_id = (select auth.uid()))
)
with check (
  status in ('draft','pending_review','rejected')
  and exists (select 1 from public.stores s where s.id = store_id and s.owner_id = (select auth.uid()))
);

create policy "Store owners can delete draft products"
on public.products for delete to authenticated
using (
  status = 'draft'
  and exists (select 1 from public.stores s where s.id = store_id and s.owner_id = (select auth.uid()))
);

create policy "Media for active products is public"
on public.product_media for select to anon, authenticated
using (
  exists (select 1 from public.products p where p.id = product_id and p.status = 'active')
);

create policy "Store owners manage product media"
on public.product_media for all to authenticated
using (
  exists (
    select 1 from public.products p join public.stores s on s.id = p.store_id
    where p.id = product_id and s.owner_id = (select auth.uid())
  )
)
with check (
  exists (
    select 1 from public.products p join public.stores s on s.id = p.store_id
    where p.id = product_id and s.owner_id = (select auth.uid())
  )
);

-- Digital file metadata is never publicly readable. Download authorization is added with orders.
create policy "Store owners manage digital file metadata"
on public.product_downloads for all to authenticated
using (
  exists (
    select 1 from public.products p join public.stores s on s.id = p.store_id
    where p.id = product_id and s.owner_id = (select auth.uid())
  )
)
with check (
  exists (
    select 1 from public.products p join public.stores s on s.id = p.store_id
    where p.id = product_id and s.owner_id = (select auth.uid())
  )
);

create policy "Buyers can view their orders"
on public.orders for select to authenticated
using (buyer_id = (select auth.uid()));

create policy "Sellers can view orders containing their products"
on public.orders for select to authenticated
using (
  exists (
    select 1 from public.order_items oi
    join public.stores s on s.id = oi.store_id
    where oi.order_id = id and s.owner_id = (select auth.uid())
  )
);

create policy "Buyers can view their order items"
on public.order_items for select to authenticated
using (
  exists (select 1 from public.orders o where o.id = order_id and o.buyer_id = (select auth.uid()))
);

create policy "Sellers can view their order items"
on public.order_items for select to authenticated
using (
  exists (select 1 from public.stores s where s.id = store_id and s.owner_id = (select auth.uid()))
);

create policy "Product reviews are public"
on public.reviews for select to anon, authenticated
using (true);

create policy "Buyers can write reviews for their purchased items"
on public.reviews for insert to authenticated
with check (
  buyer_id = (select auth.uid())
  and exists (
    select 1 from public.order_items oi
    join public.orders o on o.id = oi.order_id
    where oi.id = order_item_id
      and oi.product_id = product_id
      and o.buyer_id = (select auth.uid())
      and o.status = 'completed'
  )
);

-- Explicitly grant only the operations used by the application roles.
grant usage on schema public to anon, authenticated;
grant select on public.categories, public.stores, public.products, public.product_media, public.reviews to anon, authenticated;
grant select, update on public.profiles to authenticated;
grant select, insert on public.seller_applications to authenticated;
grant select, insert, update on public.stores to authenticated;
grant select, insert, update, delete on public.products, public.product_media, public.product_downloads to authenticated;
grant select on public.orders, public.order_items to authenticated;
grant insert on public.reviews to authenticated;

-- Do not grant browser clients direct writes to orders or payment state.
