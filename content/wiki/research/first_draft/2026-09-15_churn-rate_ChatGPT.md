# Editorial handoff

**Scheduled concept:** Churn Rate  
**Calendar date:** 2026-09-15  
**Priority / phase:** 66 / P3  
**Proposed page title:** Churn Rate: Measuring Customer and Revenue Loss Correctly  
**Recommended URL:** `/wiki/unit-economics/churn-rate`  
**Primary keyword:** churn rate  
**Search intent:** Practical metric guidance. The reader wants to calculate customer and revenue churn, choose a valid denominator and window, convert monthly churn carefully, diagnose cohort and segment drivers, and connect churn to LTV, NRR, pricing, and customer success.

**Suggested meta title:** Churn Rate Explained for Founders  
**Suggested meta description:** Calculate logo and revenue churn with correct cohorts and denominators, avoid annualization errors, and connect retention to startup economics.

---

# Complete wiki draft

---
title: "Churn Rate: Measuring Customer and Revenue Loss Correctly"
metaTitle: "Churn Rate Explained for Founders"
metaDescription: "Calculate logo and revenue churn with correct cohorts and denominators, avoid annualization errors, and connect retention to startup economics."
oneLiner: "Churn rate measures the share of starting customers or recurring revenue lost during a defined period, before adding new customers."
prereqs: ["ARR and MRR", "Cohort Analysis", "Customer Success"]
tags: ["churn rate", "customer churn", "revenue churn", "retention", "SaaS metrics"]
readingTime: 11
lastUpdated: "2026-08-12"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/unit-economics/churn-rate"
---

## Snapshot

**Churn rate** measures the proportion of a starting customer or recurring-revenue base lost during a defined period.

`logo churn = customers lost during period / customers at start of period`

`gross revenue churn = (churned recurring revenue + contraction) / starting recurring revenue`

Logo churn counts relationships; revenue churn weights their economic size. They can move in opposite directions. A company may lose many small customers with modest revenue impact or one large customer with severe revenue impact.

New customers do not reduce churn. They affect total growth, not retention of the starting cohort.

## Clear definition

