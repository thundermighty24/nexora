# NEXORA Marketplace Payments & Finance Design

Status: Phase 1 finance foundation implemented; live payment collection and payouts are DISABLED.

## Approved product rules
- Platform commission: 10% (1,000 basis points), configurable by the platform owner for future transactions.
- Seller share: 90% before provider fees, taxes, refunds and adjustments.
- Payout cadence: weekly.
- Proposed dispute/refund reserve: 7 days after provider-confirmed payment.
- Existing manual UPI/GPay test approvals: excluded from the financial ledger and seller earnings.
- Live payments: hard-locked off until provider onboarding, test-mode verification, legal/compliance review and explicit release approval.

## Recommended India provider evaluation
Evaluate marketplace/split-settlement products, not an ordinary merchant QR or single-merchant payment link:
1. Cashfree Payments Easy Split: publicly describes collecting buyer payments, deducting marketplace commissions, splitting settlements to vendors, refund handling and webhook reconciliation.
2. Razorpay Route: publicly describes linked-account transfers, commission collection and marketplace refund/settlement workflows.
Do not assume either provider will approve NEXORA. Obtain written confirmation that the proposed legal entity, digital-download category, seller onboarding model, split settlements and weekly settlement/hold requirements are supported. Provider underwriting and KYC decide availability.

## Target transaction flow
1. Buyer selects a published product. Backend snapshots seller, product, price, currency, commission basis points and applicable policy version. Browser values are never authoritative.
2. Backend creates a provider order using a server-held test/live secret. The browser never receives a provider secret or controls the amount/split.
3. Provider webhook signature is verified server-side. Deduplicate by provider event ID and reconcile amount, currency, order ID and payment ID against the pending purchase.
4. Only a verified successful payment creates immutable ledger entries: gross buyer payment, platform commission, seller pending share, and provider fee when known.
5. Product access is granted only after provider-confirmed payment; manual seller button approvals must not mark provider payments paid.
6. Seller net proceeds remain pending for the configured 7-day dispute window. An open dispute, refund or chargeback freezes the affected amount.
7. A weekly payout batch includes only matured, undisputed, non-refunded seller balances. Owner reviews and approves the batch; provider performs seller settlement to onboarded seller accounts.
8. Reconcile provider settlement reports and webhook events against the immutable ledger. Failed transfers remain payable, not silently marked paid.

## Finance model
For gross eligible sale G and commission rate r:
- Platform gross commission = round(G * r, 2)
- Seller gross share = G - platform gross commission
- Seller payable = seller gross share - seller-side refunds/chargebacks/adjustments - any contractually agreed seller fees
- Platform net revenue = platform gross commission - platform-borne provider fees/refunds/tax/operating costs
Provider fees, GST treatment, TDS/TCS applicability and seller tax documentation must be confirmed with the provider and a qualified Indian accountant before live operation. Do not label gross commission as net profit.

## Owner controls
Owner-only:
- Commission and hold policy for future orders
- Provider selection and onboarding/test status
- Gross collections, commission, seller pending/available/payable balances
- Immutable ledger, webhook receipt/reconciliation, refund and dispute queues
- Weekly payout batches, approval trail, provider transfer references and failures
- Audit trail for settings changes and payout approvals

Never store seller bank account numbers, UPI PINs, card data or provider secrets in browser storage or public tables. Use the provider's hosted seller KYC/onboarding flow; store only opaque provider account IDs and onboarding state in a restricted backend table. Provider secrets belong in Supabase Edge Function secrets.

## Security and release gates
- RLS on every exposed table; owner financial data is owner-only.
- Ledger entries are append-only; browser clients cannot insert/update/delete ledger or provider events.
- Purchase financial fields can only be changed by the trusted backend.
- Verify provider webhook signatures, deduplicate events, enforce idempotency, and reconcile amount/currency/order identity.
- Use separate test and live credentials. No live keys until onboarding is approved.
- Test success, failure, duplicate/out-of-order webhooks, amount mismatch, cancellation, partial/full refund, chargeback, open dispute, payout failure and reconciliation.
- Obtain provider written approval for the digital-goods category and payout timing. Review applicable RBI payment-aggregator rules, consumer/refund terms, privacy, tax and grievance obligations with qualified advisers.
- Do not activate live payments by changing a frontend setting. Release requires backend deployment, owner approval and a separate controlled server-side release change.

## Current implementation boundary
Implemented in Supabase:
- marketplace_finance_settings
- marketplace_finance_ledger
- marketplace_payout_batches and marketplace_payout_items
- marketplace_disputes
- marketplace_provider_events
- Purchase commission/payout metadata and a trigger preventing browser edits to financial fields
- Owner-only finance dashboard in the NEXORA app

Not yet implemented:
- Provider account onboarding or hosted checkout
- Payment intent/order creation
- Signature-verified webhook Edge Function
- Real financial ledger posting
- Automated weekly payout calculation or provider transfers
- Refund execution and dispute workflows

No real payment or payout can occur from the current implementation.