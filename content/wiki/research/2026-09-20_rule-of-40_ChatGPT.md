# Editorial handoff

**Scheduled concept:** Rule of 40  
**Calendar date:** 2026-09-20  
**Priority / phase:** 71 / P3  
**Proposed page title:** Rule of 40: Balancing SaaS Growth and Profitability  
**Recommended URL:** `/wiki/unit-economics/rule-of-40`  
**Primary keyword:** Rule of 40  
**Search intent:** Practical SaaS metric analysis. The reader wants the formula, the right growth and margin inputs, an example, and guidance on using the metric without hiding weak retention or non-GAAP adjustments.

**Suggested meta title:** Rule of 40 Explained for SaaS Founders  
**Suggested meta description:** Calculate the SaaS Rule of 40, choose consistent growth and margin inputs, and use the result without mistaking a heuristic for company quality.

---

# Complete wiki draft

---
title: "Rule of 40: Balancing SaaS Growth and Profitability"
metaTitle: "Rule of 40 Explained for SaaS Founders"
metaDescription: "Calculate the SaaS Rule of 40, choose consistent growth and margin inputs, and use the result without mistaking a heuristic for company quality."
oneLiner: "The Rule of 40 adds a software company’s annual growth rate to a defined profitability margin as a compact growth-efficiency check."
prereqs: ["ARR and MRR", "Free Cash Flow", "Profit Margin"]
tags: ["Rule of 40", "SaaS metrics", "growth", "profitability", "free cash flow"]
readingTime: 12
lastUpdated: "2026-08-12"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/unit-economics/rule-of-40"
---

## Snapshot

The **Rule of 40** is a software-company heuristic:

`Rule of 40 score = annual growth rate (%) + profitability margin (%)`

A score of 40 means the two percentages add to 40—not that the business has a 40% return, margin, or probability of success. A company growing 55% with a `-15%` free-cash-flow margin scores 40, as does one growing 15% with a 25% margin.

The formula is easy; comparability is not. State whether growth means ARR, subscription revenue, total revenue, or organic revenue, and whether profitability means free-cash-flow, operating, EBITDA, or adjusted EBITDA margin. Keep the period and currency treatment consistent.

## Clear definition

The Rule of 40 compresses two competing objectives—growth and current profitability—into one number. It is intended as a portfolio or trend screen for recurring-revenue software businesses, not a complete valuation model.

