---
title: "Contribution Margin: The Economics of the Next Unit of Growth"
metaTitle: "Contribution Margin for Startup Founders"
metaDescription: "How contribution margin differs from gross margin, how to pick a defensible variable-cost boundary, and why step-fixed costs break the percentage."
oneLiner: "Contribution margin is the revenue left after the costs that actually change with the decision, unit, customer, or cohort you are analyzing."
prereqs: ["Gross Margin", "Fixed vs. Variable Costs", "Marginal Cost and Marginal Revenue"]
tags: ["contribution margin", "contribution profit", "variable costs", "step-fixed costs", "unit economics", "non-GAAP", "pricing"]
readingTime: 10
lastUpdated: "2026-08-13"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/unit-economics/contribution-margin"
status: "published"
publishedAt: "2026-08-13"
---

<!--
Forward links to pages that do not exist yet (verified against content/wiki/concepts on 2026-08-13):
/wiki/economics-for-founders/fixed-vs-variable-costs,
/wiki/economics-for-founders/marginal-cost-marginal-revenue,
/wiki/unit-economics/cac-payback-period, /wiki/unit-economics/customer-lifetime-value
Created in the same batch as this page and therefore live: /wiki/unit-economics/gross-margin,
/wiki/unit-economics/churn-rate, /wiki/unit-economics/net-revenue-retention
Routing rule: pricing pages → /wiki/pricing/<cluster>/<slug>; fundraising → /fundraising/<slug>;
other clusters → /wiki/<cluster>/<slug>.
-->

## Snapshot (TL;DR)

**What it is:** Revenue minus the costs that change with a specific decision, unit, order, customer, cohort, or channel. It answers one question: **does doing more of this make us better off?**

**What it is not:** It is not [gross margin](/wiki/unit-economics/gross-margin), which stops at cost of revenue. It is not a GAAP subtotal — there is no authoritative cost boundary, so the number is only meaningful alongside a stated definition and a reconciliation. And it is emphatically not profitability.

**Why it matters:** Positive gross margin routinely coexists with negative contribution once payment, fulfilment, support, and acquisition costs are included. Contribution margin is the number that should set your discount floor, your channel mix, and your decision to take or refuse a deal.

**Key takeaways:**

- **Name the decision before you compute the number.** The right boundary for accepting one more order is not the right boundary for entering a market.
- **High contribution margin is not profit.** Upstart reported a 56% contribution margin in 2025 alongside net income of $53.6 million.
- **Step-fixed costs break the percentage.** A capacity block that lands mid-period turns a 30% contribution margin into 10% without any change in unit economics.
- **Label it and reconcile it.** If it appears in investor materials it is a non-GAAP measure and the SEC's rules apply.

## What is contribution margin?

```text
contribution profit = revenue − costs that vary with the unit or decision being analyzed
contribution margin = contribution profit / revenue
```

The phrase doing the work is *"that vary with the unit or decision."* There is no universal list. For a single incremental order you would include payment fees, fulfilment, refunds, variable support, and directly attributable performance marketing. For a customer cohort you would include delivery, service, success, retention, and the acquisition cost that scales with cohort volume. Different questions, different boundaries, both correct.

What contribution margin ultimately measures is: **after serving this activity, how much is left to cover step-fixed capacity, product development, administration, financing, tax, and profit?**

### How does it differ from gross margin?

| | Gross margin | Contribution margin |
| --- | --- | --- |
| **Cost boundary** | Cost of revenue, as classified under the accounting policy | Whatever varies with the stated decision |
| **Status** | GAAP subtotal, audited within the financials | Managerial / non-GAAP, unaudited |
| **Boundary set by** | Accounting policy, applied consistently over time | The question being asked, restated per decision |
| **Typical extras included** | — | Performance marketing, sales commissions, variable success, refunds, incentives, fraud loss |
| **Best used for** | Comparability, valuation, structural scalability | Pricing floors, channel choice, deal accept/reject, cohort payback |
| **Comparable across companies?** | Roughly, after reading cost-of-revenue definitions | No |

The most common failure is treating a healthy gross margin as permission to grow. A marketplace can have a 50% gross margin and a 30% contribution margin — and if performance marketing intensifies or take rate compresses, that 30% can go negative while gross margin barely moves.

### Two public definitions, deliberately different

