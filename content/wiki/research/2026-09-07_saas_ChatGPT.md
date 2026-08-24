# Editorial handoff

**Scheduled concept:** SaaS  
**Calendar date:** 2026-09-07  
**Priority / phase:** 58 / P2  
**Proposed page title:** SaaS: Recurring Software Economics From Contract to Retention  
**Recommended URL:** `/wiki/business-models/saas`  
**Primary keyword:** SaaS business model  
**Search intent:** Foundational business-model guidance. The reader wants to understand what makes software SaaS, how subscription and usage revenue are delivered and recognized, calculate retention and payback, plan gross margin, and avoid confusing annual billing with revenue.

**Suggested meta title:** SaaS Business Model for Startup Founders  
**Suggested meta description:** Understand SaaS delivery, recurring contracts, revenue recognition, retention, gross margin, CAC payback, and common failure modes.

---

# Complete wiki draft

---
title: "SaaS: Recurring Software Economics From Contract to Retention"
metaTitle: "SaaS Business Model for Startup Founders"
metaDescription: "Understand SaaS delivery, recurring contracts, revenue recognition, retention, gross margin, CAC payback, and common failure modes."
oneLiner: "Software as a Service provides ongoing access to centrally operated software and earns recurring or usage-based revenue while the provider remains responsible for delivery."
prereqs: ["Subscription Model", "Unit Economics", "Customer Success"]
tags: ["SaaS", "software as a service", "subscription", "ARR", "retention", "gross margin"]
readingTime: 13
lastUpdated: "2026-08-12"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/business-models/saas"
---

## Snapshot

**Software as a Service (SaaS)** gives customers ongoing access to software operated by the provider, usually through a browser, application, or API. The provider manages the underlying service; customers pay a subscription, usage fee, or hybrid price.

SaaS is a delivery and responsibility model, not simply recurring billing. A newsletter, maintenance contract, or term software license may have recurring revenue without being SaaS. SaaS economics depend on retention, expansion, gross margin, service obligations, acquisition cost, implementation, reliability, and cash timing.

The model compounds when customers continue to realize value and shared operations let revenue grow faster than delivery and acquisition cost.

## Clear definition

