# Editorial handoff

**Scheduled concept:** NRR & GRR  
**Calendar date:** 2026-09-18  
**Priority / phase:** 69 / P3  
**Proposed page title:** NRR and GRR: Reading Retention Without Hiding Churn  
**Recommended URL:** `/wiki/unit-economics/net-revenue-retention`  
**Primary keyword:** net revenue retention  
**Search intent:** Practical retention analysis. The reader wants to calculate NRR and GRR from a fixed recurring-revenue cohort, separate churn, contraction, and expansion, compare company definitions, and use both metrics in operating reviews and fundraising.

**Suggested meta title:** NRR and GRR Explained for Founders  
**Suggested meta description:** Calculate net and gross revenue retention from a fixed cohort, separate expansion from loss, and avoid misleading recurring-revenue reporting.

---

# Complete wiki draft

---
title: "NRR and GRR: Reading Retention Without Hiding Churn"
metaTitle: "NRR and GRR Explained for Founders"
metaDescription: "Calculate net and gross revenue retention from a fixed cohort, separate expansion from loss, and avoid misleading recurring-revenue reporting."
oneLiner: "GRR measures recurring revenue kept before expansion, while NRR adds expansion to show the net change in the same starting customer cohort."
prereqs: ["ARR and MRR", "Churn Rate", "Cohort Analysis"]
tags: ["NRR", "GRR", "net revenue retention", "gross revenue retention", "SaaS metrics"]
readingTime: 12
lastUpdated: "2026-08-12"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/unit-economics/net-revenue-retention"
---

## Snapshot

**Gross revenue retention (GRR)** measures the recurring revenue retained from a fixed starting customer cohort after churn and contraction, before expansion. **Net revenue retention (NRR)** adds expansion from that same cohort.

`GRR = (starting recurring revenue - churn - contraction) / starting recurring revenue`

`NRR = (starting recurring revenue - churn - contraction + expansion) / starting recurring revenue`

New customers are excluded from both. GRR is capped at 100%; NRR can exceed 100% when expansion is greater than churn and contraction.

Report both. NRR shows installed-base growth; GRR prevents expansion from hiding customer and product loss.

## Clear definition

Workiva calculates gross retention using prior-year base customers and excludes expansion; it calculates net retention from the same base while including upsell, cross-sell, and pricing changes. The company explains the exact revenue basis and annualization method. ([Workiva 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1445305/000144530526000016/wk-20251231.htm))

Workday defines gross revenue retention by comparing prior-period ARR with ARR from the same customer set in the current period, including product and customer churn but excluding add-ons and net expansion. ([Workday fiscal 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1327811/000132781125000056/wday-20250131.htm))

