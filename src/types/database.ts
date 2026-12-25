export type AccountRole = "buyer" | "seller" | "admin";
export type StoreStatus = "pending" | "active" | "suspended";
export type ProductKind = "physical" | "digital";
export type ProductStatus = "draft" | "pending_review" | "active" | "rejected" | "archived";

export type Profile = {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  country_code: string | null;
  role: AccountRole;
  created_at: string;
  updated_at: string;
};

export type ProductSummary = {
  id: string;
  store_id: string;
  category_id: string | null;
  title: string;
  slug: string;
  description: string;
  kind: ProductKind;
  price: number;
  currency: string;
  inventory_quantity: number | null;
  status: ProductStatus;
  created_at: string;
  updated_at: string;
};