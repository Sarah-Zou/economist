# Editorial handoff

**Scheduled concept:** Fixed vs. Variable Costs  
**Calendar date:** 2026-09-06  
**Priority / phase:** 57 / P2  
**Proposed page title:** Fixed vs. Variable Costs: Build a Cost Model That Matches Reality  
**Recommended URL:** `/wiki/economics-for-founders/fixed-vs-variable-costs`  
**Primary keyword:** fixed vs variable costs  
**Search intent:** Startup financial modeling. The reader wants to classify cost behavior, calculate contribution and break-even, recognize step-fixed and mixed costs, model operating leverage, and connect commitments to runway.

**Suggested meta title:** Fixed vs. Variable Costs for Founders  
**Suggested meta description:** Classify fixed, variable, step, and mixed costs; calculate contribution, break-even, operating leverage, and runway sensitivity.

---

# Complete wiki draft

---
title: "Fixed vs. Variable Costs: Build a Cost Model That Matches Reality"
metaTitle: "Fixed vs. Variable Costs for Founders"
metaDescription: "Classify fixed, variable, step, and mixed costs; calculate contribution, break-even, operating leverage, and runway sensitivity."
oneLiner: "Fixed and variable costs describe how spending changes with an activity driver over a defined range and time horizon."
prereqs: ["Unit Economics", "Marginal Cost and Marginal Revenue", "Economies of Scale"]
tags: ["fixed costs", "variable costs", "break-even", "operating leverage", "cost structure"]
readingTime: 12
lastUpdated: "2026-08-12"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/economics-for-founders/fixed-vs-variable-costs"
---

## Snapshot

**Fixed costs** remain approximately constant as an activity driver changes within a relevant range and period. **Variable costs** change with that driver. Most startup costs are neither perfectly fixed nor perfectly variable: they are committed, step-fixed, mixed, usage-tiered, or controllable with delay.

The classification must name the driver and horizon. A one-year office lease is fixed with respect to monthly orders but variable when the company chooses next year's footprint. Cloud compute may be variable per second while a committed-use contract is fixed for its term.

Use cost behavior to calculate contribution, break-even, capacity thresholds, and downside runway—not to assign permanent labels to ledger accounts.

## Clear definition

Within a relevant range:

`total cost = fixed cost + unit-variable cost x activity`

`unit contribution = price - unit-variable cost`

`break-even quantity = fixed cost / unit contribution`

**Step-fixed cost** stays constant until capacity crosses a threshold, then jumps. **Mixed cost** has a base charge plus a variable component. **Committed fixed cost** is difficult to change in the horizon; **discretionary fixed cost** can be adjusted, often with strategic consequences.