Similarweb defines NRR as current ARR from the same customer set compared with that set one year earlier. Its 2025 results separately reported overall NRR and NRR for large customers, demonstrating the importance of segmentation. ([Similarweb fiscal 2025 results](https://www.sec.gov/Archives/edgar/data/1842731/000184273126000009/a6-kxexhibit991xq431122025.htm))

These definitions are similar but not identical. The company must state cohort date, recurring-revenue basis, treatment of price and usage, and exclusion rules.

## Why this matters to founders

### It separates retention from acquisition

Total recurring revenue can grow while the installed base shrinks. NRR and GRR isolate what happened to customers already present.

### It reveals different operating problems

Low GRR points to churn and contraction. Strong GRR with weak NRR points to limited expansion. Strong NRR with weak GRR can mean a small set of expanders is masking broad loss.

### It shapes growth planning

NRR above 100% means the starting base grows before new customers. That can improve capital efficiency, but only if expansion is durable and not driven solely by temporary usage or price.

### It improves investor communication

A cohort bridge with GRR, NRR, logo retention, concentration, and definition is far more informative than a single best-looking percentage.

## The key framework: freeze the cohort and bridge the dollars

### 1. Define the starting cohort

Freeze the customer list and recurring revenue at the beginning of the window. Do not add customers acquired later.

### 2. Define recurring revenue

State whether the calculation uses ARR, MRR, annualized current-quarter subscription revenue, committed minimums, or another basis. Handle usage, currency, services, and delinquency consistently.

### 3. Classify movements

- **Churn:** the customer's recurring revenue falls to zero.
- **Contraction:** the customer remains but recurring revenue falls.
- **Expansion:** the customer adds seats, usage, products, locations, or price.
- **New:** a customer not in the starting cohort; excluded from retention.

### 4. Calculate GRR and NRR

`gross retained revenue = starting revenue - churn - contraction`

`net retained revenue = gross retained revenue + expansion`

`GRR = gross retained revenue / starting revenue`

`NRR = net retained revenue / starting revenue`

### 5. Add logo retention and concentration

Revenue retention weights large accounts. Logo retention shows breadth. Report the top-customer or top-ten share so one expansion does not define the metric.

### 6. Segment and age the result

Measure by customer size, product, channel, geography, and tenure. A 12-month window for a young segment can include only early adopters and should not be generalized blindly.

### 7. Reconcile changes in definition

If the company changes ARR policy, customer threshold, or reseller treatment, restate or quantify the effect. Yext changed the presentation of dollar-based retention by customer ARR band in its fiscal 2026 filing, illustrating that metric design follows how management evaluates the business. ([Yext fiscal 2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/1614178/000162828026027494/fy26arsform10-k.htm))

## Worked example

A company begins the year with 100 customers and `$100,000` MRR. Over the year:

- 10 customers churn, removing `$8,000` MRR;
- remaining customers contract by `$5,000` MRR;
- remaining customers expand by `$20,000` MRR; and
- new customers add `$30,000` MRR.

`GRR = ($100,000 - $8,000 - $5,000) / $100,000 = 87%`

`NRR = ($100,000 - $8,000 - $5,000 + $20,000) / $100,000 = 107%`

Logo retention is:

`(100 - 10) / 100 = 90%`

Ending total MRR is:

`$100,000 - $8,000 - $5,000 + $20,000 + $30,000 = $137,000`

Total MRR grew 37%; the existing base grew 7%; and the company retained 87% of starting recurring revenue before expansion. All three statements are true.

Now inspect concentration. Suppose one enterprise customer contributes `$18,000` of the `$20,000` expansion. Excluding that single event:

`adjusted NRR for diagnostic purposes = ($87,000 + $2,000) / $100,000 = 89%`

The reported NRR remains 107%, but the diagnostic shows that broad installed-base economics are much weaker. Do not replace the reported metric; add the concentration view.

## Common mistakes and misinterpretations

- **Including new customers.** Retention measures the fixed starting cohort.

- **Reporting NRR without GRR.** Expansion can hide churn and contraction.

- **Mixing recurring-revenue definitions.** ARR, annualized revenue, and usage run rate can produce different results.

- **Ignoring concentration and segmentation.** One large expansion can conceal broad deterioration.

## When this breaks

NRR and GRR are less useful for transactional, seasonal, and noncontractual businesses where customer spending naturally varies. Use longer windows, matched seasons, and purchase cohorts.

Usage-based businesses need a policy for normal consumption variability. Separating contracted minimum retention from variable usage retention can prevent macro or seasonal demand from being mistaken for product churn.

Mergers, customer consolidations, currency changes, acquired revenue, and product migrations require bridge rules. The calculation should preserve economic continuity without silently rewriting the starting base.

High NRR is not automatically healthy. Expansion caused by price increases, contractual minimums, or a few concentrated customers differs from expansion caused by broader adoption and realized value. Pair retention with product use, gross margin, logo retention, and customer outcomes.

Finally, public-company retention is not standardized. Similarweb, Workiva, Workday, and other issuers disclose different bases and filters. Benchmark only after reading the definition and cohort scope.

## Related concepts

- [ARR and MRR](/wiki/unit-economics/arr-mrr): define the recurring-revenue base.
- [Churn Rate](/wiki/unit-economics/churn-rate): measure lost logos and recurring dollars.
- [Customer Success](/wiki/go-to-market/customer-success): connect customer outcomes with renewal and expansion.
- [Cohort Analysis](/wiki/unit-economics/cohort-analysis): keep the starting population fixed and reproducible.
- [Customer Lifetime Value](/wiki/unit-economics/customer-lifetime-value): translate retention into discounted contribution.
- [Land-and-Expand](/wiki/go-to-market/land-and-expand): design evidence-based expansion paths.

## Sources

- [Workiva, 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1445305/000144530526000016/wk-20251231.htm)
- [Workday, fiscal 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1327811/000132781125000056/wday-20250131.htm)
- [Similarweb, fiscal 2025 results and retention definitions](https://www.sec.gov/Archives/edgar/data/1842731/000184273126000009/a6-kxexhibit991xq431122025.htm)
- [Yext, fiscal 2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/1614178/000162828026027494/fy26arsform10-k.htm)
- [Vertex, 2025 Form 10-K and ARR definition](https://www.sec.gov/Archives/edgar/data/1806837/000110465926019165/verx-20251231x10k.htm)

---

# Recommended internal links

Link to ARR and MRR, Churn Rate, Customer Success, Cohort Analysis, Customer Lifetime Value, and Land-and-Expand.

# Short source list

Current Workiva, Workday, Similarweb, Vertex, and Yext retention disclosures.
