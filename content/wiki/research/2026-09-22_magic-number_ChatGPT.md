# Editorial handoff

**Scheduled concept:** Magic Number  
**Calendar date:** 2026-09-22  
**Priority / phase:** 73 / P3  
**Proposed page title:** SaaS Magic Number: A Practical Sales-Efficiency Metric  
**Recommended URL:** `/wiki/unit-economics/magic-number`  
**Primary keyword:** SaaS Magic Number  
**Search intent:** Practical SaaS sales analysis. The reader wants the formula, a worked example, interpretation of lagged revenue and sales-and-marketing spend, and guidance on when the metric is unreliable.

**Suggested meta title:** SaaS Magic Number Explained for Founders  
**Suggested meta description:** Calculate the SaaS Magic Number, interpret sales efficiency, and avoid errors caused by revenue timing, expansion, commissions, and seasonality.

---

# Complete wiki draft

---
title: "SaaS Magic Number: A Practical Sales-Efficiency Metric"
metaTitle: "SaaS Magic Number Explained for Founders"
metaDescription: "Calculate the SaaS Magic Number, interpret sales efficiency, and avoid errors caused by revenue timing, expansion, commissions, and seasonality."
oneLiner: "The SaaS Magic Number annualizes sequential recurring-revenue growth and divides it by the prior period’s sales-and-marketing expense."
prereqs: ["ARR and MRR", "Customer Acquisition Cost", "Revenue Recognition"]
tags: ["SaaS Magic Number", "sales efficiency", "SaaS metrics", "revenue growth", "sales and marketing"]
readingTime: 12
lastUpdated: "2026-08-12"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/unit-economics/magic-number"
---

## Snapshot

The **SaaS Magic Number** estimates how much annualized recurring-revenue growth follows one dollar of prior-period sales-and-marketing expense:

`Magic Number = (current-quarter revenue - prior-quarter revenue) × 4 / prior-quarter sales-and-marketing expense`

The standard proxy uses GAAP revenue because public companies often do not disclose a comparable ARR bridge. For internal management, a net sales-efficiency version can use net new ARR divided by the prior period’s acquisition spend, provided both are consistently defined.

The measure is a screening ratio, not a literal return on marketing. It mixes a change in revenue run rate with an expense-period proxy and can be driven by expansion, pricing, implementation timing, seasonality, or acquisitions.

## Clear definition