The SaaS Metrics Standards Board recommends annual ARR growth plus free-cash-flow margin, with free cash flow defined as cash from operations less capital expenditures. Its standards document also acknowledges that several alternative versions are used. ([SaaS Metrics Standards Board, Rule of 40](https://www.saasmetricsboard.com/_files/ugd/2a084b_150f405e14ca45b68a1beab8e67217e6.pdf))

Public issuers demonstrate the variation. Blackbaud defines its Rule of 40 as non-GAAP organic revenue growth plus non-GAAP adjusted EBITDA margin. Pegasystems uses annual contract value growth plus free-cash-flow margin. Both call the result Rule of 40, but they are not the same calculation. ([Blackbaud 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1280058/000128005826000006/blkb-20251231.htm); [Pegasystems 2026 proxy statement](https://www.sec.gov/Archives/edgar/data/1013857/000101385726000031/pega-20260424.htm))

For an early-stage founder, the defensible practice is to select the version that best matches the operating model, disclose it, and preserve it across periods.

## Why this matters to founders

### It makes the growth-profitability tradeoff explicit

Growth funded by heavy losses can be rational when acquisition and retention economics are strong. Profitability can also be rational when efficient growth opportunities are scarce. The score forces both quantities onto the same page.

### It improves board and fundraising conversations

A transparent Rule of 40 bridge helps investors see whether changes come from growth, margin, or redefinition. A single score without its components invites the wrong conclusion.

### It disciplines scenario planning

Management can compare a hiring plan that adds ten points of growth but removes twelve margin points with a plan that adds six growth points at a four-point margin cost. The metric does not decide between them, but it makes the exchange visible.

### It exposes metric architecture

Choosing ARR rather than GAAP revenue or adjusted EBITDA rather than free cash flow reveals how management views the business. That can be useful, provided the company also shows the underlying GAAP and cash measures.

## The key framework: define, calculate, decompose, corroborate

### 1. Choose the growth measure

- **ARR growth** is forward-looking and suited to contracted recurring revenue, but ARR is not standardized.
- **Subscription-revenue growth** is more accounting-based but lags bookings and can include implementation choices.
- **Total-revenue growth** is appropriate only when nonrecurring revenue is economically important and comparable.
- **Organic growth** can improve comparability after acquisitions, but the exclusion policy must be stated.

Use year-over-year growth for the same period. Avoid combining quarterly sequential growth with an annual margin.

### 2. Choose the profitability measure

Free-cash-flow margin is closest to liquidity but varies with working capital and capex. Operating margin is more standardized but includes noncash items. EBITDA and adjusted EBITDA can support operating comparison, yet exclusions may be material.

The SEC warns that non-GAAP adjustments can be misleading and requires clear labels and reconciliation for public-company reporting. It also notes that free cash flow has no uniform definition. Founders should apply the same disclosure discipline in investor materials. ([SEC Non-GAAP Financial Measures C&DIs](https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/non-gaap-financial-measures))

### 3. Show the two components

Always display:

`growth rate + margin = Rule of 40 score`

Do not report only the sum. A 45 from 60% growth and `-15%` margin carries different financing risk from a 45 built from 20% growth and 25% margin.

### 4. Track a trailing period and operating plan

Use a trailing-twelve-month actual score for accountability. A forward plan can be shown separately, with assumptions for hiring, pricing, churn, collections, and capital expenditure.

### 5. Corroborate with the causal metrics

Pair the score with gross margin, NRR and GRR, CAC payback, burn multiple, concentration, and runway. These explain whether growth is repeatable and whether reported profitability converts into cash.

### 6. Use a decision matrix, not a pass/fail stamp

- High growth, weak margin: inspect payback, burn, and financing capacity.
- Low growth, strong margin: inspect market saturation, retention, and reinvestment opportunities.
- Weak growth and weak margin: diagnose product, pricing, cost structure, or market fit.
- Strong growth and strong margin: test durability, concentration, and competitive response.

## Worked example

A SaaS startup reports:

- opening ARR: `$5.0 million`;
- ending ARR: `$6.5 million`;
- cash from operations: `-$500,000`;
- capital expenditure: `$150,000`; and
- revenue for the year: `$5.8 million`.

ARR growth is:

`($6.5m - $5.0m) / $5.0m = 30%`

Free cash flow is:

`-$500,000 - $150,000 = -$650,000`

Free-cash-flow margin is:

`-$650,000 / $5.8m = -11.2%`

The stated version of the Rule of 40 is therefore:

`30.0% + (-11.2%) = 18.8`

Suppose adjusted EBITDA is positive `$290,000`, or 5% of revenue. An adjusted-EBITDA version would score 35. The difference is not a rounding issue; it comes from a different margin definition. A useful board slide shows both and reconciles the cash difference instead of selecting the more flattering score.

Management considers a plan that adds `$600,000` of annual sales expense. The plan is forecast to increase ARR growth to 40% while reducing free-cash-flow margin to `-18%`, producing a score of 22. The score improves, but the decision still depends on CAC payback, runway, and confidence in the forecast.

## Common mistakes and misinterpretations

- **Mixing definitions across periods or peers.** ARR growth plus FCF margin is not directly comparable with organic revenue growth plus adjusted EBITDA margin.

- **Treating 40 as a universal law.** Stage, margin structure, market, capital needs, and interest rates change the appropriate tradeoff.

- **Hiding the components.** The same total can represent radically different operating and financing profiles.

- **Using the score alone.** Strong expansion or adjusted earnings can mask churn, low gross margin, concentration, or poor cash conversion.

## When this breaks

The heuristic is weak for pre-revenue startups, usage businesses with volatile consumption, hardware-heavy firms, marketplaces reporting gross transaction value, and businesses dominated by services or acquisitions. The numerator and denominator may not represent the same economic engine.

It can also mislead when growth is purchased through long payback periods, discounts, channel incentives, or low-margin revenue. Adding growth and margin weights a percentage point of each equally even though their valuation and cash effects need not be equal.

Working-capital timing can swing free-cash-flow margin. Annual prepayments may boost cash in one period and reverse later. Adjusted EBITDA versions can exclude recurring stock compensation, restructuring, or acquisition costs. Report a rolling history and reconciliation.

Finally, the metric says nothing about market size, customer concentration, competitive advantage, governance, or balance-sheet risk. It is a lens on a specific tradeoff, not proof of quality or a valuation multiple.

## Related concepts

- [ARR and MRR](/wiki/unit-economics/arr-mrr): define the recurring-revenue growth input.
- [Gross Margin](/wiki/unit-economics/gross-margin): test the economic capacity to fund growth.
- [NRR and GRR](/wiki/unit-economics/net-revenue-retention): distinguish installed-base growth from new acquisition.
- [CAC Payback Period](/wiki/unit-economics/cac-payback-period): evaluate the timing of growth investment recovery.
- [Burn Rate and Runway](/wiki/unit-economics/burn-rate-runway): connect the margin tradeoff with liquidity.
- [Burn Multiple](/wiki/unit-economics/burn-multiple): measure cash consumed per dollar of net new ARR.

## Sources

- [SaaS Metrics Standards Board, Rule of 40 Metric Standards Document](https://www.saasmetricsboard.com/_files/ugd/2a084b_150f405e14ca45b68a1beab8e67217e6.pdf)
- [Blackbaud, 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1280058/000128005826000006/blkb-20251231.htm)
- [Pegasystems, 2026 proxy statement](https://www.sec.gov/Archives/edgar/data/1013857/000101385726000031/pega-20260424.htm)
- [SEC, Non-GAAP Financial Measures Compliance and Disclosure Interpretations](https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/non-gaap-financial-measures)
- [ServiceNow, 2025 annual report and Rule of 40 disclosure](https://www.sec.gov/Archives/edgar/data/1373715/000137371526000041/now2025ars.pdf)

---

# Recommended internal links

Link to ARR and MRR, Gross Margin, NRR and GRR, CAC Payback Period, Burn Rate and Runway, and Burn Multiple.

# Short source list

The SaaS Metrics Standards Board definition, current Blackbaud and Pegasystems disclosures, SEC non-GAAP guidance, and ServiceNow’s current annual report.
