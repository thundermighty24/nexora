# NEXORA

Independent private repository for NEXORA. This project is separate from Followbulk and Diff Checker.

## Phase 1 — Foundation
- Responsive web interface
- Supabase email/password authentication
- LicenseVault: create, list and delete licence records
- ExpiryPing: create, list and delete important document records
- Workspace-scoped data queries using Supabase Row Level Security
- Dashboard counts and 30-day upcoming deadline count

## Stack
- Static HTML, CSS and JavaScript
- Supabase Auth + PostgreSQL
- Supabase JavaScript v2 CDN

## Deploy
This is a static site. A compatible static host can deploy the repository root with no build command and `/` as the output directory. GitHub Pages is intentionally not used for a commercial SaaS product.

## Security and beta limitations
- Browser code contains only the Supabase publishable key, never a service-role key.
- Database policies must remain enabled and be reviewed before production.
- Do not enter passwords, payment-card data or plaintext licence keys.
- Configure Supabase Auth site URL and redirect URLs before enabling public signups.
- Automated email reminders, notification scheduling, payment processing, GPay QR/manual verification, warranty management, bill reminders, website monitoring and digital download delivery are not yet implemented.
- Free provider tiers have quotas, may pause or change, and are not a guarantee of production uptime.

## Expiry reminders — Phase 1 update
- Database triggers queue 30-day, 7-day and 1-day reminders for licence and document expiry dates.
- A PostgreSQL cron job checks the queue every 15 minutes and writes due items to the recipient's in-app notification log.
- The dashboard includes a notification centre.
- These are in-app notifications only. Email, SMS and push delivery are not configured.
- Apply the SQL migration in `supabase/migrations/20261212000000_nexora_expiry_notifications_v1.sql` to a fresh environment; the current linked Supabase project has already had the migration applied.
