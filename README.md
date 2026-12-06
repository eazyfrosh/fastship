# FastShip Logistics

A full-stack shipment tracking and administration platform built with Next.js App Router, React, TypeScript, Tailwind CSS, PostgreSQL, Prisma, Auth.js, Zod, React Hook Form, Lucide, and Recharts.

## Included

- Responsive public site: home, about, services, contact, and tracking
- Tracking by tracking number, waybill, manifest, or OTP-protected mobile lookup
- Privacy-safe public responses with loading, validation, not-found, server, network, and retry states
- Direct tracking links such as `/track-shipment?tracking=FS123456789`
- Auth.js credentials authentication with bcrypt password hashing and JWT sessions
- Protected admin dashboard, charts, shipment table, filters, CRUD, status events, settings, reports, and customers
- PostgreSQL constraints and indexes, Prisma migrations, audited changes, and preserved tracking history
- Proof-of-delivery uploads with MIME/size validation and explicit public approval
- Configurable branding/contact environment values and persisted operational settings
- Fictional demo shipment `FS123456789`, clearly labeled in the public UI

## Local setup

1. Copy `.env.example` to `.env` and replace `NEXTAUTH_SECRET` and `DEMO_ADMIN_PASSWORD`.
2. Start PostgreSQL: `docker compose up -d postgres`.
3. Run `npm install`, `npm run db:generate`, `npm run db:deploy`, `npm run db:seed`, then `npm run dev`.
4. Open `http://localhost:3000`. The admin portal is `/login`; credentials are the two `DEMO_ADMIN_*` values from your `.env`.

## Environment

`DATABASE_URL`, `NEXTAUTH_URL`, `NEXTAUTH_SECRET`, `DEMO_ADMIN_EMAIL`, and `DEMO_ADMIN_PASSWORD` are required for local initialization. Public branding and tracking prefix keys are documented in `.env.example`. Mobile lookup requires `SMS_API_URL` and `SMS_API_KEY`; the OTP is never returned to the browser or written to application output.

## Validation

Run `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build`. Database-dependent integration checks additionally require a migrated and seeded PostgreSQL service.

## Deploying on Vercel

1. Import `https://github.com/eazyfrosh/fastship` in Vercel. The repository pins Node.js 26 and includes its Vercel build configuration.
2. Add a managed PostgreSQL database and copy its connection string into `DATABASE_URL` for Production, Preview, and Development.
3. Add `NEXTAUTH_SECRET` using a long random value. Set `NEXTAUTH_URL` to the production deployment URL or custom domain.
4. Add the remaining values from `.env.example`. `SMS_API_URL` and `SMS_API_KEY` are optional unless mobile OTP lookup is enabled.
5. Deploy. Vercel runs `npm install`, generates the Prisma client, and then builds Next.js.
6. Apply the database schema once with `npm run db:deploy` while connected to the production database. Run `npm run db:seed` only if the labeled demo administrator and shipment are wanted.

The public marketing pages deploy without a database connection, but tracking, authentication, and administration require `DATABASE_URL` and an initialized schema.

For another Node-compatible host, set the same environment variables and run `npm run db:deploy` during release.

The built-in proof store writes outside the public directory and serves only approved records through a guarded route. For horizontally scaled production, replace the file write in `src/app/api/admin/shipments/[id]/proof/route.ts` with private S3/R2/Blob storage while retaining MIME/size checks and the database approval flag.

Security checklist: use long random secrets, PostgreSQL TLS and restricted networking, a production SMS provider, a distributed rate limiter for multiple server instances, private proof storage, and independent backups.

## Demo data policy

The seed is fictional and marked with `isDemo = true`. Production shipment creation never sets that flag. Delete the demo record from the admin portal if it is not wanted after setup.
