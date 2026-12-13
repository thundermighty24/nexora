# NEXORA Business Readiness & Marketplace Launch Plan

Status: Planning and sandbox preparation only. NEXORA is not represented as a registered legal entity by this document. Live payment collection and seller payouts remain disabled.

## Business direction

NEXORA is intended to operate as an India-based digital-products marketplace. Customers may use one account as both buyer and seller, subject to role-based permissions and seller onboarding. The platform owner retains restricted oversight of marketplace operations, financial settings, disputes, ledger, and payout approvals.

Commercial policy proposed by the owner:
- Platform commission: 10% of eligible completed sale value.
- Seller gross share: 90%, before provider fees, refunds, taxes and adjustments.
- Seller payout cadence: weekly.
- Proposed reserve / dispute hold: 7 days after provider-confirmed payment.
- Existing manual UPI/GPay test approvals are not real collections and must never create provider-backed earnings or ledger revenue.
- Live payments and automated payouts remain disabled until legal/provider onboarding, sandbox tests, security review and explicit release approval are complete.

## Legal structure decision (India)

The founder must choose and register an appropriate structure before applying for marketplace payment-provider onboarding. Do not claim NEXORA is registered until the relevant authority issues the registration.

Options to discuss with a Chartered Accountant / Company Secretary:
1. Sole proprietorship: usually the simplest route for one owner beginning a small business; the owner and business are not separate legal persons, and personal liability is generally unlimited.
2. LLP: useful where two or more partners want a registered entity with limited liability and a partnership-style operating model.
3. Private limited company: a separate legal entity often better suited to multiple shareholders, outside investment and formal scaling, but has higher ongoing compliance and filing obligations.

Decision criteria: number of founders/owners, liability exposure, expected revenue, investment plans, compliance budget, ownership of intellectual property, and provider onboarding requirements. Do not choose a structure solely to satisfy a payment provider without professional advice.

## Tax and regulatory review required

Before live marketplace operation, obtain written advice from an Indian CA/tax professional and, where appropriate, a lawyer on:
- GST registration and classification of each digital product (downloadable software, templates, media, courses, services, etc.).
- Whether NEXORA is an electronic commerce operator for the proposed supply model, and the applicable GST registration, TCS, invoicing and return obligations.
- Whether individual sellers can be onboarded and settled under the proposed product categories and seller turnover profiles.
- Income-tax reporting, TDS/TCS applicability, seller statements and record retention.
- Consumer protection, cancellation/refund terms, digital-content delivery, grievance handling, privacy policy, terms of use and prohibited/restricted products.
- Applicable RBI/payment-aggregator and payment-provider requirements. Use only provider-approved marketplace split-settlement flows; do not collect seller funds into a personal account for informal onward distribution.

GST treatment can depend on whether the underlying supply is goods, services, digital content, or another category and on the exact marketplace arrangement. Do not rely on generic turnover thresholds as a substitute for classification advice.

## Provider evaluation

Primary candidate: Cashfree Payments Easy Split.
- Official product information describes marketplace collection, commission deduction, vendor splits, vendor settlements, refunds and reconciliation.
- Confirm in writing that NEXORA's chosen legal entity, digital-download product categories, seller KYC model, 10% commission, weekly settlement cadence and requested 7-day reserve/hold are supported.
- Confirm all fees, settlement schedules, refund/chargeback adjustments, onboarding documents and any minimum volume or risk requirements.

Alternative: Razorpay Route.
- Official product information describes linked accounts, payment splits, transfers, settlement controls, reversals and reconciliation.
- Obtain written confirmation of eligibility, digital-product category acceptance, settlement deferral and weekly payout support before choosing.

No provider is selected or approved yet. Public feature descriptions do not guarantee underwriting approval or a specific settlement schedule.

## Implementation sequence

### Stage A — no-money development
- Keep payment mode disabled in the owner finance settings.
- Keep all existing test approvals excluded from the live financial ledger.
- Review role boundaries: a customer can act as buyer and, after seller onboarding, seller; owner-only controls remain inaccessible to ordinary users.
- Keep financial tables owner-only / backend-only under row-level security.
- Keep ledger append-only and require verified backend events for financial postings.
- Prepare seller dashboard with clearly separated gross sales, platform commission, pending reserve, available balance, refunds/adjustments and payout history. Show estimates as estimates until provider settlement is confirmed.
- Prepare owner reconciliation, dispute and payout approval views using test fixtures only.

### Stage B — provider sandbox
- Complete legal entity and provider onboarding.
- Store provider test secrets only in Supabase Edge Function secrets.
- Implement server-created checkout/order intents with server-calculated amount, currency, seller, commission and policy snapshot.
- Verify webhook signatures server-side; deduplicate event IDs and enforce amount/currency/order matching and idempotency.
- Test success, failure, duplicate/out-of-order webhooks, mismatched amount/currency, cancellation, partial/full refunds, chargebacks, disputes, payout failures and reconciliation.
- Grant downloads only after provider-confirmed successful payment.
- Validate 7-day hold and weekly payout eligibility against provider-supported settlement controls. If provider cannot support the requested timing, do not promise it to sellers.

### Stage C — controlled production release
- Obtain provider approval for the exact marketplace business model and product category.
- Complete legal, tax, privacy, consumer-terms and security review.
- Verify seller KYC and payout-account onboarding is performed through approved provider flows.
- Reconcile test results and obtain explicit owner sign-off.
- Enable live credentials only in server-side secrets after all gates pass. A frontend setting must never unlock live payments.
- Start with a small controlled pilot and daily reconciliation before wider launch.

## Financial definitions

For an eligible completed sale with gross amount G and commission rate r:
- Platform gross commission = round(G × r, 2).
- Seller gross share = G − platform gross commission.
- Seller payable = seller gross share less applicable seller-side refunds, chargebacks and contractually agreed adjustments.
- Platform net revenue is not the same as gross commission; subtract platform-borne provider fees, refunds, taxes and operating costs.

## Founder information needed before legal registration/provider applications

The founder should confirm:
- Whether there is one founder or multiple owners.
- Whether the founder wants to begin with a simple single-owner structure or expects co-founders/investors.
- Exact digital product categories to be allowed at launch.
- Whether sellers will be individuals, registered businesses, or both.
- Proposed business/trading name and business address (do not publish private residential details in the app).
- Whether a CA/CS is already advising on GST and entity setup.

Do not collect Aadhaar, PAN, bank details, passwords, UPI PINs or provider credentials in this planning document or in public frontend code.