**Upstart** subtracts borrower acquisition costs and borrower verification and servicing costs from revenue from fees, net, and divides by revenue from fees. It states plainly that the measure is non-GAAP, that identifying variable costs requires judgment, that it may not be comparable to other companies' similarly titled measures, and that it does not imply profitability.

**DoorDash** derives Contribution Profit from gross profit after further adjustments including sales-and-marketing items, and describes it as an indicator of the economic impact of orders fulfilled through the platform — the direct expenses of generating and fulfilling an order.

Both are defensible. Neither is transferable. **Define and reconcile your own boundary; do not adopt someone else's.**

## Why does contribution margin matter to founders?

**It tests whether incremental growth actually helps.** A cohort that is gross-margin-positive and contribution-negative destroys value faster the more you sell. This is the single most common way a startup grows itself into a hole while its dashboard looks fine.

**It sets a real price floor.** A discounted deal can look acceptable before sales effort and become negative after onboarding, partner revenue share, and elevated support. Discount policy built on gross margin systematically under-prices the deals that cost the most to serve.

**It makes channel comparisons honest.** Marketplace, partner, self-serve, and direct-sales channels carry different fees, labor, incentives, and loss rates. Contribution — computed on matching boundaries — is the only way to compare them on economics rather than volume.

**It forces capacity into the model.** Unit contribution that looks stable will vanish when volume triggers a new support pod, a warehouse, a GPU reservation, or a compliance function. Modelling those thresholds explicitly is most of the value of the exercise.

## Key Facts