Rogers Communications defines subscriber churn as deactivations during a period divided by the subscriber base at the beginning of the period. For longer windows, it uses the sum of deactivations divided by the sum of beginning-period subscriber counts. ([Rogers 2025 results](https://www.sec.gov/Archives/edgar/data/733099/000119312526096663/d27412dex991.htm))

Subscription software often distinguishes:

- **logo churn:** lost customer accounts divided by starting accounts;
- **gross revenue churn:** churn plus contraction divided by starting recurring revenue;
- **gross revenue retention:** `1 - gross revenue churn`; and
- **net revenue retention:** starting recurring revenue after churn, contraction, and expansion, divided by starting recurring revenue.

Define cancellation date, effective churn date, pauses, delinquency, mergers, product migration, and partial downgrades. A contract notice is not necessarily the same as lost recurring revenue.

## Why this matters to founders

### Churn compounds

Recurring revenue must first replace losses before new acquisition creates net growth. Persistent churn raises the sales burden and shortens customer lifetime.

### It diagnoses product-market fit by cohort

Early churn can indicate poor targeting or onboarding. Renewal churn can signal weak realized value, budget pressure, competition, or pricing misalignment.

### It changes acquisition economics

The same CAC produces different LTV under different survival. A small error in long-run churn can create a large error in projected lifetime value.

### It affects fundraising quality

Investors distinguish growth from new acquisition and growth from retained expansion. Reporting logo churn, GRR, NRR, and concentration makes the revenue engine auditable.

## The key framework: event, cohort, and denominator

### 1. Define the churn event

Choose a reproducible rule: contract termination effective date, account closure, non-renewal after grace period, or recurring revenue falling to zero. Separate involuntary payment failure, business closure, and deliberate cancellation when operational responses differ.

### 2. Freeze the starting cohort

Customers added during the period are not eligible to churn from the starting cohort unless the metric is explicitly an acquisition-cohort survival measure. Keep the membership list reproducible.

### 3. Calculate logo and revenue views

`logo retention = ending active logos from starting cohort / starting logos`

`logo churn = 1 - logo retention`

`gross revenue retention = (starting recurring revenue - churn - contraction) / starting recurring revenue`

`net revenue retention = (starting recurring revenue - churn - contraction + expansion) / starting recurring revenue`

### 4. Align the time window

Monthly, quarterly, and annual churn are not directly comparable. If monthly churn is constant at `c`, implied annual retention is:

`annual retention = (1 - c)^12`

`annual churn = 1 - (1 - c)^12`

This is a constant-hazard assumption. Actual annual cohort churn is preferable.

### 5. Segment the loss

Break churn down by customer size, product, channel, tenure, use case, geography, and reason. Always show the denominator and recurring revenue at risk.

### 6. Connect leading and lagging indicators

Product use, support incidents, stakeholder change, payment failure, and outcome achievement can predict churn, but they are not churn. Validate any health score against actual renewal and revenue outcomes.

## Worked example

A company starts the month with 500 customer accounts and `$250,000` MRR. During the month:

- 25 starting customers leave, removing `$20,000` MRR;
- remaining customers contract by `$5,000` MRR;
- remaining customers expand by `$15,000` MRR; and
- new customers add `$30,000` MRR.

Logo churn is:

`25 / 500 = 5%`

Gross revenue churn is:

`($20,000 + $5,000) / $250,000 = 10%`

`GRR = 90%`

`NRR = ($250,000 - $20,000 - $5,000 + $15,000) / $250,000 = 96%`

Ending total MRR is:

`$250,000 - $20,000 - $5,000 + $15,000 + $30,000 = $270,000`

Total MRR grew 8%, even though NRR was below 100%. New acquisition masked existing-base loss.

Do not multiply 5% monthly logo churn by twelve and report 60% annual churn. Under a constant 5% monthly rate:

`annual retention = 95%^12 = 54.0%`

`implied annual churn = 46.0%`

That remains severe, but the compounding calculation is different. Better still, observe the actual starting cohort for twelve months.

## Common mistakes and misinterpretations

- **Letting new customers offset churn.** Acquisition belongs in total growth, not starting-cohort retention.

- **Mixing logos and revenue.** State whether each customer or each recurring dollar is weighted.

- **Annualizing by multiplying monthly churn by twelve.** Use cohort observation or compound survival.

- **Reporting one blended rate.** Segment, contract size, and tenure can hide concentrated risk.

## When this breaks

Churn is ambiguous for noncontractual and episodic purchases because inactivity is not necessarily termination. Use repeat-purchase, survival, or probabilistic inactivity models.

It is also difficult in usage-based businesses where revenue can fall without a formal contraction. Separate customer status from spending contraction, and use a smoothed baseline when seasonality is material.

Mergers, customer acquisitions, plan migrations, and multi-product accounts can distort logo counts. Define whether consolidated entities, products, and workspaces count as separate customers.

Finally, churn rate alone does not show cause. CXApp reported that 2025 subscription decline was driven by churn concentrated in healthcare and retail amid budget constraints and delayed IT spending; the operating response to macro budget pressure differs from the response to product failure. ([CXApp 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1820875/000182912626002840/cxappinc_10k.htm))

## Related concepts

- [NRR and GRR](/wiki/unit-economics/net-revenue-retention): combine churn, contraction, and expansion for the starting base.
- [ARR and MRR](/wiki/unit-economics/arr-mrr): define the recurring-revenue base.
- [Customer Lifetime Value](/wiki/unit-economics/customer-lifetime-value): translate survival into discounted contribution.
- [Customer Success](/wiki/go-to-market/customer-success): connect outcomes and intervention to retention.
- [Cohort Analysis](/wiki/unit-economics/cohort-analysis): observe customer behavior by tenure.
- [Product-Market Fit](/wiki/go-to-market/product-market-fit): use retention as one form of repeat-value evidence.

## Sources

- [Rogers Communications, 2025 churn definition](https://www.sec.gov/Archives/edgar/data/733099/000119312526096663/d27412dex991.htm)
- [Workiva, 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1445305/000144530526000016/wk-20251231.htm)
- [Workday, fiscal 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1327811/000132781125000056/wday-20250131.htm)
- [Similarweb, fiscal 2025 NRR definition](https://www.sec.gov/Archives/edgar/data/1842731/000184273126000009/a6-kxexhibit991xq431122025.htm)
- [CXApp, 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1820875/000182912626002840/cxappinc_10k.htm)

---

# Recommended internal links

Link to NRR and GRR, ARR and MRR, Customer Lifetime Value, Customer Success, Cohort Analysis, and Product-Market Fit.

# Short source list

Current Rogers, Workiva, Workday, Similarweb, and CXApp filings for churn, retention, and recurring-revenue definitions.
