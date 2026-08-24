---
title: "Marginal Cost and Marginal Revenue: Make the Next-Unit Decision"
metaTitle: "Marginal Cost and Revenue for Founders"
metaDescription: "Calculate marginal cost and marginal revenue for the next customer or capacity block — and why the MR = MC pricing rule rarely applies to a startup."
oneLiner: "Marginal analysis compares the incremental revenue and incremental cost caused by one specific change in output — the next customer, workload, market, or capacity block."
prereqs: ["Fixed vs. Variable Costs", "Contribution Margin", "Price Elasticity of Demand"]
tags: ["marginal cost", "marginal revenue", "incremental economics", "capacity", "step-fixed costs", "pricing", "sunk cost"]
readingTime: 12
lastUpdated: "2026-08-13"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/economics-for-founders/marginal-cost-marginal-revenue"
status: "published"
publishedAt: "2026-08-13"
---

<!--
Forward links to pages that do not exist yet (verified against content/wiki/concepts on 2026-08-13):
/wiki/economics-for-founders/economies-of-scale, /wiki/economics-for-founders/game-theory-price-wars
-->

## Snapshot (TL;DR)

**What it is:** **Marginal cost (MC)** is the change in total cost caused by producing or serving one more unit of output. **Marginal revenue (MR)** is the change in total revenue caused by that same change. Marginal analysis compares them for a specific, stated decision.

**What it is not:** Average cost. Unit variable cost. Gross margin. And `MR = MC` is not a pricing formula for a startup — it is the first-order condition for a profit-maximizing monopolist who already knows their demand curve.

**Why it matters:** Average cost explains the portfolio you already have. Marginal cost decides the next move. Confusing the two makes companies reject profitable deals and accept unprofitable ones, often in the same quarter.

**Key takeaways:**

- **Name the block.** Real startup costs are lumpy and units are heterogeneous, so the honest comparison is usually "the next 1,000 workloads" or "the next sales pod," not one abstract unit.
- **MR is below price whenever winning volume requires discounting existing volume.** The discount applies to the installed base; the revenue only applies to the new units.
- **Sunk cost is not marginal.** Allocating past R&D to a new deal is the most common way a positive-contribution opportunity gets declined.
- **Step-fixed capacity breaks the smooth curve.** The unit that triggers a new pod has a marginal cost thousands of times higher than the unit before it.

## What are marginal cost and marginal revenue?

For a discrete change from `Q1` to `Q2`:

`MC = (total cost at Q2 − total cost at Q1) / (Q2 − Q1)`

`MR = (total revenue at Q2 − total revenue at Q1) / (Q2 − Q1)`

`incremental profit = ΔRevenue − ΔCost`

Strictly, these formulas give the **average incremental cost and revenue across the block**, not the derivative at a point. That distinction is a footnote in a textbook and a load-bearing beam in a startup, because startup cost curves are step functions rather than smooth ones. Say which you mean.

| Concept | Definition | Typical error |
| --- | --- | --- |
| **Average total cost** | Total cost ÷ total units | Used to price the next deal, dragging sunk cost into a forward-looking decision |
| **Unit variable cost** | Cost that scales one-for-one with output | Used as marginal cost, ignoring capacity steps and incremental labor |
| **Marginal cost** | Everything that changes *because of this decision* | Understated by omitting support, fraud, commissions, onboarding, and step-fixed capacity |
| **Price** | What the new unit sells for | Confused with marginal revenue when the sale requires repricing existing volume |
| **Marginal revenue** | Change in *total* revenue caused by the output change | Overstated by ignoring cannibalization, renegotiation, refunds, and credits |

Marginal cost includes every cost caused by the decision — compute, payment fees, support, fulfillment, fraud, commissions, implementation, and any step-fixed capacity it triggers. It excludes sunk cost that does not change.

When you can sell additional units at a constant price without touching existing prices, `MR ≈ P`. When selling more requires cutting price for everyone, marginal revenue falls below the new price. The exact relationship, for a firm facing a downward-sloping demand curve, is:

`MR = P × (1 + 1 / E)` where `E` is the (negative) [price elasticity of demand](/wiki/economics-for-founders/price-elasticity)

At `E = −2`, marginal revenue is half the price. At `E = −1`, marginal revenue is zero. This is why the profit-maximizing price for a firm with positive marginal cost always sits in the **elastic** region.

## Does MR = MC tell you what to charge?

Almost certainly not, and this is the most-abused result in founder-facing economics.

The rule "expand while `MR > MC`, stop where `MR = MC`" is the first-order condition for a **profit-maximizing monopolist facing a known, differentiable demand curve**. Every one of those words is an assumption:

