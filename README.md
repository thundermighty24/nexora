# NEXORA — Digital Marketplace (beta)

NEXORA is a static website backed by Supabase Auth, PostgreSQL, Row Level Security and private object storage. The current build combines the original workspace tools with a digital marketplace for independent sellers and buyers.

## Current website

- Public product catalogue for published products.
- Email/password sign-in and account creation.
- Separate buyer and seller marketplace views.
- Seller applications and owner review.
- Seller product listings and private digital-file uploads.
- Test purchase requests and seller test approvals.
- Private downloads gated by approved purchase status.
- Owner-only marketplace finance overview and settings.
- Workspace records for licences, documents, warranties, bills, website monitors and in-app notifications.
- Theme selection and responsive layout.

## Marketplace test-mode rules

- Purchase requests are explicitly created with `payment_method = 'test_mode'`.
- Test approvals are not real payment confirmations.
- Existing manual test records remain excluded from the financial ledger.
- No payment gateway is connected.
- Live payments are disabled in the database and constrained to remain disabled.
- No seller payout execution is implemented.
- Proposed business settings are 10% commission, weekly payout cadence and a 7-day dispute hold. These are planning settings, not real settlement promises.
- Do not accept real money or promise seller payouts through this beta.

## Deployment and validation

- Static host: GitHub Pages.
- No build step is required.
- The GitHub Actions deployment workflow runs `node --check app.js` and `node tests/smoke.mjs` before publishing.
- Public website: https://thundermighty24.github.io/nexora/

## Security and beta limitations

- Browser code uses only the Supabase publishable key. Never place a service-role key or provider secret in frontend code.
- Product files are stored in the private `nexora-downloads` bucket (50 MB maximum; PDF, ZIP, DOCX, XLSX, PPTX, TXT, CSV, PNG and JPEG).
- RLS protects workspace, purchase and owner finance data. Privileged owner RPCs verify platform-admin status.
- Seller review updates are restricted by database triggers; financial snapshot fields cannot be edited by buyer or seller clients.
- Supabase leaked-password protection is currently reported as disabled and must be addressed before public launch.
- Review all security advisories and access policies before opening public signups.
- Configure and verify Supabase Auth site URL, redirect URLs, email delivery and abuse protections before public signups.
- Do not store passwords, payment card details, Aadhaar/PAN scans, UPI PINs or highly sensitive identity data in NEXORA.
- GitHub repository visibility is currently public; source code is publicly viewable. Keep all secrets out of the repository.
- Legal, tax, consumer-protection, privacy and payment-provider readiness must be reviewed before real commercial marketplace operations.

## Not yet implemented / not yet verified

- Real payment-provider checkout, webhooks, refunds and automated payouts.
- Seller KYC and provider-linked settlement onboarding.
- End-to-end browser tests using real buyer/seller accounts.
- Production email/SMS/push notifications.
- Automated website monitoring service.
- Independent security penetration test and live-site browser QA.

## Local checks

Run:

```sh
node --check app.js
node tests/smoke.mjs
```
