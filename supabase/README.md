# Supabase setup

1. Create a Supabase project in your own account.
2. Open **SQL Editor** in the Supabase dashboard.
3. Run `migrations/202612250001_marketplace_foundation.sql`.
4. In **Project Settings → API**, copy the Project URL and publishable/anon key.
5. Add them to `.env.local` as `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
6. Set the Auth site URL to your site and add `/auth/callback` to allowed redirect URLs.
7. Configure email delivery and test signup, email confirmation, sign-in and sign-out.

## Security

- Never expose or commit the Supabase service-role key.
- Row-level security is enabled on every marketplace table.
- Browser users cannot directly create or update orders or payment state.
- New accounts start with the buyer role. Seller status must be granted by trusted administrative logic.
- The SQL migration is committed but has **not** been run against a live Supabase project.
- Digital-file storage and purchase-authorized download links will be configured later.