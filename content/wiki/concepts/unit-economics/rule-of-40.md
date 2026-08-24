---
title: "Rule of 40: Balancing SaaS Growth and Profitability"
metaTitle: "Rule of 40 Explained for SaaS Founders"
metaDescription: "Calculate the SaaS Rule of 40, pick consistent growth and margin inputs, and see how much the score moves when public issuers change the definition."
oneLiner: "The Rule of 40 adds a software company's annual growth rate to a defined profitability margin as a compact check on whether growth is being bought at a reasonable price."
prereqs: ["ARR and MRR", "Gross Margin", "Free Cash Flow"]
tags: ["Rule of 40", "SaaS metrics", "growth", "profitability", "free cash flow", "non-GAAP"]
readingTime: 12
lastUpdated: "2026-08-13"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/unit-economics/rule-of-40"
status: "published"
publishedAt: "2026-08-13"
---

<!--
Forward links to pages that do not exist yet (verified against content/wiki/concepts on 2026-08-13):
/wiki/unit-economics/arr-mrr, /wiki/unit-economics/gross-margin,
/wiki/unit-economics/net-revenue-retention, /wiki/unit-economics/cac-payback-period,
/wiki/unit-economics/customer-acquisition-cost
Links to pages published in this same batch: /wiki/unit-economics/burn-rate-runway,
/wiki/unit-economics/burn-multiple, /wiki/unit-economics/magic-number
Routing rule: pricing pages -> /wiki/pricing/<cluster>/<slug>; fundraising -> /fundraising/<slug>; other clusters -> /wiki/<cluster>/<slug>
-->

## Snapshot (TL;DR)

**What it is:** A software-company heuristic that adds an annual growth rate to a profitability margin:

```text
Rule of 40 score = annual growth rate (%) + profitability margin (%)
```

**What it is not:** It is not a 40% return, a 40% margin, or a probability of success. It is not standardised, not comparable across companies without matching definitions, and not a valuation model. A company growing 55% with a −15% free-cash-flow margin scores 40; so does one growing 15% with a 25% margin. Those are radically different businesses.

**Why it matters:** It forces growth and current profitability onto the same line, so a board can see the exchange rate between them instead of arguing about which one is the "real" metric.

**Key takeaways:**
- The formula is trivial; **comparability is the entire problem**. State whether growth means ARR, subscription revenue, total revenue, or organic revenue — and whether margin means free cash flow, operating, EBITDA, or adjusted EBITDA.
- The same company in the same year can score anywhere across a **25-point range** depending on which definition it picks. Blackbaud's FY2025 does exactly that.
- Never publish the sum alone. Always show `growth + margin = score`.
- Nobody "invented" 40 as a threshold. Two VCs popularised a rule they heard from a late-stage investor in a 2015 board meeting.
- It is a screen for scaled recurring-revenue software. It says nothing useful about a pre-revenue, usage-volatile, hardware-heavy, or services-dominated business.

## What is the Rule of 40?

The Rule of 40 compresses two competing objectives — growth and current profitability — into one number, on the logic that a software company is doing acceptably if it is either growing fast or converting revenue to cash, and doing badly if it is doing neither.

**Where it comes from.** In February 2015 Brad Feld published "The Rule of 40% For a Healthy SaaS Company," describing a rule he had just heard from a late-stage investor in a board meeting; Fred Wilson wrote up the same conversation days later. Neither claims authorship, and the original framing was aimed at software companies with meaningful scale — roughly $50 million of revenue and up. The threshold of 40 is a convention that stuck, not a finding.

**Where the closest thing to a standard sits.** The SaaS Metrics Standards Board recommends **annual ARR growth rate plus free-cash-flow margin**, with free cash flow defined as cash from operations less capital expenditures. Two details in its standard are usually missed:

1. In its ARR-based calculation, the FCF margin denominator is **average ARR in the period**, not revenue.
2. It publishes a second, GAAP-revenue calculation precisely because most public companies report that way — and it recommends running both if you want to benchmark against public comparables.

For a private founder, the defensible practice is to select the version that matches the operating model, disclose it in full, and preserve it across periods.

## Why does the definition matter so much?