Scale Venture Partners describes the Magic Number as a workaround that replaces net new ARR with the sequential change in GAAP revenue, then annualizes that quarterly change. The use of standardized revenue improves public-company comparison, while the lagged sales-and-marketing denominator reflects the idea that go-to-market spend precedes revenue. ([Scale, Four Vital Signs of SaaS](https://www.scalevp.com/wp-content/uploads/2022/04/Scale-Four-Vital-Signs-of-SAAS-E-Book-09-20-2021.pdf))

There are two related calculations:

`public-company Magic Number = annualized sequential revenue change / prior-quarter S&M expense`

`internal net sales efficiency = net new ARR / prior-period acquisition S&M expense`

Do not silently switch between them. Revenue recognized under subscription accounting is not ARR, and reported sales-and-marketing expense can include brand, partner, customer-marketing, and commission amortization rather than the cash cost that generated the quarter’s contracts.

## Why this matters to founders

### It provides an early go-to-market efficiency signal

The ratio asks whether incremental revenue is keeping pace with the commercial cost base. When tracked consistently, deterioration can flag slower rep ramp, weak conversion, discounting, churn, or rising implementation friction.

### It informs sales-capacity decisions

Founders can use the metric alongside pipeline coverage and CAC payback when deciding whether to add quota capacity. A high historical number is not itself permission to hire; the company must know whether the underlying channels can absorb more spend.

### It supports fundraising analysis

Investors often want evidence that growth is not merely proportional to spending. A transparent calculation, segmentation, and bridge provide more credibility than an isolated benchmark claim.

### It separates revenue response from absolute growth

A company can add substantial ARR with weak efficiency if the commercial base is enormous. Another can be efficient on a small base but not yet scalable. The Magic Number adds a cost denominator to the growth story.

## The key framework: calculate, reconcile, segment, and lag-test

### 1. Select the version

Use the GAAP revenue proxy for external peer comparison. Use net new ARR for internal operating analysis when an auditable ARR bridge is available. Label the metric accordingly.

### 2. Match the lag

The basic formula compares revenue change in quarter two with S&M expense in quarter one. Enterprise sales cycles may require a two- or three-quarter lag; product-led conversion may be faster. Test the relationship rather than adopting one lag by convention.

### 3. Define the S&M denominator

Reported S&M expense is reproducible, but not necessarily causal. For an internal view, separate:

- new-logo acquisition;
- expansion and customer marketing;
- brand and category creation;
- partner incentives;
- sales development and account executives; and
- commission expense or cash commission payments.

Public SaaS accounting complicates the interpretation. Amplitude’s 2025 Form 10-K states that incremental, recoverable sales commissions are deferred and amortized over an expected five-year period. Reported S&M expense therefore does not simply equal cash commissions generated in that quarter. ([Amplitude 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1866692/000119312526057847/ampl-20251231.htm))

### 4. Build a growth bridge

Separate new logos, expansion, price, contraction, churn, currency, acquisition, and services. If expansion from the installed base drives revenue growth while the denominator includes mainly new-logo expense, the ratio can overstate new-business efficiency.

### 5. Use rolling and segmented views

Track quarterly and rolling four-quarter versions. Segment by SMB, mid-market, enterprise, product, and channel where data permits. A blended result can hide one scalable channel and one destructive one.

### 6. Corroborate with unit economics

Pair the metric with CAC payback, LTV:CAC, gross margin, NRR and GRR, quota attainment, win rate, and burn multiple. These reveal whether the revenue is profitable, retained, and cash-efficient.

## Worked example

A SaaS company reports:

- Q1 subscription revenue: `$3.00 million`;
- Q2 subscription revenue: `$3.45 million`; and
- Q1 sales-and-marketing expense: `$2.40 million`.

The quarterly revenue increase is `$450,000`. Annualized:

`$450,000 × 4 = $1.80 million`

The Magic Number is:

`$1.80m / $2.40m = 0.75`

Now inspect the bridge. Of the `$450,000` sequential increase, `$250,000` came from existing-customer expansion and a price increase, `$150,000` from new customers, and `$50,000` from a recently acquired product. If the question is whether the new-logo sales team is efficient, the headline 0.75 is not enough.

An internal calculation shows `$900,000` of net new ARR from new logos and `$1.50 million` of Q1 acquisition-specific S&M spend:

`internal new-logo sales efficiency = $900,000 / $1.50m = 0.60`

This figure is not directly comparable with the public-company Magic Number because it uses ARR and a narrower denominator. It is, however, more actionable for a hiring decision. Management should keep both calculations labeled and avoid presenting them as interchangeable.

## Common mistakes and misinterpretations

- **Using the current quarter’s expense by default.** The standard proxy lags S&M because commercial investment generally precedes recognized revenue.

- **Treating all revenue growth as new-logo output.** Expansion, pricing, acquisitions, currency, and services can lift the numerator.

- **Ignoring accounting timing in S&M.** Deferred commission amortization and brand spend can weaken the link between reported expense and bookings.

- **Applying benchmark thresholds mechanically.** Sales cycle, gross margin, stage, channel, and retention determine what a given number means.

## When this breaks

Sequential quarterly revenue is noisy for seasonal businesses, large implementation schedules, consumption pricing, and companies with material professional services. Use matched seasonal comparisons, ARR bridges, or cohort contribution instead.

The metric is unstable when prior-quarter S&M is unusually small, when the company reorganizes cost classifications, or when acquisitions add revenue without corresponding expense. Recast prior periods or disclose the discontinuity.

It also fails as a complete return measure. The numerator is revenue, not gross profit or cash. A company with low gross margin, high onboarding cost, or weak retention can post an attractive Magic Number and still have poor lifetime economics.

Finally, enterprise investment often produces delayed and lumpy outcomes. A one-quarter lag may punish healthy pipeline creation before contracts close, then flatter a later quarter. Use multiple lags and cohort payback before changing headcount.

## Related concepts

- [Customer Acquisition Cost](/wiki/unit-economics/customer-acquisition-cost): define acquisition spend and acquired customers.
- [CAC Payback Period](/wiki/unit-economics/cac-payback-period): measure how quickly gross profit recovers acquisition cost.
- [ARR and MRR](/wiki/unit-economics/arr-mrr): distinguish recurring run rate from recognized revenue.
- [NRR and GRR](/wiki/unit-economics/net-revenue-retention): separate new-logo growth from expansion and loss.
- [Sales Funnel and Pipeline Metrics](/wiki/go-to-market/sales-funnel-metrics): connect commercial spend with conversion and cycle time.
- [Burn Multiple](/wiki/unit-economics/burn-multiple): relate total cash consumption to net new ARR.

## Sources

- [Scale Venture Partners, The Four Vital Signs of SaaS](https://www.scalevp.com/wp-content/uploads/2022/04/Scale-Four-Vital-Signs-of-SAAS-E-Book-09-20-2021.pdf)
- [Scale Venture Partners, “A Primer on SaaS Sales Efficiency”](https://www.scalevp.com/blog/a-primer-on-saas-sales-efficiency)
- [Scale Venture Partners, “From $0 to $1M: The Magic Number”](https://www.scalevp.com/insights/from-0-to-1m-the-magic-number/)
- [Amplitude, 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1866692/000119312526057847/ampl-20251231.htm)
- [SEC, Non-GAAP Financial Measures Compliance and Disclosure Interpretations](https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/non-gaap-financial-measures)

---

# Recommended internal links

Link to Customer Acquisition Cost, CAC Payback Period, ARR and MRR, NRR and GRR, Sales Funnel and Pipeline Metrics, and Burn Multiple.

# Short source list

Scale Venture Partners’ original Magic Number materials, a current Amplitude commission-accounting disclosure, and SEC non-GAAP guidance.
