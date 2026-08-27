# Editorial handoff

**Scheduled concept:** ARR & MRR  
**Calendar date:** 2026-09-14  
**Priority / phase:** 65 / P3  
**Proposed page title:** ARR and MRR: Building a Defensible Recurring-Revenue Metric  
**Recommended URL:** `/wiki/unit-economics/arr-mrr`  
**Primary keyword:** ARR and MRR  
**Search intent:** Foundational metric guidance. The reader wants to define and calculate recurring revenue, reconcile MRR and ARR with contracts and accounting revenue, track new, expansion, contraction, and churn movements, and avoid annualizing unstable usage.

**Suggested meta title:** ARR and MRR Explained for Founders  
**Suggested meta description:** Define ARR and MRR, build a recurring-revenue bridge, reconcile contracts with GAAP revenue, and avoid misleading annualization.

---

# Complete wiki draft

---
title: "ARR and MRR: Building a Defensible Recurring-Revenue Metric"
metaTitle: "ARR and MRR Explained for Founders"
metaDescription: "Define ARR and MRR, build a recurring-revenue bridge, reconcile contracts with GAAP revenue, and avoid misleading annualization."
oneLiner: "MRR normalizes active recurring contract value to a month, while ARR annualizes that recurring run rate under a documented eligibility policy."
prereqs: ["SaaS", "Subscription Model", "Revenue Recognition"]
tags: ["ARR", "MRR", "annual recurring revenue", "monthly recurring revenue", "SaaS metrics"]
readingTime: 12
lastUpdated: "2026-08-12"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/unit-economics/arr-mrr"
---

## Snapshot

**Monthly recurring revenue (MRR)** is the normalized monthly value of eligible active recurring contracts. **Annual recurring revenue (ARR)** is the corresponding annualized run rate, often `MRR x 12`.

ARR and MRR are operating metrics, not standardized GAAP revenue measures. They describe the recurring contract base at a point in time, while accounting revenue measures performance obligations satisfied during a period. Cash, billings, bookings, deferred revenue, remaining performance obligations, MRR, ARR, and recognized revenue can all differ without error.

The metric becomes useful when the company publishes a stable eligibility policy and a movement bridge for starting value, new business, expansion, contraction, churn, and ending value.

## Clear definition

Vertex defines ARR from the most recent month's MRR multiplied by twelve; its MRR divides software subscription price, including discounts, by covered months and includes customers with MRR at period end. ([Vertex 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1806837/000110465926019165/verx-20251231x10k.htm))