- **A strong contribution margin says almost nothing about profit.** Upstart reported full-year 2025 **Contribution Profit of $531 million at a 56% Contribution Margin** — down from 60% in 2024 — alongside **net income of $53.6 million**. Fifty-six cents of every fee dollar survived variable costs; a few cents survived everything else. ([Upstart FY2025 results](https://ir.upstart.com/news-releases/news-release-details/upstart-announces-fourth-quarter-and-full-year-2025-results))
- **Issuers disclose the judgment involved.** Upstart defines Contribution Profit as revenue from fees, net, less borrower acquisition, verification, and servicing costs, and warns that the measure is non-GAAP, involves judgment in identifying variable costs, may not be comparable across companies, and does not imply profitability. ([Upstart FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1647639/000164763926000027/upst-20251231.htm))
- **The same label describes a different calculation at a different company.** DoorDash derives Contribution Profit from gross profit after additional adjustments including sales-and-marketing items, and uses it to evaluate the direct expenses of generating and fulfilling orders. ([DoorDash FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1792789/000179278926000013/dash-20251231.htm))
- **Removing normal recurring cash operating costs can make the measure misleading.** The SEC staff's non-GAAP interpretations state that adjustments which are not expressly prohibited can still render a measure misleading depending on the facts and circumstances, and that adjustments individually tailoring a recognition or measurement principle apply to both revenue and expenses. ([SEC, Non-GAAP C&DIs](https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/non-gaap-financial-measures))

## How do you calculate contribution margin?

1. **Name the unit and the decision.** Order, transaction, customer-month, location-year, deployment, cohort, or channel. A percentage without a decision unit is an invitation to classify costs however flatters you.
2. **Fix the revenue basis** so it matches the cost period. If the decision is a cash decision, keep a separate cash-contribution schedule — recognized revenue and cash collection diverge, sometimes by a full contract year.
3. **Stack the cost layers as a waterfall,** so each subtotal is inspectable:

```text
  revenue
− cost of revenue                                  → gross profit
− variable selling, commissions, and partner share
− variable customer operations and success
− transaction-specific refunds, fraud, and incentives
                                                   → contribution profit
```

4. **Show the excluded costs immediately below the subtotal.** Step-fixed capacity, R&D, G&A, financing, and tax should be visible, not implied. A waterfall that ends at contribution profit with nothing beneath it is a marketing document.
5. **Separate variable, step-fixed, and sunk.** Variable moves with the unit. Step-fixed moves after a threshold. Sunk is already spent and is irrelevant to a forward marginal decision — though it still matters to whether the business as a whole works.
6. **Stress the boundary at scale.** Test discounting, supplier price changes, support intensity, fraud, returns, utilization, and the next capacity block. **Historical average contribution is not next-unit contribution.**

## Worked example: the cohort that stops contributing

A marketplace cohort generates **$200,000** of monthly platform revenue.

| Cost | Amount | Layer |
| --- | ---: | --- |
| Payment, fraud, and transaction operations | $20,000 | Cost of revenue |
| Delivery and customer support | $80,000 | Cost of revenue |
| Performance marketing attributable to the cohort | $30,000 | Variable selling |
| Variable account management and success | $10,000 | Variable customer ops |

**Gross profit**

```text
$200,000 − ($20,000 + $80,000) = $100,000
gross margin = $100,000 / $200,000 = 50.0%
```

**Contribution profit**

```text
$200,000 − $100,000 − $30,000 − $10,000 = $60,000
contribution margin = $60,000 / $200,000 = 30.0%
```

Both are correct under their stated boundaries, and the 20-point gap is the point of the exercise. Half of every dollar survives delivery; only three-tenths survives the cost of getting and keeping the customer.

### Now add a step-fixed cost

Volume growth requires a second support pod costing **$50,000 per month**, triggered once cohort revenue exceeds **$240,000**. Assume the pre-step cost ratios are unchanged.

| Revenue | Contribution before pod | Pod | Contribution profit | Contribution margin |
| ---: | ---: | ---: | ---: | ---: |
| $200,000 | $60,000 | — | $60,000 | 30.0% |
| $240,000 | $72,000 | — | $72,000 | 30.0% |
| $250,000 | $75,000 | −$50,000 | **$25,000** | **10.0%** |
| $406,667 | $122,000 | −$50,000 | $72,000 | 17.7% |

Growing from $240,000 to $250,000 added $10,000 of revenue and **destroyed $47,000 of contribution profit**. The extra $50,000 of revenue that management expected to yield $15,000 of contribution (`$50,000 × 30%`) instead tripped a capacity block.

**How much revenue refills the pod?**

```text
incremental revenue required = $50,000 / 30% = $166,667
revenue at which contribution returns to the pre-step $72,000
    = ($72,000 + $50,000) / 30% = $406,667
```

So the cohort must reach roughly **$406,667** of monthly revenue — about 70% more than the $240,000 trigger point — before contribution dollars are merely back where they started.

**Two caveats the arithmetic hides.** First, the *marginal* contribution margin on that incremental revenue is still 30%; it is the *average* that collapses and then recovers. Reporting the average around a capacity step will mislead anyone who does not know the step is there. Second, "the pre-step cost ratios are unchanged" is a strong assumption — the volume that triggered a new pod usually also changes support intensity, discounting, and mix. Model the step and the ratio change together, or the answer is precise and wrong.

## What are the common mistakes?

- **Publishing a percentage with no boundary.** Contribution margin without the unit, horizon, and included-cost list is not a metric; it is a claim.
- **Calling it gross margin, or comparing it to someone else's.** Different boundary, different question, no comparability. Upstart's 56% and a marketplace's 30% are not on the same scale.
- **Treating salaried labor as permanently fixed.** Over a 12-month horizon, support and success headcount is step-fixed and economically incremental. "Fixed" is a statement about the horizon, not the cost.
- **Ignoring costs outside the immediate transaction.** Refunds, downstream support, partner revenue share, and retention work are often required to *preserve* the revenue you just counted.
- **Excluding normal recurring cash expenses to make the number look better.** This is the specific behavior the SEC's non-GAAP interpretations target, and it is also how founders talk themselves into scaling a losing motion.

## When does contribution margin break?

**When attribution requires arbitrary allocation.** If you cannot trace a cost to the unit without inventing an allocation key, including it makes the number less reliable, not more. Show it as a separate layer instead of burying it in the subtotal.

**When behavior changes with scale.** The assumption that cost ratios hold is exactly what fails at the moments you most need the metric — during a discount push, a new channel, or a capacity expansion.

**When the window is too short.** Refunds, chargebacks, support tails, and churn all arrive after the sale. A one-month contribution figure for a business with a 90-day return cycle is a forecast, not a measurement.

**When it is mistaken for profitability.** Product, engineering, G&A, financing, taxes, and capacity investment still need funding. Upstart's own disclosure makes this limitation explicit, and the 2025 gap between a 56% contribution margin and $53.6 million of net income shows why it matters.

**When you need one number.** You will not get one. Build several labelled layers — order contribution, cohort contribution, channel contribution — rather than hunting for a single universal percentage.

## Frequently asked questions

**Q:** Should sales commissions be inside or outside contribution margin?

**A:** Inside, if they vary with the deal you are evaluating — which they usually do. This is the clearest structural difference from gross margin, where commissions sit in operating expense. If commissions are a fixed retainer, treat them as step-fixed and show them below the subtotal.

**Q:** Is contribution margin always lower than gross margin?

**A:** Almost always, because it deducts everything gross margin does plus more. The exception is when a company defines a contribution measure that *starts* below gross profit and adds items back — which is precisely the kind of individually tailored presentation the SEC staff's interpretations warn about.

**Q:** What contribution margin do I need before scaling spend?

**A:** There is no threshold that transfers across businesses. The real test is whether cumulative cohort contribution recovers fully loaded acquisition cost inside a payback period your balance sheet can finance — see [CAC Payback Period](/wiki/unit-economics/cac-payback-period). A 60% contribution margin with a 30-month payback is worse than a 30% margin with an 8-month payback.

**Q:** Can I use contribution margin in a fundraising deck?

**A:** Yes, and investors expect it. State the unit, the included costs, and the horizon on the same slide, and reconcile to gross profit. If the company is or becomes an SEC registrant, non-GAAP presentation rules apply — including showing the most directly comparable GAAP measure with no less prominence.

**Q:** How do I handle a customer who is contribution-positive but never repays CAC?

**A:** That is not a contribution-margin problem; it is a lifetime problem. Contribution margin evaluates the marginal unit. Whether the relationship pays back requires combining it with [churn](/wiki/unit-economics/churn-rate) and [LTV](/wiki/unit-economics/customer-lifetime-value). Both tests have to pass.

## Related concepts

- [Gross Margin](/wiki/unit-economics/gross-margin) — the accounting delivery-profit boundary contribution starts from.
- [Fixed vs. Variable Costs](/wiki/economics-for-founders/fixed-vs-variable-costs) — classify cost behavior by driver and horizon.
- [Marginal Cost and Marginal Revenue](/wiki/economics-for-founders/marginal-cost-marginal-revenue) — evaluate the next decision rather than the average.
- [CAC Payback Period](/wiki/unit-economics/cac-payback-period) — recover acquisition investment from cohort contribution.
- [Customer Lifetime Value](/wiki/unit-economics/customer-lifetime-value) — discount future contribution over the relationship.
- [Churn Rate](/wiki/unit-economics/churn-rate) — how long the contribution stream actually lasts.
- [Marketplace Model](/wiki/business-models/marketplace-model) — connect take rate, trust, and transaction costs.
- [Strategic Pricing](/wiki/pricing/foundations/strategic-pricing) — set floors and discount policy on contribution, not revenue.

## Sources

1. Upstart Holdings, Inc., [Fourth Quarter and Full Year 2025 Results](https://ir.upstart.com/news-releases/news-release-details/upstart-announces-fourth-quarter-and-full-year-2025-results), February 10, 2026. Contribution Profit of $531 million, Contribution Margin of 56% (60% in 2024), and net income of $53.6 million.
2. Upstart Holdings, Inc., [FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1647639/000164763926000027/upst-20251231.htm), for the year ended December 31, 2025. Definition of Contribution Profit and Contribution Margin, and the stated non-GAAP limitations.
3. DoorDash, Inc., [FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1792789/000179278926000013/dash-20251231.htm), for the year ended December 31, 2025. Contribution Profit derived from gross profit, and its use in evaluating the direct expenses of generating and fulfilling orders.
4. US Securities and Exchange Commission, [Non-GAAP Financial Measures — Compliance and Disclosure Interpretations](https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/non-gaap-financial-measures), Division of Corporation Finance; questions 100.01 and 100.04–100.06 last updated December 13, 2022. Staff position on misleading adjustments, individually tailored recognition and measurement, and prominence.

**Source-use note:** All figures in the worked example are hypothetical and chosen to make the step-fixed effect legible; they are not benchmarks.

> **Note:** This page is educational and does not constitute accounting, audit, or securities-law advice. Contribution margin is a non-GAAP managerial measure with no authoritative definition, and its presentation in investor materials is subject to rules that vary by jurisdiction and change over time. Consult a qualified accountant or securities counsel before using it in financial reporting or a financing document.
