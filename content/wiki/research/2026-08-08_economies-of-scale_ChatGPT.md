# Editorial handoff

**Scheduled concept:** Economies of Scale  
**Calendar date:** 2026-08-08  
**Priority / phase:** 28 / P2  
**Proposed page title:** Economies of Scale: How Founders Measure Cost Advantage Without Fooling Themselves  
**Recommended URL:** `/wiki/economics-for-founders/economies-of-scale`  
**Primary keyword:** economies of scale  
**Search intent:** Practical informational and commercial investigation. The reader wants to know whether growth actually lowers unit cost, how to calculate average cost, incremental cost, cost elasticity, and minimum efficient scale, how to model capacity steps and supplier commitments, how scale affects pricing and fundraising, and when apparent cost leverage is really utilization, learning, bargaining power, accounting classification, or market power.  
**Secondary keywords:** economies of scale startup, economies of scale formula, scale economies SaaS, minimum efficient scale, average cost curve, cost elasticity, unit cost at scale, startup cost advantage, economies versus diseconomies of scale, scale moat, operating leverage

**Suggested meta title:** Economies of Scale: A Founder’s Guide

**Suggested meta description:** Learn how founders measure economies of scale, model fixed and step costs, price growth, test scale-moat claims, and spot diseconomies early.

---

# Complete wiki draft

---
title: "Economies of Scale: How Founders Measure Cost Advantage Without Fooling Themselves"
metaTitle: "Economies of Scale: A Founder’s Guide"
metaDescription: "Learn how founders measure economies of scale, model fixed and step costs, price growth, test scale-moat claims, and spot diseconomies early."
oneLiner: "Economies of scale exist when producing more of the same quality-adjusted output lowers long-run average cost."
prereqs: ["Unit Economics", "Product-Market Fit", "TAM, SAM, SOM", "Competitive Advantage and Moats"]
tags: ["economies of scale", "average cost", "marginal cost", "cost elasticity", "minimum efficient scale", "pricing", "unit economics", "fundraising", "capacity", "strategy"]
readingTime: 21
lastUpdated: "2026-08-12"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/economics-for-founders/economies-of-scale"
---

<!--
Internal-link routes verified against current canonical pages:
- /wiki/economics-for-founders/fixed-vs-variable-costs (Fixed vs. Variable Costs)
- /wiki/economics-for-founders/marginal-cost-marginal-revenue (Marginal Cost and Marginal Revenue)
- /wiki/unit-economics/gross-margin (Gross Margin)
- /wiki/unit-economics/contribution-margin (Contribution Margin)
- /wiki/strategy/platform-strategy (Platform Strategy and Ecosystems)
-->

## Snapshot (TL;DR)

**Definition:** Economies of scale exist over an output range when a company can increase production while long-run average cost per quality-adjusted unit falls. Scale is a property of a cost curve, not a synonym for revenue growth, size, market share, or improving margins.

**Core test:** Hold the product, service level, customer mix, geography, and accounting boundary reasonably constant. Then ask whether total cost rises less than proportionally with output.

**Core measures:**

`average cost = total relevant cost / quality-adjusted output`

`cost elasticity = % change in total cost / % change in output = marginal cost / average cost`

`scale-economy index = 1 / cost elasticity = average cost / marginal cost`

If cost elasticity is below 1, or the scale-economy index is above 1, cost grows less than output and the company has local economies of scale. The result applies only to the measured range.

**Founder rule:** Do not put “economies of scale” in a pitch deck without a unit-cost curve, a capacity ladder, and evidence that quality did not deteriorate. A falling cloud bill per transaction can be real. So can a hidden support backlog, an expiring vendor credit, or a fixed team working beyond safe capacity.

## Clear definition

**Economies of scale** are reductions in average cost caused by increasing the scale of production. The output must be economically comparable. Forty million API requests at 99.99% availability are not the same output as forty million requests with more errors, slower latency, weaker fraud controls, or less support.

For a single product with total cost `C(Q)` at output `Q`:

`AC(Q) = C(Q) / Q`