Informatica defines ARR as expected annual billing amounts from active maintenance and subscription agreements and calculates it from contract MRR multiplied by twelve. Its disclosure also shows why policy details matter: contracts under renewal negotiation can remain in ARR during a grace period. ([Informatica quarter ended June 30, 2025](https://www.sec.gov/Archives/edgar/data/1868778/000186877825000022/infa-20250630.htm))

Similarweb defines ARR as annualized subscription revenue contractually expected from active contracts, excludes one-time and non-subscription revenue, and warns that ARR is not GAAP revenue or necessarily predictive because renewal, churn, expansion, and contraction can change it. ([Similarweb fiscal 2025 results](https://www.sec.gov/Archives/edgar/data/1842731/000184273126000009/a6-kxexhibit991xq431122025.htm))

These are company-specific definitions. A startup should adopt one policy that fits its contracts and disclose differences when benchmarking.

## Why this matters to founders

### It separates recurring scale from recognized history

ARR can show the current recurring base sooner than trailing revenue, but it is not a forecast and does not include future new sales.

### It makes growth quality visible

An ending ARR total can hide whether growth came from new customers, expansion, price, usage, or a generous inclusion policy. The movement bridge exposes the mechanism.

### It improves capacity and cash planning

Recurring value helps forecast support, infrastructure, renewals, and sales coverage. Invoice timing still requires a separate cash schedule.

### It reduces pitch-deck ambiguity

Investors will ask whether services, implementation, minimums, usage, trials, cancellable contracts, and overdue renewals are included. A short policy note prevents avoidable distrust.

## The key framework: eligibility, normalization, and bridge

### 1. Define eligible recurring value

Specify whether ARR includes:

- subscription and support;
- committed usage minimums;
- variable overage or consumption;
- maintenance;
- recurring services;
- contracts shorter than one year;
- cancellable monthly plans;
- paused, delinquent, or renewal-pending contracts; and
- discounts, credits, taxes, and currency effects.

Exclude one-time implementation and professional services unless they are genuinely recurring and labeled accordingly.

### 2. Normalize contract value

For a fixed contract line:

`MRR = eligible contract value / contracted months`

`ARR = MRR x 12`

For usage, separate committed recurring minimum from variable consumption. A trailing-three-month annualized usage run rate can be useful, but label it rather than merging it silently into contracted ARR.

### 3. Build the movement bridge

`ending MRR = starting MRR + new MRR + expansion MRR - contraction MRR - churned MRR`

Keep reactivations, currency, acquisitions, and policy changes visible when material.

### 4. Reconcile with accounting measures

Explain why ARR differs from recognized revenue, deferred revenue, billings, and remaining performance obligations. Similarweb notes that GAAP revenue includes performance-obligation timing and can include revenue excluded from ARR.

### 5. Segment the base

Report recurring value by product, customer size, geography, contract type, and maturity. A growing total can coexist with deterioration in a strategically important cohort.

### 6. Govern changes

Version the metric definition. If policy changes, restate comparative periods when feasible or show the impact as a separate bridge item.

## Worked example

A SaaS company begins September with `$150,000` MRR. During the month:

- new customers add `$10,000` MRR;
- existing customers expand by `$7,000`;
- contractions remove `$2,000`; and
- churn removes `$3,000`.

`ending MRR = $150,000 + $10,000 + $7,000 - $2,000 - $3,000 = $162,000`

`ending ARR = $162,000 x 12 = $1,944,000`

The company also signs `$50,000` of one-time implementation work. That amount may become accounting revenue as work is performed, but it is excluded from ARR under the company's recurring-value policy.

One new customer pays `$120,000` upfront for a 12-month subscription beginning September 1:

`contract MRR = $120,000 / 12 = $10,000`

`contract ARR = $120,000`

Cash collection is `$120,000`, but a simple ratable-service assumption would recognize `$10,000` of revenue each month. The actual accounting depends on the contract and applicable standards.

Now consider a usage customer with a `$2,000` monthly minimum and recent variable usage of `$8,000`. Contracted MRR is `$2,000`. A `$10,000` usage run rate may be useful operationally, but annualizing one recent month to `$120,000` and calling it committed ARR overstates contractual visibility.

## Common mistakes and misinterpretations

- **Treating ARR as accounting revenue or cash.** It is a point-in-time operating run rate under a company policy.

- **Annualizing a peak usage month.** Separate committed recurring value from variable run rate.

- **Including one-time services.** Implementation and projects can inflate recurring scale.

- **Showing only ending ARR.** A movement bridge is needed to distinguish new, expansion, contraction, and churn.

## When this breaks

ARR and MRR become less informative for seasonal consumption, transaction marketplaces, episodic services, cancellable products with high monthly churn, and contracts with large variable components. In those settings, trailing revenue, committed minimums, cohort usage, gross bookings, or remaining performance obligations may be more useful.

The metrics can also create false precision when renewals are unresolved. Informatica's disclosed grace-period policy shows that two companies can report different ARR for identical expired contracts. Compare definitions, not labels.

ARR does not capture margin, collection risk, concentration, churn, or service burden. A dollar of recurring revenue from a high-support, low-margin customer is not economically equivalent to a dollar from a self-serve customer.

Finally, contracted value is not guaranteed realization. Customers can contract, fail, dispute, or not renew. Pair ARR with GRR, NRR, backlog or RPO, gross margin, and cash collection.

## Related concepts

- [SaaS](/wiki/business-models/saas): connect recurring contracts with service delivery and accounting.
- [Churn Rate](/wiki/unit-economics/churn-rate): measure lost customers and recurring value.
- [NRR and GRR](/wiki/unit-economics/net-revenue-retention): build the existing-customer revenue bridge.
- [Gross Margin](/wiki/unit-economics/gross-margin): measure delivery economics behind recurring revenue.
- [Cohort Analysis](/wiki/unit-economics/cohort-analysis): keep acquisition periods and customer age comparable.
- [Subscription Model](/wiki/pricing/models-and-metering/subscription-model): design recurring entitlement and renewal terms.

## Sources

- [Vertex, 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1806837/000110465926019165/verx-20251231x10k.htm)
- [Informatica, quarter ended June 30, 2025](https://www.sec.gov/Archives/edgar/data/1868778/000186877825000022/infa-20250630.htm)
- [Similarweb, fiscal 2025 results and ARR definition](https://www.sec.gov/Archives/edgar/data/1842731/000184273126000009/a6-kxexhibit991xq431122025.htm)
- [Workday, fiscal 2025 Form 10-K and ARR retention definition](https://www.sec.gov/Archives/edgar/data/1327811/000132781125000056/wday-20250131.htm)
- [FASB, revenue and cost-of-revenue taxonomy implementation guidance](https://xbrl.fasb.org/impguidance/Rev2_TIG/Revenue.htm)

---

# Recommended internal links

Link to SaaS, Churn Rate, NRR and GRR, Gross Margin, Cohort Analysis, and Subscription Model.

# Short source list

Current Vertex, Informatica, Similarweb, and Workday metric disclosures; FASB revenue-presentation implementation guidance.
