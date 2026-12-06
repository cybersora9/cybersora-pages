# VAT / sales tax: options (state of 06.12.2026)
**DRAFT: needs review by a professional (accountant).** Fees come from third-party articles and Stripe search snippets; check each vendor’s pricing page before deciding.

## Where I am
Prices on the site are final amounts: I am **not a VAT payer** in Poland. Selling digital goods abroad changes this: EU consumers are taxed by their own country’s VAT from the first euro (OSS), and several US states require sales tax on digital goods once a sales threshold is passed. Whether a Polish VAT exemption helps here must be checked by an accountant.

## Option A: Stripe Tax (I stay the seller)
- Stripe calculates and collects tax at checkout; **I** register in each place and file returns (or pay for filing).
- Pay-as-you-go in the US: **0.5% per transaction** (no-code) or **50¢ per transaction** (API), only where I am registered to collect. A subscription tier (Tax Complete, about $90–$1,500/month) adds registrations and filings. Source: Stripe pricing pages and summaries (stripe.com/tax/pricing, support.stripe.com “Understanding Stripe Tax pricing”).
- Plus normal Stripe processing fees. Pros: lowest fee, I keep the customer relationship. Cons: I carry the registrations, filings and liability.

## Option B: Merchant of record (they are the seller)
- A platform sells to the customer, handles all tax worldwide, and pays me the rest.
- Typical 2026 price: **about 5% + $0.50 per transaction** (Paddle, Lemon Squeezy); Polar and others vary (one source: 3.8% + $0.40 on a paid plan; Dodo about 4% + $0.40). Stripe has its own merchant-of-record product reported at **3.5% on top of Stripe processing**. Figures conflict between sources.
- Pros: no tax registrations, no filings, fewer legal duties. Cons: higher fee, the platform’s checkout and rules, some platforms restrict content types.

## Rough comparison on a $15 pack
Stripe Tax no-code: 0.5% = about 8¢ (+ processing). Merchant of record at ~5% + $0.50: about $1.25. For small cheap packs the fixed fee matters.

## Recommendation (to confirm with an accountant)
Start with a merchant of record while sales are small, because it removes tax registrations; revisit Stripe Tax when volume makes the fee significant.
Checkout and receipts will show the seller’s data taken from the payment configuration.