Economies of scale exist wherever average cost declines as `Q` rises:

`dAC(Q) / dQ < 0`

The most useful intuition is that marginal cost is below average cost. The next unit pulls the average down:

`MC(Q) < AC(Q)`

This is a local statement. A company can have economies of scale from 10,000 to 100,000 units, constant average cost from 100,000 to 300,000, and diseconomies beyond that because congestion, coordination, quality failures, or another capacity build increases cost.

Panzar and Willig’s production-cost work formalized scale measurement and showed why multi-product firms require more care than a one-product average-cost calculation. The relevant question becomes what happens when the output mix expands along a defined “ray,” not simply whether total company cost divided by total units fell. ([Panzar and Willig, “Economies of Scale in Multi-Output Production,” 1977](https://academic.oup.com/qje/article-abstract/91/3/481/1904894))

A recent OECD review states the basic mechanism plainly: fixed costs create more potential scale gain when they can be spread over more users, but high marginal costs, low demand density, service complexity, and congestion can limit or reverse that gain. ([OECD, *Federalism of Scale*, 2026](https://www.oecd.org/content/dam/oecd/en/publications/reports/2026/06/federalism-of-scale_913a2d93/dfbf2d06-en.pdf)) The setting is public services, but the measurement warning applies directly to startups: the existence of a fixed-cost base is not proof that output can grow cheaply.

### Economies of scale versus adjacent ideas

| Concept | What changes as the company grows? | Diagnostic question |
| --- | --- | --- |
| Economies of scale | Average cost of the same quality-adjusted output falls | Does total cost rise less than proportionally with output? |
| Operating leverage | Profit changes faster than revenue because some costs are fixed | Is margin changing even if the production technology is unchanged? |
| Capacity utilization | Existing assets or teams are used more fully | Will the unit-cost gain survive the next capacity step? |
| Learning curve | Cumulative experience makes the process more efficient | Would cost fall with repeated experience even at the same current output rate? |
| Economies of scope | Jointly producing different products costs less than producing them separately | Which assets or capabilities are shared across products? |
| Network effects | A user receives more value because relevant participation increases | Does customer value, rather than provider cost, rise with participation? |
| Purchasing power | A larger buyer negotiates lower input prices | Is the saving operational efficiency or a transfer from the supplier? |
| Market power | The company can charge more or constrain rivals | Did price rise, or did production cost actually fall? |
| Growth | Revenue, customers, usage, or output increases | What happened to cost per comparable unit? |

These mechanisms can coexist. A marketplace may gain buyer-side and seller-side [network effects](/wiki/economics-for-founders/network-effects), spread trust-and-safety systems over more transactions, obtain payment-volume discounts, and exercise market power. Label and measure each mechanism separately.

## Why economies of scale matter to founders

### They determine whether growth creates or consumes economic value

If the next cohort can be served at a lower cost per unit without degrading outcomes, growth can expand contribution margin and fund future acquisition. If every new account requires proportional implementation, support, compliance, and infrastructure, revenue growth may create little operating leverage. If complexity makes the next cohort more expensive, growth can destroy cash faster than the headline revenue number reveals.

This is why unit cost belongs beside [unit economics](/wiki/unit-economics), retention, and growth in an operating review. A founder needs to know whether cost improvement came from:

- spreading a durable fixed asset;
- automation or process redesign;
- higher utilization before a step-up;
- lower input prices negotiated from a supplier;
- easier customers entering the mix;
- deferred hiring, maintenance, or control work; or
- a temporary subsidy, credit, or favorable contract.

Only the first four may represent repeatable scale mechanisms, and even those have different durability and cash requirements.

### They shape pricing choices

Lower unit cost creates an option; it does not dictate one price. A founder can:

- keep price stable and expand contribution margin;
- reduce price to widen the reachable market;
- fund higher service quality or faster product development;
- subsidize adoption to reach a more efficient operating range; or
- segment prices so customers with different willingness to pay do not all receive the same discount.

Cost is therefore an input to pricing, not the pricing objective. [Value-based pricing](/wiki/pricing/foundations/value-based-pricing) still asks what the offer is worth to the customer. Scale tells the company what prices are economically feasible and how much room exists for competitive moves.

### They determine how much capital the business needs

Some scale economies are cheap to reach: a software control plane may support another thousand customers with little new cost. Others require a factory, regulatory approval, a distribution node, a fleet, inventory, or a large cloud commitment before demand is proven.

The financing question is not “Are there economies of scale?” It is:

`cash required to reach the next efficient range < risk-adjusted value created there`

This connects the cost curve to [startup funding](/fundraising), runway, dilution, and financing structure. A capital-intensive scale thesis can be attractive, but it is not self-funding merely because mature unit cost is low.

### They can become a competitive advantage—but not automatically

A cost advantage is strategically meaningful when it is material, durable, and difficult for a rival to reproduce before the rival runs out of time or capital. Scale can help create that gap by funding specialized assets, better purchasing terms, automation, geographic density, or a larger base over which to spread compliance and product-development costs.

The U.S. Department of Justice’s current Merger Guidelines explicitly recognize that depriving rivals of access to customers and scale economies can entrench a dominant position. That is a competition warning, not a fundraising endorsement: a scale advantage can attract regulatory scrutiny if it depends on excluding rivals rather than producing more efficiently. ([DOJ, 2023 Merger Guidelines, Guideline 6](https://www.justice.gov/atr/merger-guidelines/applying-merger-guidelines/guideline-6))

Treat scale as one candidate mechanism inside a broader [moat](/wiki/strategy/moats) analysis. Ask what asset or process produces the cost gap, what volume is required, whether competitors can rent the same capability from a cloud or contract manufacturer, and whether customers receive any of the savings.

## The key framework: build the cost curve before making the claim

### 1. Define one quality-adjusted output unit

Choose the unit that causes cost and represents delivered output, not the easiest number in the dashboard.

- SaaS: active workspaces at a defined support tier, or successful workflow executions.
- API: successful requests at a specified latency, accuracy, and availability.
- Marketplace: completed, non-refunded transactions—not registered users.
- Hardware: accepted units that pass the same quality threshold.
- Delivery: stops or orders within a defined density and service window.
- Managed service: resolved cases at a defined severity and response standard.

For a multi-product business, measure each product or use a stable mix. Adding low-cost usage can reduce blended average cost even when no product became more efficient.

### 2. Choose the cost boundary

Write down what the numerator includes. Useful views include:

- **Delivery cost:** infrastructure, support, third-party service fees, fulfillment, direct labor, warranty, and other costs caused by serving the unit.
- **Fully loaded operating cost:** delivery cost plus platform, security, compliance, facilities, and shared operations required to sustain the system.
- **Cash cost:** cash paid in the measurement period, adjusted for prepayments and commitments when the decision requires it.
- **Economic cost:** cash cost plus the opportunity cost of scarce founder time, owned assets, or subsidized resources.

Do not switch boundaries between periods. A cost moved from cost of revenue to R&D can improve reported gross margin without changing the underlying production economics.

### 3. Classify the cost stack

A useful capacity-aware model is:

`C(Q) = F + vQ + Σ step costs + customer-specific cost + expected failure cost`

Where:

- `F` is fixed cost within the modeled horizon and range;
- `vQ` is cost that varies approximately with output;
- a step cost appears when output crosses a capacity threshold;
- customer-specific cost captures mix, implementation, support, and geography; and
- expected failure cost equals the probability of a quality or reliability loss times its economic impact.

“Fixed” is not permanent. A platform team may be fixed for the next 12 months and variable over three years. A data center is fixed within its installed capacity and lumpy when another region is needed. State the time horizon.

### 4. Draw the capacity ladder

For each scarce resource, record:

| Resource | Safe capacity | Current utilization | Lead time | Next-step cost | Reversibility |
| --- | ---: | ---: | ---: | ---: | --- |
| Compute reservation | Requests or tokens | Percent | Weeks or months | Commitment or reserved capacity | Often partly irreversible |
| Support team | Accounts or cases | Percent | Hiring and ramp time | Fully loaded team cost | Moderately reversible |
| Warehouse or production line | Units | Percent | Months or years | Lease, equipment, setup | Low reversibility |
| Compliance and security | Products, regions, customers | Control-specific | Months | Audit, tooling, staff | Usually recurring |
| Sales and onboarding | Qualified accounts | Percent | Hiring and ramp time | Headcount and enablement | Moderately reversible |

The ladder prevents a smooth spreadsheet curve from hiding lumpy cash outlays.

### 5. Measure average cost, incremental cost, and elasticity

Average cost at output `Q` is:

`AC(Q) = C(Q) / Q`

For two observed output levels, approximate the incremental cost of added output:

`incremental unit cost = (C₂ - C₁) / (Q₂ - Q₁)`

Estimate cost elasticity between two points with log changes:

`εC,Q ≈ ln(C₂ / C₁) / ln(Q₂ / Q₁)`

Interpretation:

- `εC,Q < 1`: total cost grew less than output; economies of scale over the interval.
- `εC,Q = 1`: cost and output grew proportionally.
- `εC,Q > 1`: cost grew faster than output; diseconomies over the interval.

The reciprocal is a scale-economy index:

`S = 1 / εC,Q`

`S > 1` indicates economies of scale. At a smooth point, cost elasticity also equals `MC / AC`, so `S = AC / MC`.

Use both the interval estimate and the capacity ladder. A single derivative or trend line is unreliable around capacity steps.

### 6. Locate minimum efficient scale

**Minimum efficient scale (MES)** is the smallest output level at which long-run average cost is at or near its minimum. “Near” should be explicit. For a startup, a useful operating definition is:

`MESₓ = smallest Q where AC(Q) is within x% of the modeled minimum AC`

Using “within 5%” is often more decision-useful than pretending the exact bottom of a noisy curve is known.

MES is not the same as break-even volume. In the simplified model `C(Q)=F+vQ` and price `p`, cash break-even is:

`QBE = F / (p - v)`

Break-even depends on price; MES is a cost-curve concept. A company can break even below MES at a high price or lose money above MES at a low price.

### 7. Test causality and quality

Before attributing a decline in unit cost to scale, control or segment for:

- customer size and service tier;
- product and geography;
- output quality, latency, uptime, returns, and defect rates;
- vendor credits and contract changes;
- utilization and backlog;
- automation or product changes;
- experience and cumulative production;
- accounting reclassifications; and
- inflation and input-price changes.

A credible analysis combines the ledger with operating measures. The cost curve should reconcile to invoices, payroll, and the general ledger while the denominator reconciles to actual delivered units.

## Simple worked example: a usage-priced API

Assume a startup sells verified API requests at **$0.18 per request**. It measures output in millions of successful requests per year, holding accuracy, latency, and a 99.99% availability target constant.

Its fully loaded service-cost model is:

- fixed platform, security, and observability cost: **$900,000 per year**;
- variable infrastructure and third-party cost: **$18,000 per million requests**; and
- capacity pod: **$240,000 per year for each 20 million requests of safe capacity**.

So:

`C(Q) = $900,000 + $18,000Q + $240,000 × ceiling(Q / 20)`

Here, `Q` is measured in millions of requests.

### Compare 10 million and 40 million requests

At **10 million** requests:

`C(10) = $900,000 + ($18,000 × 10) + ($240,000 × 1)`

`C(10) = $1,320,000`

`AC(10) = $1,320,000 / 10,000,000 = $0.132 per request`

Revenue is `10,000,000 × $0.18 = $1,800,000`. Fully loaded service contribution is **$480,000**, or **26.7%**.

At **40 million** requests:

`C(40) = $900,000 + ($18,000 × 40) + ($240,000 × 2)`

`C(40) = $2,100,000`

`AC(40) = $2,100,000 / 40,000,000 = $0.0525 per request`

Revenue is `40,000,000 × $0.18 = $7,200,000`. Fully loaded service contribution is **$5,100,000**, or **70.8%**.

Output grew **4×**, while total cost grew only **1.591×**. The interval cost elasticity is:

`εC,Q = ln($2.10m / $1.32m) / ln(40m / 10m) ≈ 0.335`

The interval scale-economy index is:

`S = 1 / 0.335 ≈ 2.99`

That is strong evidence of economies of scale over this range—but it is not a promise about the next unit.

### The 41st million reveals the capacity step

At **41 million** requests, the company needs a third capacity pod:

`C(41) = $900,000 + ($18,000 × 41) + ($240,000 × 3)`

`C(41) = $2,358,000`

Average cost temporarily rises to:

`$2,358,000 / 41,000,000 = $0.0575 per request`

The next one million requests adds **$180,000** of revenue but **$258,000** of cost: $18,000 variable cost plus the $240,000 step. The increment loses **$78,000** if evaluated alone.

Once the third pod is required, the company needs about:

`$240,000 / ($180,000 - $18,000) ≈ 1.48 million additional requests`

beyond 40 million to cover that pod’s step cost at the current price. The founder can now make a real decision: line up at least 1.48 million requests, negotiate smaller capacity increments, charge an overage, accept a short-term margin dip, or defer expansion without violating the service-level promise.

### What belongs in the pitch deck

A defensible slide would show:

- the quality-adjusted unit and cost boundary;
- actual and modeled cost points at 10 million, 20 million, 40 million, and the next capacity step;
- the cost drivers behind the curve;
- current utilization and lead time for the next pod;
- contribution margin before and after the step;
- cash required to fund the step; and
- evidence that customers will buy enough volume to use the capacity.

“Our marginal cost is near zero” would be wrong. The variable cost is not zero, and the relevant next increment can be expensive when it triggers capacity.

## Common mistakes and misinterpretations

### 1. “Revenue grew, so we have economies of scale”

Revenue can grow because price rose, customer mix shifted, or the company sold more. None proves cost per comparable unit fell. Use output and cost, not revenue alone.

### 2. “Gross margin improved, so unit production became more efficient”

Gross margin can improve through price, discount changes, credits, accounting classification, or customer mix. Reconcile the change into price, volume, mix, input price, utilization, productivity, and classification.

### 3. Using the wrong denominator

Users, seats, transactions, orders, requests, and dollars are not interchangeable. Choose the unit that causes cost and represents a successful outcome.

### 4. Ignoring quality degradation

If response times, accuracy, fulfillment time, safety, or support quality worsens, the company is not producing the same output more cheaply. It is producing a different, lower-quality output.

## When this breaks: limitations and edge cases

### Demand is below the scale threshold

Low mature unit cost is irrelevant if the reachable market cannot fill the plant, fleet, network, or committed capacity. Reconcile the cost curve with a bottom-up [TAM, SAM, SOM](/wiki/go-to-market/tam-sam-som) model and adoption timing.

### The market requires local duplication

Healthcare, finance, logistics, and enterprise infrastructure may require local compliance, data residency, support, or physical presence. Each region can restart the fixed-cost curve.

### Customer heterogeneity grows with volume

Early adopters may be technically capable and cheap to support. Mainstream customers may demand onboarding, integrations, procurement, guarantees, and service. Average cost can rise even while the core technology scales.

### The product changes too quickly to measure a stable curve

When features, models, architecture, or service levels change every month, historical units are not comparable. Use component-level cost curves and scenario ranges rather than a false company-wide precision.

### Reliability requires redundancy

Efficient utilization is not 100% utilization when demand is volatile or failure is costly. Spare capacity, multiple regions, inventory buffers, and on-call staffing are part of the quality-adjusted cost of reliable output.

### Input markets reprice

Labor, energy, GPUs, cloud, freight, and capital can become more expensive. A falling technical input requirement may be offset by a rising input price. Model quantity efficiency and input price separately.

### Supplier commitments outrun demand

Committed spend can lower unit rates while increasing total cash cost if usage misses the floor. Report both “unit cost at utilized volume” and “effective unit cost including unused commitment.”

### Organization complexity creates diseconomies

More layers, handoffs, approval cycles, products, geographies, and legacy systems can slow decisions and increase rework. The problem is not merely overhead; it can degrade the output itself.

### Regulation or competition limits value capture

Scale economies can raise entry barriers and attract scrutiny. Interoperability, access, portability, procurement, or pricing rules may reduce the ability to exclude rivals or retain all savings. Build the business case on productive value, not on the assumption that scale guarantees dominance.

### Capital markets close before the curve turns

A company can have excellent theoretical economics at maturity and still fail because it cannot finance the fixed assets, working capital, or losses required to reach efficient scale. Model the cash trough, not only the endpoint.

## A founder checklist

Before claiming economies of scale, confirm that you can answer:

1. What exact, quality-adjusted output unit are we measuring?
2. What cost boundary and time horizon are we using?
3. Which costs are fixed, variable, step, customer-specific, and risk-related?
4. What are current safe capacity and the next three capacity steps?
5. Did total cost grow less than output in actual data?
6. What are average cost, incremental cost, and cost elasticity by segment?
7. Did quality, customer mix, geography, input prices, or accounting change?
8. What is the smallest volume within 5% of minimum modeled average cost?
9. How much cash and time are required to reach it?
10. Will customers buy that volume at a price that creates contribution?
11. Can a rival rent or copy the same scale mechanism?
12. Who receives the savings: customers, suppliers, employees, or shareholders?

If several answers are missing, present scale as a hypothesis with milestones, not as an established moat.

## Related concepts and internal-link suggestions

- [Unit Economics](/wiki/unit-economics): use the cost curve to explain how contribution changes with output.
- [Competitive Advantage and Moats](/wiki/strategy/moats): test whether a measured cost advantage is material, durable, and difficult to reproduce.
- [Network Effects](/wiki/economics-for-founders/network-effects): distinguish lower provider cost from higher participant value.
- [Switching Costs and Lock-In](/wiki/economics-for-founders/switching-costs): separate scale-based entry barriers from customer migration costs.
- [Product-Market Fit](/wiki/go-to-market/product-market-fit): demand quality and repeatability determine whether capacity can be filled.
- [TAM, SAM, SOM](/wiki/go-to-market/tam-sam-som): compare reachable demand with minimum efficient scale.
- [API-as-a-Product](/wiki/business-models/api-as-a-product): connect request-level economics, reliability, and usage pricing.
- [Managed Services](/wiki/business-models/managed-services): examine where labor intensity or productization limits scale.
- [Hardware-as-a-Service](/wiki/business-models/hardware-as-a-service): model assets, utilization, maintenance, and replacement cycles.
- [Marketplace Model](/wiki/business-models/marketplace-model): separate density economies and trust-and-safety leverage from network effects.
- [Usage-Based Pricing](/wiki/pricing/models-and-metering/usage-based-pricing): align pricing with scalable output and expensive usage dimensions.
- [Pricing Metric vs. Value Metric](/wiki/pricing/models-and-metering/pricing-metric-value-metric): avoid charging on a metric that diverges from cost or value.
- [Cost-Plus Pricing](/wiki/pricing/foundations/cost-plus-pricing): understand why falling cost informs the price floor but not willingness to pay.
- [Value-Based Pricing](/wiki/pricing/foundations/value-based-pricing): decide how much scale savings to retain or pass through.
- [Economic Value Estimation](/wiki/pricing/value-and-customers/economic-value-estimation): keep price decisions anchored in customer outcomes.

## Sources

1. John C. Panzar and Robert D. Willig, [“Economies of Scale in Multi-Output Production,” *Quarterly Journal of Economics* 91(3), 1977](https://academic.oup.com/qje/article-abstract/91/3/481/1904894).
2. OECD, [*Federalism of Scale*, 2026](https://www.oecd.org/content/dam/oecd/en/publications/reports/2026/06/federalism-of-scale_913a2d93/dfbf2d06-en.pdf).
3. Kathryn McDonald, Noémie Pinardon-Touati, and Conor Walsh, [“Growth, Firm Scale, and the Energy Intensity of Production,” NBER Working Paper 35405, 2026](https://www.nber.org/papers/w35405).
4. Rebecca Henderson and Iain Cockburn, [“Scale, Scope and Spillovers: The Determinants of Research Productivity in the Pharmaceutical Industry,” NBER Working Paper 4466](https://www.nber.org/papers/w4466).
5. U.S. Department of Justice and Federal Trade Commission, [2023 Merger Guidelines, Guideline 6](https://www.justice.gov/atr/merger-guidelines/applying-merger-guidelines/guideline-6).
6. Competition and Markets Authority, [Cloud services market investigation: final decision and appendices, 2025](https://www.gov.uk/cma-cases/cloud-services-market-investigation).
7. Snowflake Inc., [Annual Report on Form 10-K for the fiscal year ended January 31, 2026](https://www.sec.gov/Archives/edgar/data/1640147/000164014726000008/snow-20260131.htm).
8. Amazon.com, Inc., [Annual Report on Form 10-K for the year ended December 31, 2025](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm).

---

# Recommended internal links

## Highest-priority links from this page

1. `/wiki/unit-economics` — anchor: **unit economics**
2. `/wiki/strategy/moats` — anchor: **competitive advantage and moats**
3. `/wiki/economics-for-founders/network-effects` — anchor: **network effects**
4. `/wiki/economics-for-founders/switching-costs` — anchor: **switching costs and lock-in**
5. `/wiki/go-to-market/product-market-fit` — anchor: **product-market fit**
6. `/wiki/go-to-market/tam-sam-som` — anchor: **TAM, SAM, SOM**
7. `/wiki/business-models/api-as-a-product` — anchor: **API-as-a-Product**
8. `/wiki/business-models/managed-services` — anchor: **managed services**
9. `/wiki/business-models/hardware-as-a-service` — anchor: **Hardware-as-a-Service**
10. `/wiki/business-models/marketplace-model` — anchor: **marketplace model**
11. `/wiki/pricing/models-and-metering/usage-based-pricing` — anchor: **usage-based pricing**
12. `/wiki/pricing/models-and-metering/pricing-metric-value-metric` — anchor: **pricing metric versus value metric**
13. `/wiki/pricing/foundations/cost-plus-pricing` — anchor: **cost-plus pricing**
14. `/wiki/pricing/foundations/value-based-pricing` — anchor: **value-based pricing**
15. `/wiki/pricing/value-and-customers/economic-value-estimation` — anchor: **economic value estimation**

## Suggested links into this page

- From **Unit Economics**, add a link where the page explains fixed-cost absorption or unit-cost improvement.
- From **Competitive Advantage and Moats**, link the phrase “scale-based cost advantage.”
- From **Network Effects**, link the comparison row that distinguishes participant value from provider cost.
- From **Switching Costs and Lock-In**, link its adjacent-concepts comparison for economies of scale.
- From **API-as-a-Product**, link the discussion of marginal request cost and infrastructure commitments.
- From **Hardware-as-a-Service**, link the section on utilization and capacity steps.
- From **Managed Services**, link the discussion of labor intensity and productization.
- From **Marketplace Model**, link the discussion of density economies versus network effects.

# Short source list used

- Panzar and Willig’s original multi-output scale-economies paper.
- OECD’s 2026 synthesis of fixed costs, scalability, density, and diseconomies.
- McDonald, Pinardon-Touati, and Walsh’s July 2026 causal firm-scale research.
- Henderson and Cockburn’s firm-level evidence separating scale, scope, and spillovers.
- Current DOJ/FTC merger guidance on scale economies as an entry barrier.
- The UK CMA’s 2025 cloud-services final investigation.
- Snowflake’s fiscal 2026 Form 10-K on gross margin, immature product scale, cloud cost, and commitments.
- Amazon’s 2025 Form 10-K on volume, supplier terms, operating efficiency, capacity, and complexity.
