# Editorial handoff

**Scheduled concept:** Price Elasticity of Demand  
**Calendar date:** 2026-09-04  
**Priority / phase:** 55 / P2  
**Proposed page title:** Price Elasticity of Demand: Test How Volume Responds to Price  
**Recommended URL:** `/wiki/economics-for-founders/price-elasticity`  
**Primary keyword:** price elasticity of demand  
**Search intent:** Practical pricing analysis. The reader wants to calculate own-price and cross-price elasticity, interpret experiments, connect demand response to contribution margin, segment customers, and understand when historical estimates fail.

**Suggested meta title:** Price Elasticity of Demand for Founders  
**Suggested meta description:** Calculate price elasticity, required volume lift, revenue and contribution effects, and the limits of startup pricing experiments.

---

# Complete wiki draft

---
title: "Price Elasticity of Demand: Test How Volume Responds to Price"
metaTitle: "Price Elasticity of Demand for Founders"
metaDescription: "Calculate price elasticity, required volume lift, revenue and contribution effects, and the limits of startup pricing experiments."
oneLiner: "Price elasticity measures the percentage change in demand associated with a one-percent change in price."
prereqs: ["Value-Based Pricing", "Competition-Based Pricing", "Unit Economics"]
tags: ["price elasticity", "demand", "pricing", "contribution margin", "experimentation"]
readingTime: 12
lastUpdated: "2026-08-12"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/economics-for-founders/price-elasticity"
---

## Snapshot

**Price elasticity of demand** measures how much quantity demanded changes when price changes. For most products, own-price elasticity is negative: higher price is associated with lower demand.

Elasticity is not a permanent property of a product. It varies by customer segment, time horizon, use case, competitive alternatives, switching cost, contract, and how price is framed. A startup with sparse data should estimate a range and connect it to contribution, not present one precise company-wide coefficient.

A price that increases revenue can still reduce contribution. The decision model must include variable cost, support load, mix, retention, and competitor response.

## Clear definition

Point elasticity is:

`E = (% change in quantity demanded) / (% change in price)`

For two observed price-volume points, midpoint elasticity avoids choosing one point as the denominator:

`E_midpoint = [(Q2 - Q1) / ((Q1 + Q2) / 2)] / [(P2 - P1) / ((P1 + P2) / 2)]`

Interpret the absolute value:

- `|E| < 1`: demand is inelastic over the measured change;
- `|E| = 1`: unit elastic; and
- `|E| > 1`: elastic.

**Cross-price elasticity** measures demand for A after price changes in B:

`E_A,B = % change in demand for A / % change in price of B`

