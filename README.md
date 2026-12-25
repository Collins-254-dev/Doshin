# MarketHub Global

MarketHub Global is being built as an international marketplace for physical products, digital products, and downloadable files.

## Current status

**Stage 1 — Project foundation:** repository setup, Next.js application shell, responsive landing page, and environment-variable template.

The current landing page is a front-end foundation. User accounts, product listings, checkout, seller payouts, and admin tools are not live yet.

## Planned technology

- Next.js 15 and React 19
- TypeScript
- Tailwind CSS
- Supabase for authentication, PostgreSQL, and private file storage
- A marketplace-capable payment provider, subject to country and account eligibility
- Vercel deployment

## Local development

1. Install Node.js 20.9 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Add credentials only for services you have created and are authorized to use.
5. Run `npm run dev` and open `http://localhost:3000`.

## Available scripts

- `npm run dev` — start the local development server.
- `npm run build` — create a production build.
- `npm run start` — serve a production build.
- `npm run lint` — run ESLint.
- `npm run typecheck` — run the TypeScript compiler without emitting files.

## Security and payments

Never commit API keys, passwords, service-role keys, webhook secrets, or other credentials. Keep privileged keys on the server only.

Real payments and seller payouts must remain disabled until an eligible payment provider account is approved, credentials are configured securely, and test transactions and webhook verification have passed. Country coverage, identity verification, fees, refunds, and payout availability must be confirmed with the provider.

## Roadmap

1. Project foundation and responsive storefront.
2. Database schema, authentication, roles, and access policies.
3. Product catalog, seller storefronts, and secure digital file storage.
4. Cart, checkout, order records, and payment-provider test integration.
5. Buyer and seller dashboards, order management, and admin controls.
6. Security review, automated tests, deployment, and mobile-app preparation.
