# Editorial handoff

**Scheduled concept:** Marginal Cost & Marginal Revenue  
**Calendar date:** 2026-09-05  
**Priority / phase:** 56 / P2  
**Proposed page title:** Marginal Cost and Marginal Revenue: Make the Next-Unit Decision  
**Recommended URL:** `/wiki/economics-for-founders/marginal-cost-marginal-revenue`  
**Primary keyword:** marginal cost and marginal revenue  
**Search intent:** Practical economic decision-making. The reader wants to calculate the incremental revenue and cost of the next customer, unit, workload, or capacity block; decide whether to expand; and avoid confusing averages with marginal economics.

**Suggested meta title:** Marginal Cost and Revenue for Founders  
**Suggested meta description:** Calculate marginal cost, marginal revenue, contribution, capacity steps, and the economics of the next customer or workload.

---

# Complete wiki draft

---
title: "Marginal Cost and Marginal Revenue: Make the Next-Unit Decision"
metaTitle: "Marginal Cost and Revenue for Founders"
metaDescription: "Calculate marginal cost, marginal revenue, contribution, capacity steps, and the economics of the next customer or workload."
oneLiner: "Marginal analysis compares the incremental revenue and incremental cost caused by a specific change in output."
prereqs: ["Unit Economics", "Fixed vs. Variable Costs", "Price Elasticity of Demand"]
tags: ["marginal cost", "marginal revenue", "incremental economics", "capacity", "pricing"]
readingTime: 12
lastUpdated: "2026-08-12"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/economics-for-founders/marginal-cost-marginal-revenue"
---

## Snapshot

**Marginal cost (MC)** is the change in total cost caused by producing or serving an additional unit or block of output. **Marginal revenue (MR)** is the change in total revenue caused by that output change.

The basic rule is to expand while expected marginal revenue exceeds expected marginal cost, subject to capacity, risk, cash, and strategic constraints. In real startups, costs are often lumpy and units heterogeneous, so the useful comparison may be the next 1,000 workloads, next market, next sales pod, or next capacity block—not one abstract unit.

Average cost explains the portfolio. Marginal cost decides the next move.

## Clear definition

For a discrete change:

`MC = (total cost at Q2 - total cost at Q1) / (Q2 - Q1)`

`MR = (total revenue at Q2 - total revenue at Q1) / (Q2 - Q1)`

`incremental profit = change in revenue - change in cost`

When the firm can sell additional units at a fixed price without changing existing price, marginal revenue is approximately that price. When selling more requires lowering price for existing units, marginal revenue is lower than the new price because the discount applies to prior volume.

Marginal cost includes every cost caused by the decision: compute, payment fees, support, fulfillment, fraud, commissions, implementation, and any step-fixed capacity. It excludes sunk cost that does not change.

