---
title: "NRR and GRR: Reading Retention Without Hiding Churn"
metaTitle: "NRR and GRR Explained for Founders"
metaDescription: "Calculate net and gross revenue retention from a fixed cohort, keep churned logos in the denominator, and stop expansion from masking customer loss."
oneLiner: "GRR measures the recurring revenue kept from a fixed starting cohort before expansion; NRR adds expansion from that same cohort — and both are only honest if churned customers stay in the denominator."
prereqs: ["ARR and MRR", "Churn Rate", "Cohort Analysis"]
tags: ["NRR", "GRR", "net revenue retention", "gross revenue retention", "SaaS metrics", "cohort analysis"]
readingTime: 11
lastUpdated: "2026-08-13"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/unit-economics/net-revenue-retention"
status: "published"
publishedAt: "2026-08-13"
---

<!--
Forward links to pages that do not exist yet (verified against content/wiki/concepts on 2026-08-13): none.
Links to pages published in this same batch: /wiki/unit-economics/arr-mrr,
/wiki/unit-economics/burn-multiple, /wiki/unit-economics/customer-acquisition-cost,
/wiki/unit-economics/customer-lifetime-value
Routing rule: pricing pages -> /wiki/pricing/<cluster>/<slug>; fundraising -> /fundraising/<slug>; other clusters -> /wiki/<cluster>/<slug>
-->

## Snapshot (TL;DR)

**What it is:** Two ratios measured on the **same fixed starting cohort** of customers, over the same window:

```text
GRR = (starting recurring revenue − churn − contraction) / starting recurring revenue
NRR = (starting recurring revenue − churn − contraction + expansion) / starting recurring revenue
```

**What it is not:** Neither is a growth rate. New customers are excluded from both, by construction. GRR cannot exceed 100%. NRR can, and routinely does, without the business being healthy.

**Why it matters:** GRR tells you what the installed base keeps. NRR tells you what the installed base becomes. The gap between them is the amount of churn that expansion is currently paying for.

**Key takeaways:**
- **The denominator is the whole metric.** Starting recurring revenue means *all* customers present at the start, including the ones that later churned. Drop them and NRR is arithmetically guaranteed to be too high.
- Report both. NRR alone lets a handful of expanding accounts conceal broad loss.
- Report logo retention and concentration alongside. Revenue retention is dollar-weighted, so one enterprise renewal can carry the whole number.
- Retention definitions are not standardised. Read the cohort scope before benchmarking against any public figure.
- High NRR from price increases and contractual minimums is not the same asset as high NRR from adoption.

## What are NRR and GRR?

Both freeze a population of customers at a start date, then measure what happened to that population's recurring revenue by an end date, usually twelve months later. Everything the company sold to *new* logos in between is excluded — that is acquisition, not retention.

| Movement | Definition | Counts in GRR | Counts in NRR |
| --- | --- | --- | --- |
| Churn | Customer's recurring revenue goes to zero | Yes, negative | Yes, negative |
| Contraction | Customer stays, spends less | Yes, negative | Yes, negative |
| Expansion | Seats, usage, products, locations, or price increases | **No** | Yes, positive |
| New logo | Customer not in the starting cohort | No | No |

Workday's published definition is a clean template: gross revenue retention takes total ARR of customers as of the prior period end and compares it to ARR from **that same set of customers** at the current period end, capturing revenue lost to product and customer churn but excluding add-ons and net expansion, including volume and price adjustments. Note the two halves that matter — *same set of customers*, and *excluding expansion*. Change either one and you have a different metric.

## Why does the cohort denominator matter so much?

Because the single most common retention error is to compute NRR on customers who are still active at the end of the period. It feels reasonable — you are looking at the accounts you can see — and it deletes churn from the arithmetic entirely.

Take a cohort with $100,000 of starting MRR, of which $8,000 belongs to customers who churn during the year, $5,000 is lost to contraction among survivors, and $20,000 is added by expansion among survivors.