| The rule assumes | The typical startup actually has |
| --- | --- |
| A **known demand curve** | One or two noisy price points, heavily confounded with product changes |
| A **monopolist** — no competitor reaction | Competitors who reprice, bundle, or FUD in response |
| **Smooth, differentiable** cost and demand | Step-fixed capacity, contract minimums, and lumpy enterprise deals |
| A **single product** | A portfolio where the new unit cannibalizes an existing one |
| **Profit maximization** as the objective | Learning, land-grab, reference customers, category definition, runway preservation |
| A **static** one-period decision | Multi-year contracts, expansion revenue, churn, and option value |

What survives is the weaker and far more useful statement: **do not knowingly sell a unit whose incremental revenue is below its incremental cost, and do not decline one whose incremental revenue clearly exceeds it.** That is a screen, not an optimizer. Use it to catch obviously wrong decisions; set price from customer value and segmentation. See [Value-Based Pricing](/wiki/pricing/foundations/value-based-pricing).

## Key Facts

- **Cloud pricing makes some capacity genuinely marginal — with a floor.** AWS bills EC2 On-Demand instances **per second with a 60-second minimum** and no long-term commitment, which converts large fixed hardware outlays into smaller variable cost. The 60-second minimum means very short workloads are not marginal-cost-free. ([AWS, EC2 On-Demand pricing](https://aws.amazon.com/ec2/pricing/on-demand/))
- **Segment-level economics diverge sharply from company averages.** In FY2025, AWS generated **$128.7 billion of segment sales and $45.6 billion of segment operating income** — about **18%** of Amazon's **$716.9 billion** net sales but roughly **57%** of its **$80.0 billion** operating income. ([Amazon, 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm))
- **Consumption businesses still carry real variable delivery cost.** Snowflake reported FY2026 non-GAAP **product gross margin of 75.8%** with **net revenue retention of 125%** — roughly a quarter of each incremental product dollar is consumed by delivery. ([Snowflake FY2026 results](https://www.snowflake.com/en/news/press-releases/snowflake-reports-financial-results-for-the-fourth-quarter-and-full-year-of-fiscal-2026/))
- **Near-zero marginal cost does not mean near-zero cost.** Netflix's marginal cost of one more stream is trivial, yet content is a large committed outlay; FY2025 revenue grew **16%** while operating margin moved from **26.7% to 29.5%**. ([Netflix Q4 2025 shareholder letter](https://s22.q4cdn.com/959853165/files/doc_financials/2025/q4/FINAL-Q4-25-Shareholder-Letter.pdf))

## Why does marginal analysis matter to founders?

**Average margin can reject a good deal.** A company carrying heavy historical fixed cost shows a poor average margin. If that average is loaded onto a new opportunity, the team declines business that would have contributed real cash. The sunk portion should never enter the comparison.

**Average variable cost can accept a bad deal.** The next customer may trigger a capacity reservation, a new support shift, a compliance audit, or a custom integration. Averages smooth those thresholds away and make the deal look cheaper than it is.

**Pricing decisions reach backwards into the installed base.** A discount designed to win incremental units usually applies to renewals and existing accounts too. Marginal revenue has to net out that cannibalization, or the model will recommend a price cut that shrinks the business.

**Runway converts timing into economics.** A capacity investment that is profitable across three years can still be unfinanceable this quarter. Cash timing, downside demand, and exit penalties belong inside the decision, not in a footnote. See [Burn Rate and Runway](/wiki/unit-economics/burn-rate-runway).

## How do you run the analysis?

1. **State the counterfactual.** Compare "accept this block" against "do not accept it," holding unrelated plans constant. If a cost appears in both branches, it is not incremental.
2. **Choose a meaningful output unit.** Orders, successful tasks, customer-months, workloads, locations, or a capacity tranche. Separate segments with materially different price or cost.
3. **Build incremental revenue.** New recurring or usage revenue, *minus* discounts extended to existing volume, *plus or minus* expected expansion and churn effects, net of refunds, credits, and mix — then adjust for probability and timing.
4. **Build incremental cost.** Direct variable cost, incremental labor, commissions, support, losses, and any step-fixed infrastructure. Add opportunity cost when the capacity could serve a better use.
5. **Compare across the right horizon.** For a reversible short-run decision, contribution is enough. For hiring, market entry, or capacity, discount the cash flows: `incremental NPV = Σ [(inflow_t − outflow_t) / (1 + r)^t]`.
6. **Apply constraints last.** Positive expected incremental value is necessary, not sufficient. Cash, quality, capacity, legal, safety, and strategic limits all sit above the arithmetic.

## Worked example: the next block of workloads

A SaaS infrastructure company serves **10,000 monthly workloads**. It can sell the next **1,000 at $12** each. Direct compute and support cost **$4** per workload, but capacity above 10,000 requires a new pod costing **$9,000 per month** that supports up to **5,000** additional workloads.

### Case A — sell only the 1,000-workload block

| | Amount |
| --- | ---: |
| Incremental revenue | 1,000 × $12 = **$12,000** |
| Direct variable cost | 1,000 × $4 = $4,000 |
| Step-fixed pod | $9,000 |
| **Incremental cost** | **$13,000** |
| **Incremental profit** | **−$1,000** |

`MR per workload = $12`  ·  `average incremental cost per workload = $13`

Reject. Note the phrasing: **$13 is the average incremental cost over the block, not the marginal cost of any single unit.** Workload 10,001 has a true marginal cost of `$4 + $9,000 = $9,004`; workloads 10,002 to 15,000 cost $4 each. Reporting "$13 marginal cost" is a convenient average that hides a discontinuity — which is precisely the thing the decision turns on.

### Case B — same pod, more utilization

If credible demand is **3,000** workloads rather than 1,000:

| | Amount |
| --- | ---: |
| Incremental revenue | 3,000 × $12 = **$36,000** |
| Direct variable cost | 3,000 × $4 = $12,000 |
| Step-fixed pod | $9,000 |
| **Incremental cost** | **$21,000** |
| **Average incremental cost per workload** | **$7** |
| **Incremental profit** | **+$15,000** |

The identical capacity decision reverses on utilization alone. Break-even volume for the pod is:

`$9,000 / ($12 − $4) = 1,125 workloads`

So the pod pays for itself somewhere between the 1,000 and 3,000 cases — a threshold worth knowing before the demand conversation, not after.

### Case C — the price cut that looks like growth

Now suppose winning those 3,000 extra workloads requires cutting price from **$12 to $10 for all 13,000 workloads**, including the 10,000 already served.

| | Before | After |
| --- | ---: | ---: |
| Workloads | 10,000 | 13,000 |
| Price | $12 | $10 |
| **Revenue** | **$120,000** | **$130,000** |

`MR per added workload = ($130,000 − $120,000) / 3,000 = $3.33`

Marginal revenue is **$3.33**, against an average incremental cost of **$7** for that block (or $4 if the pod is already paid for). Revenue grew $10,000 and the decision still destroys value, because the $2 discount on 10,000 existing workloads costs $20,000 — twice the revenue the new volume brought in. The new price of $10 comfortably exceeds the $4 direct variable cost, which is exactly why this mistake is so easy to make.

**Caveats on the precision.** All three cases assume the demand is real and immediate, the pod is the only step triggered, no existing customer renegotiates beyond the modeled discount, and the monthly frame is the right one. Change the horizon to twelve months with churn and expansion, and Case A can turn positive while Case C stays negative. Run the block over the horizon the commitment actually spans.

## What are the common mistakes?

- **Using average cost for a forward-looking decision.** Ask what actually changes if you say yes. Nothing else belongs in the comparison.
- **Treating unit variable cost as marginal cost.** Step-fixed capacity, incremental headcount, onboarding, and support tiers are all caused by the decision even though they are not per-unit.
- **Allocating sunk R&D to reject positive contribution.** Money already spent cannot be recovered by declining revenue.
- **Ignoring discounts on the installed base.** Marginal revenue can be a fraction of the new price — $3.33 against a $10 list price in the example above.
- **Reporting block averages as marginal cost.** With step costs, the average across a block and the cost of the marginal unit can differ by three orders of magnitude.

## When does marginal analysis break?

**When output changes the product.** Adding a marketplace participant changes value for other participants ([network effects](/wiki/economics-for-founders/network-effects)); adding an ad slot can reduce retention; adding a low-fit customer can raise support load and drag the roadmap. These are real costs and benefits that a per-unit table does not capture.

**When the commitment is irreversible and demand is uncertain.** A data center, a regulated-market entry, or a specialized hire creates option value and abandonment value that a one-period comparison misses. Use scenarios and, where the stakes justify it, an explicit option framing.

**When capacity is shared or contended.** If the pod also serves another product line, its cost is not fully caused by this decision, and the opportunity cost of the capacity may exceed its cash cost.

**When the price is not yours to set.** In a competitive market with close substitutes, the demand curve you face depends on rivals' responses. Marginal revenue computed on a static demand curve is then a fiction. See [Game Theory and Price Wars](/wiki/economics-for-founders/game-theory-price-wars).

**When constraints are not economic.** Positive expected contribution does not justify serving a prohibited use, breaching a safety limit, or accepting unmanaged legal risk.

## Frequently asked questions

**Q:** Is marginal cost the same as unit variable cost?

**A:** Only when there are no step costs, no incremental labor, and no decision-specific overhead. In practice they diverge exactly when the decision is interesting — at capacity thresholds, on the first deal in a new segment, or on any customer requiring implementation work.

**Q:** Why is marginal revenue lower than price?

**A:** Because selling more usually requires a lower price for everyone, and the price cut applies to volume you already had. Formally, `MR = P × (1 + 1/E)`. At an elasticity of −2, marginal revenue is half of price; at −1, it is zero.

**Q:** Should I price at marginal cost to win a strategic logo?

**A:** You can, but call it what it is — a customer acquisition investment funded from the marketing budget, with a stated payback and an exit path back to list price. Priced as economics rather than as investment, it becomes a permanent reference price you will have to defend on the next renewal. See [Penetration Strategy](/wiki/pricing/foundations/penetration-strategy).

**Q:** How do I handle a shared cost like a platform team?

**A:** Ask whether the decision changes that team's size or spend within the decision horizon. If not, it is not incremental — even though your accounting system allocates it. Allocation and causation are different questions.

**Q:** Does near-zero marginal cost mean I should sell at any price above zero?

**A:** No. Near-zero marginal cost sets the floor for a one-off, non-repeating decision. It says nothing about the price that funds the large committed costs, the reference price you are establishing, or what competitors will do next. Use [contribution margin](/wiki/unit-economics/contribution-margin) and value, not the floor.

## Related concepts

- [Fixed vs. Variable Costs](/wiki/economics-for-founders/fixed-vs-variable-costs): classify cost behavior and locate the capacity steps before running any marginal comparison.
- [Contribution Margin](/wiki/unit-economics/contribution-margin): the per-unit result of the calculation on this page.
- [Gross Margin](/wiki/unit-economics/gross-margin): the reported average that marginal analysis deliberately sets aside.
- [Price Elasticity of Demand](/wiki/economics-for-founders/price-elasticity): estimate the volume response that determines marginal revenue.
- [Value-Based Pricing](/wiki/pricing/foundations/value-based-pricing): set the price level from customer value; use `MR` vs `MC` as a floor check.
- [Usage-Based Pricing](/wiki/pricing/models-and-metering/usage-based-pricing): align charged units with the units that actually drive marginal cost.
- [Burn Rate and Runway](/wiki/unit-economics/burn-rate-runway): the cash constraint that sits above a positive-NPV capacity decision.
- [GPU and Compute Economics](/wiki/ai-economics/gpu-compute-economics): the most lumpy capacity steps most founders will meet.
- [Inference vs. Training Costs](/wiki/ai-economics/inference-vs-training-costs): separate the marginal cost of serving from the sunk cost of building.
- [Economies of Scale](/wiki/economics-for-founders/economies-of-scale): distinguish falling average cost from a favourable marginal decision.
- [Game Theory and Price Wars](/wiki/economics-for-founders/game-theory-price-wars): include the competitor's response inside marginal revenue.

## Sources

1. Amazon Web Services, ["Amazon EC2 On-Demand Instance Pricing"](https://aws.amazon.com/ec2/pricing/on-demand/), AWS pricing documentation. Per-second billing with a 60-second minimum and no long-term commitment; the basis for the "variable, but with a floor" point.
2. Amazon Web Services, ["Instance purchasing options"](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-purchasing-options.html), Amazon EC2 User Guide. Reserved Instances, Savings Plans, and Capacity Reservations — the mechanisms that convert variable cost back into committed cost.
3. Amazon.com, Inc., [2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm), filed February 2026. AWS segment sales and operating income against consolidated net sales and operating income.
4. Snowflake Inc., ["Financial Results for the Fourth Quarter and Full-Year of Fiscal 2026"](https://www.snowflake.com/en/news/press-releases/snowflake-reports-financial-results-for-the-fourth-quarter-and-full-year-of-fiscal-2026/), 25 February 2026. Non-GAAP product gross margin and net revenue retention for a consumption-priced business.
5. Netflix, Inc., [Q4 2025 shareholder letter](https://s22.q4cdn.com/959853165/files/doc_financials/2025/q4/FINAL-Q4-25-Shareholder-Letter.pdf), January 2026. FY2025 revenue growth and operating-margin expansion, used to separate near-zero marginal cost from large committed cost.
6. Lerner, A. P., ["The Concept of Monopoly and the Measurement of Monopoly Power"](https://academic.oup.com/restud/article-abstract/1/3/157/1518702), *Review of Economic Studies* 1(3), 1934, 157–175. Origin of the markup condition that the `MR = MC` rule implies, and of the monopoly assumption qualified above.

Company filings, press releases, and vendor pricing pages are issuer or vendor disclosures cited to show how real cost structures behave; they are not independent verification of any modelling approach. The worked example is hypothetical and all figures in it are illustrative.

---

*This page is an educational and operating explanation, not accounting or financial advice. Cost classification for external reporting follows the applicable accounting framework and may differ from the decision-oriented treatment described here — consult a qualified accountant.*