Cloud computing makes some formerly fixed infrastructure variable. AWS describes On-Demand instances as per-second capacity without long-term commitment, transforming large fixed costs into smaller variable costs. Commitments and reservations reverse part of that flexibility. ([AWS, EC2 On-Demand pricing](https://aws.amazon.com/ec2/pricing/on-demand/); [AWS, EC2 purchasing options](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-purchasing-options.html))

## Why this matters to founders

### Average margin can reject a good deal

A company with high historical fixed cost may have a poor average margin but strong contribution from the next customer. The new decision should not be burdened with sunk cost arbitrarily.

### Average variable cost can accept a bad deal

The next customer may trigger a capacity reservation, new support shift, compliance audit, or custom integration. Averages hide threshold cost.

### Pricing decisions affect existing volume

A discount intended to win incremental units can lower revenue on all units. Marginal revenue must include cannibalization and renegotiation.

### Runway turns timing into economics

A capacity investment may be profitable over three years but impossible to finance now. Discounting, cash timing, and downside demand belong in the decision.

## The key framework: define the decision block

### 1. State the counterfactual

Compare “accept the next block” with “do not accept it,” holding unrelated plans constant. Avoid allocating company-wide cost that does not change.

### 2. Choose a meaningful output unit

Use orders, successful tasks, customer-months, workloads, locations, or a capacity tranche. Separate segments with different cost or price.

### 3. Build incremental revenue

Include:

- new recurring or usage revenue;
- discounts on existing volume;
- likely expansion or churn effects;
- refunds, service credits, and mix; and
- revenue timing and probability.

### 4. Build incremental cost

Include direct variable cost, incremental labor, commissions, support, losses, and step-fixed infrastructure. Add opportunity cost when capacity could serve a better use.

### 5. Compare through the relevant horizon

`incremental NPV = sum[(incremental cash inflow_t - incremental cash outflow_t) / (1 + r)^t]`

For a reversible short-run decision, contribution may suffice. For hiring, market entry, or capacity, use scenarios and present value.

### 6. Apply the rule with constraints

Proceed when expected incremental value is positive and the decision fits cash, quality, capacity, legal, and strategic limits. “MR ≥ MC” is a starting rule, not permission to ignore risk.

## Worked example

A SaaS infrastructure company currently serves 10,000 monthly workloads. It can sell the next 1,000 at `$12` per workload. Direct compute and support cost `$4` each, but capacity above 10,000 requires a new monthly pod costing `$9,000`.

For workloads 10,001–11,000:

`incremental revenue = 1,000 x $12 = $12,000`

`incremental cost = 1,000 x $4 + $9,000 = $13,000`

`MR per workload = $12`

`MC per workload = $13`

`incremental profit = -$1,000`

Accepting only that block is unattractive on a monthly basis even though normal unit-variable cost is `$4`.

The pod supports up to 5,000 additional workloads. If credible demand is 3,000 workloads immediately:

`incremental revenue = 3,000 x $12 = $36,000`

`incremental cost = 3,000 x $4 + $9,000 = $21,000`

`MC per workload = $7`

`incremental profit = $15,000`

The same capacity decision becomes attractive at greater utilization. Break-even incremental volume is:

`$9,000 / ($12 - $4) = 1,125 workloads`

Now consider a price cut from `$12` to `$10` for all 10,000 current workloads to attract 3,000 more. New revenue is `13,000 x $10 = $130,000`, equal to old revenue of `10,000 x $12 = $120,000` plus only `$10,000`. The incremental revenue per added workload is:

`($130,000 - $120,000) / 3,000 = $3.33`

That marginal revenue is below the `$7` marginal cost. Although the new price exceeds direct variable cost, applying it to the installed base destroys economics.

## Common mistakes and misinterpretations

- **Using average cost for the next decision.** Ask what actually changes.

- **Using only direct variable cost.** Step-fixed capacity and labor may be triggered.

- **Allocating sunk R&D to reject positive contribution.** Sunk cost is not incremental.

- **Ignoring discounts on existing volume.** Marginal revenue may be far below new price.

## When this breaks

Marginal analysis is difficult when output changes product quality, market price, network value, or future strategic options. An additional marketplace participant may benefit other users; an extra ad may reduce retention. Model those external effects.

Costs can be irreversible and demand uncertain. A data center, regulated-market entry, or specialized hire creates option and abandonment value that a one-period comparison misses.

Finally, the rule does not resolve legal, safety, fairness, or mission constraints. A positive expected contribution does not justify serving a prohibited use or accepting unmanaged risk.

## Related concepts

- [Unit Economics](/wiki/unit-economics): understand per-unit revenue and delivery cost.
- [Fixed vs. Variable Costs](/wiki/economics-for-founders/fixed-vs-variable-costs): map cost behavior and capacity steps.
- [Price Elasticity of Demand](/wiki/economics-for-founders/price-elasticity): estimate volume response when price changes.
- [Economies of Scale](/wiki/economics-for-founders/economies-of-scale): distinguish marginal improvement from average-cost decline.
- [GPU and Compute Economics](/wiki/ai-economics/gpu-compute-economics): model lumpy accelerator capacity.
- [Game Theory and Price Wars](/wiki/economics-for-founders/game-theory-price-wars): include competitor response in marginal revenue.

## Sources

- [AWS, EC2 On-Demand pricing](https://aws.amazon.com/ec2/pricing/on-demand/)
- [AWS, EC2 purchasing options](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-purchasing-options.html)
- [Amazon, 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm)
- [Snowflake, fiscal 2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/1640147/000164014726000008/snow-20260131.htm)
- [DOJ and FTC, 2023 Merger Guidelines](https://www.justice.gov/atr/2023-merger-guidelines)

---

# Recommended internal links

Link to Unit Economics, Fixed vs. Variable Costs, Price Elasticity of Demand, Economies of Scale, GPU and Compute Economics, and Game Theory and Price Wars.

# Short source list

AWS capacity and pricing documentation; Amazon and Snowflake current annual filings; DOJ/FTC merger guidance.