A positive estimate may indicate substitutes; a negative estimate may indicate complements. U.S. antitrust guidance uses reasonable interchangeability and cross-elasticity as evidence in product-market definition, underscoring that substitution must be observed in context. ([DOJ, Market Definition](https://www.justice.gov/atr/merger-guidelines/tools/market-definition))

Elasticity describes response, not the reason. The cause may be affordability, alternatives, budget rules, reference prices, product mix, or perceived quality.

## Why this matters to founders

### It prevents revenue-only pricing

Price, volume, and variable cost jointly determine contribution. A discount needs a larger volume lift than its percentage size when unit contribution shrinks.

### It improves market segmentation

Small businesses, enterprises, power users, geographies, and use cases may respond differently. One price can leave value uncaptured in one segment and destroy demand in another.

### It clarifies product and packaging decisions

Customers may be sensitive to total price but less sensitive to a well-aligned usage meter, an annual commitment, or a lower-scope tier. Packaging changes the product being measured, so do not call every response pure price elasticity.

### It strengthens fundraising claims

Observed willingness to pay, retention after changes, and contribution improvement are better pricing evidence than customer interviews alone.

## The key framework: estimate response, then optimize contribution

### 1. Define price and quantity precisely

Price may be list, realized, per seat, per task, monthly commitment, or total contract value. Quantity may be units, customers, seats, usage, or renewal. Use the economic choice the customer actually faces.

### 2. Choose the response window

Short-run elasticity may be low because contracts and switching delay response. Long-run elasticity may be higher after budgets, substitutes, and behavior adjust. For subscriptions, examine new conversion, existing renewal, contraction, and usage separately.

### 3. Establish causal evidence

Prefer randomized or phased tests where practical. Otherwise control for seasonality, channel, customer mix, product changes, competitor actions, and macro conditions. A price increase rolled out with a major feature is not a clean elasticity observation.

### 4. Use midpoint calculations for discrete tests

Report the two price-volume points, sample size, confidence range, and exclusions. Do not extrapolate far beyond the tested interval.

### 5. Calculate contribution impact

`contribution = quantity x (price - unit-variable cost)`

`required quantity at new price = old contribution / (new price - unit-variable cost)`

Include incremental support, payment, fulfillment, or infrastructure cost caused by the new volume.

### 6. Test the pricing architecture

Compare price change with alternatives: different scope, usage allowance, commitment, service level, metric, or value proof. A segmentation problem should not be forced into one coefficient.

## Worked example

A product sells 1,000 units at `$100`. After price falls to `$90`, demand rises to 1,180 units.

Using the midpoint method:

`% change in quantity = (1,180 - 1,000) / 1,090 = 16.51%`

`% change in price = ($90 - $100) / $95 = -10.53%`

`elasticity = 16.51% / -10.53% = -1.57`

Demand is elastic over this tested interval. Revenue rises from `$100,000` to:

`1,180 x $90 = $106,200`

Now include `$35` unit-variable cost.

`old contribution = 1,000 x ($100 - $35) = $65,000`

`new contribution = 1,180 x ($90 - $35) = $64,900`

Revenue rose 6.2%, but contribution fell by `$100`. The exact volume required to preserve contribution is:

`$65,000 / ($90 - $35) = 1,181.82 units`

The observed 1,180 units just misses it. If additional demand requires `$3` more support per unit, new contribution becomes `1,180 x $52 = $61,360`, a material decline.

Under restrictive assumptions—a single product, differentiable demand, constant marginal cost, and profit maximization—the inverse-elasticity condition is:

`(price - marginal cost) / price = -1 / elasticity`

At the `$90` price, the margin ratio is `($90 - $35) / $90 = 61.1%`, corresponding to an elasticity magnitude of about 1.64. The measured 1.57 is nearby, but the formula is not a pricing command: the experiment is noisy, support cost may rise, and startup objectives include learning and positioning.

## Common mistakes and misinterpretations

- **Using revenue change as quantity change.** Revenue already contains price.

- **Mixing list and realized price.** Discounts and credits alter the customer decision.

- **Using one elasticity for every segment.** Substitution and budget differ.

- **Ignoring the time horizon.** Contracted demand adjusts slowly.

## When this breaks

Elasticity is hard to estimate with small samples, infrequent enterprise contracts, negotiated pricing, simultaneous product changes, or rapidly changing competition. Use customer-level scenarios and discrete-choice evidence rather than false precision.

Capacity constraints can also distort quantity: observed demand may exceed delivered units. Measure attempted demand, waitlists, and lost deals. For two-sided markets, a price change on one side affects participation and value on the other; one-sided elasticity is incomplete.

Finally, pricing experiments can create fairness and trust issues. Use coherent eligibility, protect sensitive attributes, honor contracts, and avoid deceptive reference prices or hidden charges.

## Related concepts

- [Value-Based Pricing](/wiki/pricing/foundations/value-based-pricing): anchor price to customer value.
- [Competition-Based Pricing](/wiki/pricing/foundations/competition-based-pricing): interpret alternatives without copying them.
- [Unit Economics](/wiki/unit-economics): connect price and volume to contribution.
- [Marginal Cost and Marginal Revenue](/wiki/economics-for-founders/marginal-cost-marginal-revenue): choose output and price at the margin.
- [Game Theory and Price Wars](/wiki/economics-for-founders/game-theory-price-wars): include competitor response.
- [Behavioral Economics](/wiki/economics-for-founders/behavioral-economics): understand reference points and framing.

## Sources

- [U.S. Department of Justice, Market Definition](https://www.justice.gov/atr/merger-guidelines/tools/market-definition)
- [U.S. Department of Justice and FTC, 2023 Merger Guidelines](https://www.justice.gov/atr/2023-merger-guidelines)
- [Netflix, 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1065280/000106528026000034/nflx-20251231.htm)
- [Adobe, 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/796343/000079634326000003/adbe-20251128.htm)
- [Amazon, 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm)

---

# Recommended internal links

Link to Value-Based Pricing, Competition-Based Pricing, Unit Economics, Marginal Cost and Marginal Revenue, Game Theory and Price Wars, and Behavioral Economics.

# Short source list

DOJ market-definition and merger guidance; current Netflix, Adobe, and Amazon annual filings.