| Method | Denominator | Numerator | Result |
| --- | --- | --- | --- |
| **Correct** — full starting cohort | $100,000 (all starting customers) | $107,000 | **107.0%** |
| **Trap** — survivors only | $92,000 (starting revenue of customers still active) | $107,000 | **116.3%** |

The trap version is 9.3 points higher and it is not a rounding problem — it is a category error. The survivor-only ratio answers "how did our *surviving* customers behave," which is a legitimate question with a legitimate name (*expansion among retained accounts*). It is not net revenue retention, because retention is precisely the thing it has excluded. The same defect inflates GRR from 87.0% to 94.6%.

Two related denominator failures to check for:

- **Rolling the cohort forward.** If customers acquired in month three quietly enter the base, NRR becomes a growth rate wearing a retention label.
- **Re-basing after a definition change.** If the ARR eligibility policy, the customer threshold or reseller treatment changes mid-window, the starting and ending bases are not the same population. Restate or quantify the effect.

## Key Facts

- **Best-in-class disclosure reports both, and they differ by 15 points.** Workiva reported a gross retention rate of **97.2%** and a net retention rate of **112.8%** as of 31 December 2025 — the ~15.6-point gap is the measure of expansion, separated from the ~2.8% of revenue actually lost. ([Workiva Inc., FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1445305/000144530526000016/wk-20251231.htm))
- **Segment NRR and blended NRR can sit on opposite sides of 100%.** Similarweb reported overall dollar-based net retention of **98%** for Q4 2025 against **103%** for customers with ARR of $100,000 or more (versus 101% and 112% respectively a year earlier). The installed base as a whole was shrinking while the large-customer segment was still expanding. ([Similarweb Q4 and fiscal 2025 results, 17 February 2026](https://ir.similarweb.com/news-events/press-releases/detail/145/similarweb-announces-fourth-quarter-and-fiscal-2025-results))
- **The standard GRR construction is same-set-of-customers, expansion excluded.** Workday calculates gross revenue retention by comparing total ARR of customers at the prior period end with ARR from that same set of customers at the current period end, counting product and customer churn but not add-ons or net expansion; the rate was approximately **97%** as of 30 April 2026. ([Workday, Inc. Form 10-Q, quarter ended 30 April 2026](https://www.sec.gov/Archives/edgar/data/0001327811/000132781126000026/wday-20260430.htm))
- **Renewal policy inside the denominator changes retention.** Workday adjusts ARR for a customer negotiating a renewal after expiry **only if that customer churns**. A company that removes expired contracts immediately will report lower retention on identical commercial facts. ([Workday, Inc. Form 10-Q, quarter ended 30 April 2026](https://www.sec.gov/Archives/edgar/data/0001327811/000132781126000026/wday-20260430.htm))
- **Retention is dollar-weighted, so concentration is part of the reading.** Similarweb's **454** customers with ARR of $100,000 or more represented **63%** of total ARR at 31 December 2025. In a base that concentrated, a single large renewal or expansion moves the reported NRR more than hundreds of small accounts. ([Similarweb Q4 and fiscal 2025 results](https://ir.similarweb.com/news-events/press-releases/detail/145/similarweb-announces-fourth-quarter-and-fiscal-2025-results))

## How do you calculate NRR and GRR?

### 1. Freeze the cohort

Record the customer list and each customer's recurring revenue at the start date. Nothing enters this list afterwards. Nothing leaves it either — a customer who churns stays in the denominator at their starting value forever.

### 2. Fix the recurring-revenue basis

State whether you are using [ARR, MRR](/wiki/unit-economics/arr-mrr), annualised current-quarter subscription revenue, or committed minimums, and apply the same basis to both ends of the window. Handle usage, currency, services and delinquency consistently at both dates.

### 3. Classify each movement once

| Movement | Test | Common misclassification |
| --- | --- | --- |
| Churn | Recurring revenue = 0 at end | A 95% downgrade recorded as churn, or as contraction, depending on which flatters |
| Contraction | Still paying, less than before | Seat reductions netted against expansions inside the same account |
| Expansion | More than before, same customer entity | Price increases counted as adoption |
| Migration / merger | Two starting customers become one | Treated as churn without an offsetting bridge line |

### 4. Compute both, from the same denominator

```text
gross retained = starting − churn − contraction
net retained   = gross retained + expansion
GRR = gross retained / starting
NRR = net retained  / starting
```

### 5. Add logo retention and concentration

Logo retention (`surviving customers ÷ starting customers`) shows breadth where revenue retention shows weight. Publish the top-customer and top-ten share of the cohort alongside both.

### 6. Segment, then age

Cut by customer size, product, channel, geography and tenure. A twelve-month window on a young segment contains only early adopters and should not be generalised — see [Cohort Analysis](/wiki/unit-economics/cohort-analysis).

## Worked example

A company starts the year with **100 customers** and **$100,000** MRR. Over the year: 10 customers churn, removing **$8,000**; surviving customers contract by **$5,000**; surviving customers expand by **$20,000**; and **new** customers add **$30,000**.

```text
gross retained = $100,000 − $8,000 − $5,000 = $87,000
net retained   = $87,000 + $20,000          = $107,000

GRR = $87,000  ÷ $100,000 = 87.0%
NRR = $107,000 ÷ $100,000 = 107.0%
logo retention = (100 − 10) ÷ 100 = 90.0%
```

Ending total MRR is `$107,000 + $30,000 = $137,000`, so total MRR grew **37%**. Three true statements, three different numbers: the company grew 37%, the installed base grew 7%, and it kept 87% of starting recurring revenue before expansion. Only the third one tells you about the product.

**The denominator trap, in numbers.** Compute the same NRR on survivors only — starting revenue of $92,000 for the 90 customers still present:

```text
survivor-only "NRR" = $107,000 ÷ $92,000 = 116.3%
survivor-only "GRR" = $87,000  ÷ $92,000 =  94.6%
```

Both are wrong by construction, and both are wrong in the flattering direction: **+9.3 points** on NRR and **+7.6 points** on GRR. Any retention figure quoted without its denominator should be assumed to be one of these until proven otherwise.

**The concentration diagnostic.** Suppose **$18,000** of the $20,000 expansion came from a single enterprise account. Strip that one event out:

```text
diagnostic NRR = ($87,000 + $2,000) ÷ $100,000 = 89.0%
```

Reported NRR remains 107.0% and should stay 107.0% — the expansion is real revenue from a real customer. But the broad installed base is running at 89%, and the 18-point gap is the concentration risk. Publish the diagnostic beside the reported figure; do not substitute it.

**The caveat that matters:** all of this is a single twelve-month window on one cohort. One window is a data point. Retention is a trend, and the trend is what changes decisions.

## What are the common mistakes?

- **Excluding churned logos from the denominator.** The single largest source of overstated NRR. Worth 9.3 points in the example above.
- **Letting new customers into the cohort.** That converts retention into a growth rate with a retention label.
- **Reporting NRR without GRR.** Expansion pays for churn silently until it stops.
- **Ignoring concentration.** One enterprise expansion can carry a dollar-weighted metric across a whole base.
- **Benchmarking across companies without reading definitions.** Cohort scope, revenue basis, customer thresholds and renewal grace periods all differ between issuers.

## When do NRR and GRR break?

**In transactional and seasonal businesses.** Where customer spending naturally varies, a twelve-month window mistakes demand cycles for churn. Use matched seasons, longer windows and purchase cohorts instead.

**In usage-based models.** Consumption moves with the customer's own business. Split contracted-minimum retention from variable-usage retention so a macro slowdown is not booked as a product failure. See [Usage-Based Pricing](/wiki/pricing/models-and-metering/usage-based-pricing).

**Through corporate events.** Mergers between customers, product migrations, acquired revenue and currency moves all need explicit bridge rules that preserve economic continuity without quietly rewriting the starting base.

**When high NRR is doing the wrong work.** Expansion driven by contractual price escalators or minimum commitments is not the same asset as expansion driven by adoption. Pair retention with product usage, [gross margin](/wiki/unit-economics/gross-margin), logo retention and customer outcomes.

**When the base is too small.** On 40 customers, a single churn event moves GRR by multiple points. Report the count alongside the percentage, and resist decimal places the sample cannot support.

## Frequently asked questions

**Q:** Do churned customers stay in the denominator?

**A:** Yes — always, at their starting recurring revenue. That is what makes it a retention metric. If they are removed, you are measuring behaviour among survivors, which is a different and much more flattering question.

**Q:** Can GRR be above 100%?

**A:** No. Its numerator is the starting base minus churn and contraction, with no positive term. A GRR above 100% means expansion has leaked into the calculation.

**Q:** Is NRR above 100% automatically good?

**A:** No. Decompose it. NRR of 115% built on 97% GRR is a strong product with real adoption. NRR of 115% built on 82% GRR means a third of the base is leaving and a few accounts are covering for them. The second is a much shorter-lived asset.

**Q:** Should price increases count as expansion?

**A:** They count, but label them. A retention number driven by contractual escalators tells you about pricing power at renewal, not about product usage. Show the split between price and volume in the expansion line.

**Q:** What window should we use?

**A:** Trailing twelve months, computed quarterly, so seasonality does not distort the read and the trend is visible. Sub-annual windows are acceptable for fast-churning self-serve products, but annualise them explicitly rather than implying twelve months of evidence you do not have.

## Related concepts

- [ARR and MRR](/wiki/unit-economics/arr-mrr) — define the recurring-revenue base being retained.
- [Churn Rate](/wiki/unit-economics/churn-rate) — measure lost logos and lost recurring dollars directly.
- [Cohort Analysis](/wiki/unit-economics/cohort-analysis) — keep the starting population fixed and reproducible.
- [Gross Margin](/wiki/unit-economics/gross-margin) — test whether retained revenue is worth retaining.
- [Customer Acquisition Cost](/wiki/unit-economics/customer-acquisition-cost) — compare the cost of new logos with the cost of keeping existing ones.
- [Rule of 40](/wiki/unit-economics/rule-of-40) — connect installed-base growth to the growth-versus-margin trade-off.
- [Burn Multiple](/wiki/unit-economics/burn-multiple) — see how churn nets against the denominator of capital efficiency.
- [Customer Lifetime Value](/wiki/unit-economics/customer-lifetime-value) — translate retention into discounted contribution.

## Sources

1. Workiva Inc., [Form 10-K for the year ended 31 December 2025](https://www.sec.gov/Archives/edgar/data/1445305/000144530526000016/wk-20251231.htm). Source for the 97.2% gross retention rate and 112.8% net retention rate at 31 December 2025 and for the prior-year-base construction that excludes expansion from gross retention.
2. Workday, Inc., [Form 10-Q for the quarter ended 30 April 2026](https://www.sec.gov/Archives/edgar/data/0001327811/000132781126000026/wday-20260430.htm). Source for the same-set-of-customers gross revenue retention definition, the exclusion of add-ons and net expansion, the approximately 97% rate, and the renewal-negotiation ARR policy.
3. Similarweb Ltd., [Fourth Quarter and Fiscal 2025 Results](https://ir.similarweb.com/news-events/press-releases/detail/145/similarweb-announces-fourth-quarter-and-fiscal-2025-results), 17 February 2026. Source for overall net retention of 98% versus 103% for customers with ARR of $100,000 or more, the prior-year comparatives, and the 454-customer / 63%-of-ARR concentration figures.
4. SaaS Metrics Standards Board, [Annual Recurring Revenue standard](https://www.saasmetricsboard.com/annual-recurring-revenue); accessed 13 August 2026. Source for the point-in-time nature of the ARR basis on which both retention ratios are usually computed.

> **Note:** This page is educational and does not constitute accounting, tax, legal, or investment advice. Retention metrics are unstandardised operating measures whose presentation in investor materials is subject to rules that vary by jurisdiction and filing status. Consult a qualified accountant or securities counsel before relying on them in fundraising or reporting materials.