Because the spread between definitions is larger than the differences the metric is supposed to detect. Three current public examples, all from FY2025:

| Company | Growth input | Margin input | Score |
| --- | --- | --- | --- |
| Blackbaud (as reported) | Non-GAAP organic revenue growth **5.5%** | Non-GAAP adjusted EBITDA margin **35.9%** | **41.4** |
| Blackbaud (same year, FCF basis) | Non-GAAP organic revenue growth **5.5%** | Non-GAAP free-cash-flow margin **18.0%** | **23.5** |
| Blackbaud (same year, all-GAAP top line) | GAAP revenue growth **−2.3%** | Non-GAAP free-cash-flow margin **18.0%** | **15.7** |
| Pegasystems (stock-option version) | ACV growth **17%** | FCF as % of total revenue **28.0%** | **45.0** |
| Pegasystems (bonus-plan version) | ACV growth **17%** | FCF as % of year-end ACV **30.5%** | **47.5** |
| ServiceNow | Subscription revenue growth **21%** | Non-GAAP FCF margin **35%** | **56** |

Two observations. First, Blackbaud's FY2025 score moves **25.7 points** — from 41.4 to 15.7 — without a single operating fact changing; only the definition moves. Second, Pegasystems applies *two different denominators to the same free-cash-flow number inside a single proxy statement*: percentage of total revenue for its performance-based stock options, percentage of year-end ACV for its Corporate Incentive Compensation Plan. Both are disclosed and both are defensible. Neither is comparable to the other.

This is why the metric belongs on a slide as a bridge, never as a headline.

## Key Facts