Accounting classifications and decision models differ. IAS 2 defines fixed production overhead as indirect production cost that remains relatively constant regardless of volume and variable overhead as cost that varies directly or nearly directly with volume. It allocates fixed overhead based on normal capacity rather than inflating unit inventory cost during low production. ([IFRS Foundation, IAS 2](https://www.ifrs.org/content/dam/ifrs/publications/pdf-standards/english/2021/issued/part-a/ias-2-inventories.pdf)) Startup managers still need a broader cash and decision view.

## Why this matters to founders

### It determines downside risk

A business with high fixed commitments retains cost when demand falls. Gross margin may look strong while cash break-even remains far away.

### It changes the value of scale

Fixed cost spread across more successful units lowers average cost—until the next capacity step. Variable-cost improvement requires process, pricing, or supplier change.

### It improves pricing and channel decisions

Contribution, not revenue, funds fixed cost. A discount can increase sales and still push break-even farther away.

### It clarifies business-model claims

Cloud, contractors, and partners can convert commitments into variable expense, but their rates may be higher. Flexibility has value that should be compared with the cost premium.

## The key framework: driver, range, horizon, and reversibility

### 1. Choose the activity driver

Examples include customers, orders, successful tasks, transactions, data volume, locations, support cases, or productive hours. A cost can vary with one driver and not another.

### 2. Choose the decision horizon

Classify cost for the next month, contract term, or planning year. Payroll is fixed next week, partly adjustable next quarter, and strategic over several years.

### 3. Map cost behavior

For each cost, record:

- base or committed amount;
- variable rate and unit;
- tier or capacity threshold;
- notice or cancellation period;
- minimum commitment;
- allocation rule; and
- cash versus accounting timing.

### 4. Calculate contribution and break-even

`contribution margin ratio = (revenue - variable cost) / revenue`

`revenue break-even = fixed cost / contribution margin ratio`

Use quality-adjusted or successful units when failure consumes variable cost.

### 5. Model operating leverage

At a point above break-even:

`degree of operating leverage = total contribution / operating profit`

This approximates how a percentage revenue change affects operating profit when price and cost behavior stay stable. It becomes unreliable near zero profit or across capacity steps.

### 6. Run a capacity and runway table

Show demand at downside, base, and upside; the fixed commitments triggered; monthly cash burn; and time to adjust. Include exit penalties.

AWS's On-Demand pricing explicitly describes converting large fixed hardware cost into smaller variable cost through per-second capacity without long-term commitment. Savings Plans can lower rates in exchange for commitments. ([AWS, EC2 On-Demand pricing](https://aws.amazon.com/ec2/pricing/on-demand/); [AWS, EC2 pricing options](https://aws.amazon.com/ec2/pricing/)) This is a trade between unit price and flexibility, not the elimination of economics.

## Worked example

A software-enabled service charges `$20` per successful unit. Unit-variable cost is `$4.50`. Monthly base fixed cost is `$95,000`. Above 10,000 units, a capacity pod costing `$25,000` per month is required.

At 8,000 units:

`revenue = 8,000 x $20 = $160,000`

`variable cost = 8,000 x $4.50 = $36,000`

`contribution = $124,000`

`operating profit = $124,000 - $95,000 = $29,000`

`average cost = ($95,000 + $36,000) / 8,000 = $16.38`

`degree of operating leverage = $124,000 / $29,000 = 4.28`

Within the first capacity range, break-even quantity is:

`$95,000 / ($20 - $4.50) = 6,129 units`

At 12,000 units, the capacity pod is triggered:

`revenue = $240,000`

`variable cost = $54,000`

`fixed and step-fixed cost = $120,000`

`operating profit = $66,000`

`average cost = ($120,000 + $54,000) / 12,000 = $14.50`

Average cost improves despite the step. But at 10,001 units, the new pod is almost idle and the incremental unit is extremely expensive. The founder should plan the threshold rather than extrapolate the smooth 8,000-unit margin.

Now compare an outsourced option that adds no pod but raises unit-variable cost by `$2.75` above 10,000. For 2,000 overflow units, outsourcing costs `$5,500`, far below the `$25,000` pod. The pod becomes cheaper when overflow exceeds:

`$25,000 / $2.75 = 9,091 units`

If its capacity and service level permit, outsourcing preserves flexibility until demand is proven.

## Common mistakes and misinterpretations

- **Calling a ledger account permanently fixed.** Classification depends on driver and horizon.

- **Treating payroll as variable because headcount can change.** Adjustment has delay and cost.

- **Treating cloud as entirely variable.** Minimums, idle capacity, storage, and commitments matter.

- **Ignoring step-fixed costs.** Capacity creates discontinuities.

## When this breaks

The linear model breaks across capacity thresholds, tiered supplier pricing, learning curves, congestion, and heterogeneous customers. Use a piecewise model rather than one average rate.

Cost also interacts with quality and risk. Reducing support or redundancy can make spending fall while churn or outages rise. Model the customer and risk consequences.

Finally, contracts can change classification without changing underlying consumption. A three-year cloud commitment makes cash and obligation fixed even if workloads remain variable. Show resource use, invoice structure, and controllability separately.

## Related concepts

- [Unit Economics](/wiki/unit-economics): connect cost behavior to per-customer profitability.
- [Marginal Cost and Marginal Revenue](/wiki/economics-for-founders/marginal-cost-marginal-revenue): decide whether the next output block creates value.
- [Economies of Scale](/wiki/economics-for-founders/economies-of-scale): measure average-cost decline with volume.
- [GPU and Compute Economics](/wiki/ai-economics/gpu-compute-economics): analyze reservations, utilization, and capacity steps.
- [Usage-Based Pricing](/wiki/pricing/models-and-metering/usage-based-pricing): align variable revenue and consumption.
- [Build vs. Buy vs. Partner](/wiki/strategy/build-buy-partner): compare commitment, flexibility, and control.

## Sources

- [IFRS Foundation, IAS 2 Inventories](https://www.ifrs.org/content/dam/ifrs/publications/pdf-standards/english/2021/issued/part-a/ias-2-inventories.pdf)
- [AWS, EC2 On-Demand pricing](https://aws.amazon.com/ec2/pricing/on-demand/)
- [AWS, EC2 pricing options](https://aws.amazon.com/ec2/pricing/)
- [Amazon, 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm)
- [Snowflake, fiscal 2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/1640147/000164014726000008/snow-20260131.htm)

---

# Recommended internal links

Link to Unit Economics, Marginal Cost and Marginal Revenue, Economies of Scale, GPU and Compute Economics, Usage-Based Pricing, and Build vs. Buy vs. Partner.

# Short source list

IFRS cost-behavior guidance; AWS pricing documentation; Amazon and Snowflake current annual filings.