NIST defines SaaS as a cloud service model in which the customer uses the provider's applications running on cloud infrastructure and does not manage the underlying network, servers, operating systems, storage, or individual application capabilities, except limited user-specific configuration. NIST's broader cloud definition includes on-demand self-service, broad network access, resource pooling, rapid elasticity, and measured service. ([NIST SP 800-145](https://csrc.nist.gov/pubs/sp/800/145/final))

Commercially, a SaaS arrangement usually combines:

- continuous product access;
- provider-operated hosting, updates, security, and reliability;
- contractual entitlement for a period or measured usage;
- support and administration; and
- recurring delivery obligations.

Salesforce says its cloud services allow customers to use multi-tenant software without taking possession and that cloud-service revenue is generally recognized ratably over the contract term. Adobe says fully hosted SaaS allows access without possession and may be priced per subscription period or consumption. ([Salesforce fiscal 2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/1108524/000110852426000060/crm-20260131.htm); [Adobe 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/796343/000079634326000003/adbe-20251128.htm)) These are accounting examples, not universal advice; apply the relevant standards with an accountant.

## Why this matters to founders

### Recurrence is earned repeatedly

A contract creates billing rights; product value creates renewal. High switching friction can delay churn without creating customer success.

### Delivery never ends

Hosting, support, security, compliance, backups, uptime, and product updates continue throughout the term. The provider carries operating responsibility that licensed software may shift to the customer.

### Cash and revenue diverge

Annual prepayment improves cash, but revenue for a stand-ready service is commonly recognized over the service period. Bookings, billings, cash, ARR, and revenue answer different questions.

### Small metric errors compound

Churn, discount, implementation burden, and gross margin affect lifetime economics. A cohort-level model is more useful than a single LTV/CAC ratio.

## The key framework: offer, contract, delivery, and cohort economics

### 1. Define the service boundary

State what the provider operates, what the customer configures, support level, data responsibilities, integrations, service levels, and exit process. Every promise has a delivery cost and risk owner.

### 2. Choose the recurring value and price unit

Common models are per seat, account, location, feature tier, usage, workflow, or hybrid. The unit should be predictable, auditable, and aligned with value. Put allowances, overage, minimums, and price-change terms in plain language.

### 3. Map contract metrics

- **MRR:** normalized monthly recurring contract value;
- **ARR:** normalized annual recurring contract value;
- **bookings:** value of signed commitments under the company's definition;
- **billings:** invoiced amount;
- **revenue:** consideration recognized for satisfied performance obligations;
- **deferred revenue:** billed consideration not yet recognized; and
- **remaining performance obligations:** contracted revenue not yet recognized under the disclosed definition.

Do not multiply one noisy month of usage by twelve and call it guaranteed ARR without clear labeling.

### 4. Measure retention

`GRR = (starting recurring revenue - churn - contraction) / starting recurring revenue`

`NRR = (starting recurring revenue - churn - contraction + expansion) / starting recurring revenue`

Also report logo retention, cohort maturity, and concentration.

### 5. Measure delivery economics

`gross margin = (revenue - cost of revenue) / revenue`

Cost of revenue can include hosting, third-party services, support, service personnel, payment cost, and other directly attributable delivery. Classification needs a consistent accounting policy.

### 6. Measure acquisition and payback

`CAC = attributable acquisition spend / new customers`

`payback months = CAC / monthly gross profit from new customer`

For implementation-heavy products, include onboarding investment and compare cohorts by channel and segment.

### 7. Reconcile cash

Build a monthly cash schedule for invoice timing, collection, commissions, hosting, support, refunds, tax, and renewal. Annual billing can fund growth but creates a service obligation.

## Worked example

A SaaS company starts the month with 200 customers paying `$500` MRR, or `$100,000` starting MRR. During the month:

- churn removes `$2,000` MRR;
- contraction removes no additional MRR;
- expansion adds `$5,000` MRR; and
- 20 new customers add `$10,000` MRR.

`GRR = ($100,000 - $2,000) / $100,000 = 98%`

`NRR = ($100,000 - $2,000 + $5,000) / $100,000 = 103%`

Ending MRR is:

`$100,000 - $2,000 + $5,000 + $10,000 = $113,000`

NRR excludes the new customers; total MRR growth includes them.

At 82% gross margin, starting monthly gross profit is `$82,000`. The company spent `$48,000` to acquire the 20 new customers:

`CAC = $48,000 / 20 = $2,400`

Monthly gross profit per new customer is:

`$500 x 82% = $410`

`CAC payback = $2,400 / $410 = 5.85 months`

Suppose all 20 customers prepay `$6,000` for one year. The company collects `$120,000` of cash, but—under a simple ratable-service assumption—recognizes `$10,000` of subscription revenue per month over the year. Cash collection is not first-month revenue.

Now include implementation: each new customer requires `$1,500` of unbilled onboarding work. If treated as acquisition investment, effective CAC becomes `$3,900` and payback becomes 9.5 months. If comparable work recurs throughout service, part may belong in cost of revenue. The policy and economics both need to be explicit.

## Common mistakes and misinterpretations

- **Calling any subscription SaaS.** Delivery responsibility and hosted access matter.

- **Treating annual cash as immediate revenue.** Billing, cash, and recognition differ.

- **Using ARR without a definition.** Usage and cancellable contracts require care.

- **Reporting NRR without GRR or logo retention.** Expansion can hide loss.

## When this breaks

SaaS economics weaken when customers require bespoke deployment, support scales linearly with accounts, hosting or AI usage grows faster than price, or the product is used too infrequently to sustain a subscription.

Recurring billing can also create customer-protection risk. The FTC's 2026 negative-option materials emphasize that recurring programs can reduce transaction cost but can harm customers when disclosure, consent, billing, or cancellation is misleading or obstructive. The agency opened a new rulemaking process after the prior click-to-cancel rule was vacated. ([FTC, 2026 Negative Option Rule docket](https://www.ftc.gov/legal-library/browse/rules/negative-option-rule); [FTC, 2026 negative-option business guidance](https://www.ftc.gov/business-guidance/blog/2026/03/do-you-have-thoughts-negative-option-related-regulations-share-them-ftc)) Verify current federal and state requirements.

Finally, SaaS is not automatically the best delivery model. On-premises, managed service, API, open-source, or outcome-based delivery may fit data control, latency, regulation, or buyer preference better.

## Related concepts

- [Subscription Model](/wiki/pricing/models-and-metering/subscription-model): design recurring access, commitments, and renewals.
- [Unit Economics](/wiki/unit-economics): connect acquisition, gross profit, and retention.
- [Customer Success](/wiki/go-to-market/customer-success): turn product use into renewal and expansion.
- [Cohort Analysis](/wiki/unit-economics/cohort-analysis): measure retention and payback by start group.
- [Usage-Based Pricing](/wiki/pricing/models-and-metering/usage-based-pricing): add a metered revenue component.
- [Managed Services](/wiki/business-models/managed-services): compare software delivery with labor-intensive operations.

## Sources

- [NIST SP 800-145, The NIST Definition of Cloud Computing](https://csrc.nist.gov/pubs/sp/800/145/final)
- [Salesforce, fiscal 2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/1108524/000110852426000060/crm-20260131.htm)
- [Adobe, 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/796343/000079634326000003/adbe-20251128.htm)
- [Snowflake, fiscal 2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/1640147/000164014726000008/snow-20260131.htm)
- [FTC, Negative Option Rule docket](https://www.ftc.gov/legal-library/browse/rules/negative-option-rule)
- [FTC, 2026 negative-option business guidance](https://www.ftc.gov/business-guidance/blog/2026/03/do-you-have-thoughts-negative-option-related-regulations-share-them-ftc)

---

# Recommended internal links

Link to Subscription Model, Unit Economics, Customer Success, Cohort Analysis, Usage-Based Pricing, and Managed Services.

# Short source list

NIST's cloud definition; Salesforce, Adobe, and Snowflake current annual filings; current FTC negative-option materials.