- **The rule was popularised, not invented, in 2015.** Brad Feld's February 2015 post describes hearing "the 40% rule for a healthy software company" from a late-stage investor at a board meeting, and Fred Wilson published his version of the same conversation the same month. ([Feld, "The Rule of 40% For a Healthy SaaS Company"](https://feld.com/archives/2015/02/rule-40-healthy-saas-company/); [Wilson, "The 40% Rule"](https://avc.com/2015/02/the-40-rule/))
- **The standards body recommends ARR growth plus FCF margin — over average ARR.** The SaaS Metrics Standards Board's Rule of 40 standard defines free cash flow as cash from operations minus capital expenditures and computes FCF margin against **average ARR in the period** in its primary calculation, with a parallel GAAP-revenue calculation for public benchmarking. ([SaaS Metrics Standards Board, Rule of 40 standard](https://www.saasmetricsboard.com/rule-of-40))
- **One company, one year, a 25.7-point spread.** Blackbaud reported FY2025 non-GAAP organic revenue growth of 5.5%, non-GAAP adjusted EBITDA margin of 35.9% and a **Rule of 40 score of 41.4%** — while the same filing shows GAAP revenue growth of **−2.3%** and non-GAAP free-cash-flow margin of **18.0%**, which combine to 15.7. ([Blackbaud Q4/FY2025 results, 10 February 2026](https://investor.blackbaud.com/news-releases/news-release-details/blackbaud-announces-2025-fourth-quarter-and-full-year-results))
- **Two denominators, one proxy statement.** Pegasystems states that "Rule of 40 is calculated by adding the Company's ACV growth and free cash flow margin," where FCF margin is a percentage of total revenue for performance-based stock options **or** a percentage of year-end ACV for the bonus plan. On FY2025 ACV growth of 17% and free cash flow of $490.7 million, those give 45.0 and 47.5. ([Pegasystems 2026 proxy statement](https://www.sec.gov/Archives/edgar/data/1013857/000101385726000031/pega-20260424.htm))
- **Scores well above 40 exist and are disclosed component-by-component.** ServiceNow's FY2025 subscription revenues grew **21%** to $12,883 million while non-GAAP free-cash-flow margin was **35%** of total revenue — a Rule-of-40-style score of 56, with the non-GAAP margin adding back business-combination costs, which the reconciliation discloses. ([ServiceNow Q4 and full-year 2025 results, 28 January 2026](https://newsroom.servicenow.com/press-releases/details/2026/ServiceNow-Reports-Fourth-Quarter-and-Full-Year-2025-Financial-Results-Board-of-Directors-Authorizes-Additional-5B-for-Share-Repurchase-Program/default.aspx))

## How do you calculate it without fooling yourself?

### 1. Choose the growth measure

| Growth input | Best for | Watch out for |
| --- | --- | --- |
| ARR growth | Contracted recurring revenue; forward-looking | ARR is not a GAAP measure and is not standardised |
| Subscription-revenue growth | Accounting-grounded comparison | Lags bookings; sensitive to implementation and recognition choices |
| Total-revenue growth | Businesses where non-recurring revenue is economically real | Mixes services and product economics |
| Organic revenue growth | Comparability after acquisitions or divestitures | The exclusion policy must be stated and applied to both periods |

Use year-over-year growth for the same period. Never combine quarterly sequential growth with an annual margin.

### 2. Choose the profitability measure

Free-cash-flow margin is closest to liquidity but swings with working capital and capex. Operating margin is more standardised but includes non-cash items. EBITDA and adjusted EBITDA support operating comparison, but the exclusions can be very large — Blackbaud's FY2025 adjusted EBITDA adds back $92.9 million of stock-based compensation on $1,128 million of revenue, which is 8.2 points of margin on its own.

SEC staff guidance is the right discipline here even for private companies: non-GAAP adjustments can be misleading, labels must be clear, reconciliation is required, and free cash flow has no uniform definition.

### 3. Show both components, always

```text
growth rate + margin = Rule of 40 score
```

A 45 built from 60% growth and a −15% margin carries entirely different financing risk from a 45 built from 20% growth and a 25% margin. The first needs a funded balance sheet; the second needs a growth thesis.

### 4. Anchor on a trailing period

Use a trailing-twelve-month actual score for accountability. Show the forward plan separately, with named assumptions for hiring, pricing, churn, collections, and capex.

### 5. Corroborate with the causal metrics

The score is an outcome. The diagnosis lives in [Gross Margin](/wiki/unit-economics/gross-margin), [NRR and GRR](/wiki/unit-economics/net-revenue-retention), [CAC Payback Period](/wiki/unit-economics/cac-payback-period), [Burn Multiple](/wiki/unit-economics/burn-multiple), customer concentration, and [runway](/wiki/unit-economics/burn-rate-runway).

### 6. Read it as a decision matrix, not a pass/fail stamp

| Position | What to inspect first |
| --- | --- |
| High growth, weak margin | CAC payback, burn multiple, financing capacity, cash floor date |
| Low growth, strong margin | Market saturation, retention, whether reinvestment options exist at all |
| Weak growth, weak margin | Product, pricing, cost structure, market fit — the score is not the problem |
| Strong growth, strong margin | Durability, concentration, competitive response, whether the margin is definitional |

## Worked example

A SaaS startup reports, for the year:

| Input | Value |
| --- | --- |
| Opening ARR | $5,000,000 |
| Closing ARR | $6,500,000 |
| Cash from operations | −$500,000 |
| Capital expenditure | $150,000 |
| GAAP revenue | $5,800,000 |
| Adjusted EBITDA | $290,000 |

**Step 1 — growth.**

```text
ARR growth = ($6,500,000 - $5,000,000) / $5,000,000
           = $1,500,000 / $5,000,000
           = 30.0%
```

**Step 2 — free cash flow.**

```text
FCF = cash from operations - capex
    = -$500,000 - $150,000
    = -$650,000
```

**Step 3 — margin, and the denominator choice.** Divided by GAAP revenue:

```text
FCF margin = -$650,000 / $5,800,000 = -11.2%
Score      = 30.0% + (-11.2%) = 18.8
```

Divided by **average ARR**, as the SaaS Metrics Standards Board's ARR calculation specifies:

```text
Average ARR = ($5,000,000 + $6,500,000) / 2 = $5,750,000
FCF margin  = -$650,000 / $5,750,000 = -11.3%
Score       = 30.0% + (-11.3%) = 18.7
```

Here the denominator choice is worth only a tenth of a point, because revenue and average ARR happen to be close. That will not be true for a company mid-ramp, where ARR runs well ahead of recognised revenue and the ARR-denominated margin looks materially better. Check the gap before assuming it is immaterial.

**Step 4 — the margin definition, which is not immaterial.** Adjusted EBITDA of $290,000 is exactly 5.0% of $5,800,000 of revenue:

```text
Adjusted-EBITDA version = 30.0% + 5.0% = 35.0
```

The company can report **18.8** or **35.0** for the same year. The 16.2-point difference is the $940,000 gap between adjusted EBITDA and free cash flow — non-cash charges, working capital, and capex. A useful board slide shows both and reconciles the gap; a bad one picks the flattering number.

**Step 5 — the decision the score does not make.** Management considers adding $600,000 of annual sales expense, forecast to lift ARR growth to 40% while pushing FCF margin to −18%:

```text
Plan score = 40.0% + (-18.0%) = 22.0
```

The score improves by 3.2 points against the 18.8 baseline. That is not the decision. At −18% of $5.8 million the plan burns roughly $1,044,000 of free cash flow in the year, against $650,000 today — an extra $394,000 of cash for 10 points of growth. Whether that is a good trade depends on CAC payback, on retention, and on how many months of [runway](/wiki/unit-economics/burn-rate-runway) the extra burn removes. The Rule of 40 makes the exchange visible; it does not price it.

## What are the common mistakes?

- **Mixing definitions across periods or peers.** ARR growth plus FCF margin is not comparable with organic revenue growth plus adjusted EBITDA margin. As the table above shows, the gap can exceed 25 points.
- **Treating 40 as a law.** It came from one late-stage investor's rule of thumb for scaled software companies. Stage, gross margin, capital intensity, and the cost of capital all change the appropriate trade-off.
- **Publishing the sum without the components.** The same total describes opposite financing profiles.
- **Letting adjusted EBITDA do the work.** If the adjustments are large — recurring stock compensation, restructuring, acquisition costs — the score is measuring the adjustment policy.
- **Using it as evidence of quality.** A strong score can coexist with weak retention, dangerous concentration, or a low gross margin. It is a lens on one trade-off, not a verdict.

## When does the Rule of 40 break?

**Before scale.** For a pre-revenue or sub-$5M company the growth percentage is arithmetic noise off a tiny base, and the margin is dominated by fixed cost. The rule was framed for companies an order of magnitude larger.

**Outside recurring-revenue software.** Usage businesses with volatile consumption, hardware-heavy firms, marketplaces reporting gross transaction value, and services- or acquisition-driven businesses put a numerator and a denominator on the page that do not describe the same economic engine.

**When a point of growth and a point of margin are not worth the same.** The formula weights them equally by construction. Growth bought through long payback periods, discounts, channel incentives, or low-gross-margin revenue is worth less than the arithmetic implies.

**When working capital does the talking.** Annual prepayments can lift free-cash-flow margin in one period and reverse it in the next. Report a rolling history and the reconciliation, not a point estimate.

**When the question is actually about something else.** The metric is silent on market size, concentration, competitive advantage, governance, and balance-sheet risk. It does not translate into a valuation multiple, however often it is used that way.

## Frequently asked questions

**Q:** Which version should a private company report to investors?

**A:** Pick the one that matches how you actually run the business, disclose both components and the denominator, and keep it stable. If you are benchmarking against public comparables, run the GAAP-revenue version alongside it — that is exactly why the SaaS Metrics Standards Board publishes two calculations rather than one.

**Q:** Is a score below 40 a failure?

**A:** No, and for most venture-stage companies it is the normal state. A 20 built from 45% growth and a −25% margin is a financing question; a 20 built from 5% growth and a 15% margin is a strategy question. The number alone does not distinguish them, which is why the components are mandatory.

**Q:** Can we use adjusted EBITDA instead of free cash flow?

**A:** You can, and many private companies do, but disclose the bridge. In the worked example above the choice was worth 16.2 points. If your adjusted EBITDA adds back recurring stock-based compensation, say so — Blackbaud's FY2025 add-back was $92.9 million, or 8.2 points of margin.

**Q:** Does a Rule of 40 score justify a valuation multiple?

**A:** Not on its own. The correlation between the score and public software multiples is real but unstable across rate environments, and it is measured on scaled public companies. Treat it as one input to a scenario, not as a coefficient.

**Q:** How often should we recalculate it?

**A:** Annually in line with the fiscal year, with quarterly trailing-twelve-month readings to see the trend — the standards board recommends the same cadence. Quarterly point-in-time scores on their own are noisy for anything with seasonality or lumpy collections.

## Related concepts

- [ARR and MRR](/wiki/unit-economics/arr-mrr) — define the recurring-revenue growth input.
- [Gross Margin](/wiki/unit-economics/gross-margin) — test the economic capacity to fund growth at all.
- [NRR and GRR](/wiki/unit-economics/net-revenue-retention) — distinguish installed-base growth from new acquisition.
- [CAC Payback Period](/wiki/unit-economics/cac-payback-period) — evaluate the timing of growth investment recovery.
- [Burn Rate and Runway](/wiki/unit-economics/burn-rate-runway) — connect the margin trade-off to liquidity and decision dates.
- [Burn Multiple](/wiki/unit-economics/burn-multiple) — measure cash consumed per dollar of net new ARR.
- [SaaS Magic Number](/wiki/unit-economics/magic-number) — test whether the growth half of the score is being bought efficiently.

## Sources

1. Brad Feld, ["The Rule of 40% For a Healthy SaaS Company"](https://feld.com/archives/2015/02/rule-40-healthy-saas-company/), *Feld Thoughts*, 3 February 2015. Primary account of the rule being described by a late-stage investor at a board meeting, for software companies at scale.
2. Fred Wilson, ["The 40% Rule"](https://avc.com/2015/02/the-40-rule/), *AVC*, February 2015. Second contemporaneous write-up of the same conversation; together these two posts are why the convention spread.
3. SaaS Metrics Standards Board, [Rule of 40 standard](https://www.saasmetricsboard.com/rule-of-40) (with [downloadable standards document](https://www.saasmetricsboard.com/_files/ugd/2a084b_150f405e14ca45b68a1beab8e67217e6.pdf)); accessed 13 August 2026. Source for the recommended ARR-growth-plus-FCF-margin formulation, the average-ARR denominator, the parallel GAAP-revenue calculation, and the recommended calculation cadence.
4. Blackbaud, Inc., [Fourth Quarter and Full Year 2025 Results](https://investor.blackbaud.com/news-releases/news-release-details/blackbaud-announces-2025-fourth-quarter-and-full-year-results), 10 February 2026. Source for Blackbaud's stated Rule of 40 definition (non-GAAP organic revenue growth plus non-GAAP adjusted EBITDA margin), the 41.4% FY2025 score, and the GAAP revenue growth, free-cash-flow margin and stock-based compensation figures used to construct the alternative scores.
5. Pegasystems Inc., [Definitive Proxy Statement (DEF 14A), filed 2026](https://www.sec.gov/Archives/edgar/data/1013857/000101385726000031/pega-20260424.htm). Source for the ACV-growth-plus-FCF-margin definition and for the two different FCF-margin denominators used in the same document.
6. ServiceNow, Inc., [Fourth Quarter and Full-Year 2025 Financial Results](https://newsroom.servicenow.com/press-releases/details/2026/ServiceNow-Reports-Fourth-Quarter-and-Full-Year-2025-Financial-Results-Board-of-Directors-Authorizes-Additional-5B-for-Share-Repurchase-Program/default.aspx), 28 January 2026. Source for FY2025 subscription revenue growth, the non-GAAP free-cash-flow margin of 35% of total revenues, and the reconciliation showing what the non-GAAP margin adds back.
7. US Securities and Exchange Commission, Division of Corporation Finance, [Non-GAAP Financial Measures Compliance and Disclosure Interpretations](https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/non-gaap-financial-measures), last updated 13 December 2022. Source for the labelling and reconciliation requirements and for the absence of a uniform free-cash-flow definition.

**Source-use note:** The company figures above are management's own non-GAAP presentations, reconciled in the cited documents. The alternative scores in the comparison table are arithmetic this page performs on those disclosed components; the companies report only the versions they label as their own.

> **Note:** This page is educational and does not constitute accounting, tax, legal, or investment advice. Non-GAAP measures, ARR, and organic-growth adjustments are not standardised, and their presentation in investor materials is subject to rules that vary by jurisdiction and filing status. Consult a qualified accountant or securities counsel before using any of these measures in fundraising or reporting materials.
