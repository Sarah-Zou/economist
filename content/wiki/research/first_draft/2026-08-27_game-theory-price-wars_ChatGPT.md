# Editorial handoff

**Scheduled concept:** Game Theory & Price Wars  
**Calendar date:** 2026-08-27  
**Priority / phase:** 47 / P2  
**Proposed page title:** Game Theory and Price Wars: Compete Without Destroying Contribution  
**Recommended URL:** `/wiki/economics-for-founders/game-theory-price-wars`  
**Primary keyword:** price war game theory  
**Search intent:** Pricing and competitive strategy. The reader wants to understand why rivals cut price, calculate the volume required to recover margin, model competitor response, preserve strategic options, and stay inside antitrust boundaries.

**Suggested meta title:** Game Theory and Price Wars for Founders  
**Suggested meta description:** Model price-war payoffs, required volume lift, competitor response, runway risk, and lawful alternatives to broad discounting.

---

# Complete wiki draft

---
title: "Game Theory and Price Wars: Compete Without Destroying Contribution"
metaTitle: "Game Theory and Price Wars for Founders"
metaDescription: "Model price-war payoffs, required volume lift, competitor response, runway risk, and lawful alternatives to broad discounting."
oneLiner: "Price-war analysis compares contribution after likely competitor response, not conversion after an isolated discount."
prereqs: ["Competition-Based Pricing", "Unit Economics", "Competitive Advantage and Moats"]
tags: ["game theory", "price war", "competitive pricing", "contribution margin", "antitrust"]
readingTime: 12
lastUpdated: "2026-08-12"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/economics-for-founders/game-theory-price-wars"
---

## Snapshot

A **price war** is a sequence of competitive price cuts in which each firm's best short-run response can reduce profit for the market as a whole. Game theory helps founders analyze interdependent decisions: your payoff depends on your action and on how competitors respond.

The correct question is not “Will a lower price increase sales?” It is “After likely matching, mix shift, support load, and future customer expectations, does the move improve cumulative contribution and strategic position?”

Price competition is legitimate. Coordination with competitors is not. Every pricing decision should be independent, based on lawful information, and documented through customer value and company economics.

## Clear definition

In a one-shot pricing game, each competitor may benefit from cutting while the other holds price, yet both earn less if both cut. This resembles a prisoner's-dilemma payoff structure. Repeated interaction adds reputation and future response, but it does not authorize communication or coordination.

Use a payoff matrix to make assumptions explicit:

| Firm A / Firm B | Maintain price | Cut price |
|---|---:|---:|
| Maintain price | A: 100, B: 100 | A: 40, B: 130 |
| Cut price | A: 130, B: 40 | A: 55, B: 55 |

The numbers are contribution or strategic value, not revenue. If each firm expects the other to maintain, cutting looks attractive. If both act that way, both move from 100 to 55.

Legal boundaries matter. FTC guidance states that each company must establish prices and competitive terms independently; a naked agreement among competitors to raise, lower, maintain, or stabilize prices is almost always illegal. Public invitations to coordinate can also raise concerns. ([FTC, Price Fixing](https://www.ftc.gov/advice-guidance/competition-guidance/guide-antitrust-laws/dealings-competitors/price-fixing)) This page is an economic framework, not legal advice.

## Why this matters to founders

### Price is easy to copy

A feature may take months to reproduce; a discount can be matched immediately. The first-mover advantage from a broad price cut is often brief.

### Percentage margin loss requires disproportionate volume

When variable cost remains, a 25% price cut may require far more than 25% volume growth to recover contribution. Capacity and support constraints can make the new volume less profitable.

### Discounting changes future expectations

Customers wait, procurement anchors to the lower price, sales teams lose confidence, and partners demand equivalent terms. Reversing a public price is harder than ending a targeted experiment.

### Runway determines bargaining power

A larger rival may tolerate losses longer. A startup should not enter a symmetric endurance contest unless it has a structural cost advantage or the fight unlocks a defensible position.

## The key framework: payoff, response, contribution, and option value

### 1. Identify the game

Define players, segment, product, time horizon, information, capacity, and available moves. Alternatives to price include packaging, contract length, service level, financing, product scope, guarantees, and focus.

### 2. Build a response tree

For each move, estimate competitor responses: ignore, match, undercut, bundle, target your best accounts, or change product. Assign a probability range and calculate payoff after response, not before.

`expected payoff = sum(response probability x contribution under response)`

### 3. Calculate contribution preservation

`unit contribution = price - variable cost`

`required new volume = old volume x old unit contribution / new unit contribution`

`required volume lift = required new volume / old volume - 1`

Add incremental support, onboarding, payment, fraud, and capacity cost. Fixed cost does not become irrelevant; it determines runway and break-even.

### 4. Diagnose structural advantage

A price move is more defensible when it reflects lower cost-to-serve, a self-serve motion, a different package, lower acquisition cost, excess perishable capacity, or a monetization stream competitors lack. A cash subsidy is not a moat.

### 5. Preserve reversibility

Prefer a time-bounded offer, segment-specific plan, usage allowance, annual commitment, migration credit, or feature bundle when it tests a hypothesis without resetting the entire market price.

### 6. Establish lawful governance

Use public market information and internal analysis. Do not discuss future prices, discounts, bids, capacity, customers, or terms with competitors. Review data-sharing and pricing software with counsel where competitors' sensitive information could influence recommendations.

## Worked example

A startup sells 10,000 units monthly at `$100`. Variable cost is `$35`.

`monthly contribution = 10,000 x ($100 - $35) = $650,000`

It considers cutting price to `$75` and expects 35% more volume if the competitor does not respond:

`new volume = 13,500`

`new contribution = 13,500 x ($75 - $35) = $540,000`

Despite higher revenue volume, monthly contribution falls by `$110,000`.

The volume required to preserve contribution is:

`$650,000 / ($75 - $35) = 16,250 units`

`required lift = 16,250 / 10,000 - 1 = 62.5%`

The expected 35% lift is insufficient. If added volume also requires `$3` per unit of support and payment cost, new unit contribution is `$37`; required volume becomes 17,568, a 75.7% lift.

Now model competitor response. Suppose there is a 30% chance the rival does not match, producing `$540,000` contribution; a 60% chance it matches, limiting the lift to 10% and contribution to `11,000 x $40 = $440,000`; and a 10% chance it undercuts, producing only `$380,000`.

`expected contribution = 30% x $540,000 + 60% x $440,000 + 10% x $380,000 = $464,000`

The expected monthly loss versus the current state is `$186,000`. With `$1.2 million` of cash available for this strategy, the price war could consume the equivalent of that reserve in about 6.5 months before considering other burn.

A narrower offer may be better: keep the `$100` list price, offer `$80` for an annual prepaid commitment in a low-support segment, and test whether lower acquisition cost and upfront cash offset the discount.

## Common mistakes and misinterpretations

- **Calculating revenue instead of contribution.** More units can destroy value.

- **Assuming the competitor will not respond.** Price is observable and easy to copy.

- **Using average variable cost.** The marginal segment may need more support or capacity.

- **Discounting without a give-get.** The customer learns that list price is negotiable.

## When this breaks

The payoff matrix is only as good as the market definition and response probabilities. Competitors may have different costs, objectives, financing, capacity, or complementary revenue. Use ranges and update the tree when behavior changes.

Static contribution also misses lifetime effects. A discount may create learning, liquidity, referrals, or switching costs—or attract low-retention bargain seekers. Measure discount cohorts through retention and expansion.

Legal analysis cannot be reduced to an economic payoff. Antitrust rules vary by jurisdiction and facts. Obtain counsel before using competitor data, parity terms, resale restrictions, most-favored-nation clauses, below-cost exclusion strategies, or automated pricing influenced by nonpublic competitor information.

## Related concepts

- [Competition-Based Pricing](/wiki/pricing/foundations/competition-based-pricing): use competitor prices as context without surrendering strategy.
- [Unit Economics](/wiki/unit-economics): calculate contribution and payback.
- [Moats](/wiki/strategy/moats): distinguish structural advantage from subsidized share.
- [Positioning](/wiki/go-to-market/positioning): compete on a differentiated buying reason.
- [Switching Costs](/wiki/economics-for-founders/switching-costs): evaluate whether discounted adoption persists.
- [Winner-Take-All Dynamics](/wiki/economics-for-founders/winner-take-all-dynamics): determine whether rapid share creates a real feedback advantage.

## Sources

- [Federal Trade Commission, Price Fixing](https://www.ftc.gov/advice-guidance/competition-guidance/guide-antitrust-laws/dealings-competitors/price-fixing)
- [Federal Trade Commission, Predatory or Below-Cost Pricing](https://www.ftc.gov/advice-guidance/competition-guidance/guide-antitrust-laws/single-firm-conduct/predatory-or-below-cost-pricing)
- [U.S. Department of Justice, RealPage proposed settlement, November 2025](https://www.justice.gov/opa/pr/justice-department-requires-realpage-end-sharing-competitively-sensitive-information-and)
- [U.S. Department of Justice, RealPage Competitive Impact Statement](https://www.justice.gov/atr/media/1419471/dl)

---

# Recommended internal links

Link to Competition-Based Pricing, Unit Economics, Moats, Positioning, Switching Costs, and Winner-Take-All Dynamics.

# Short source list

FTC guidance on price fixing and below-cost pricing; DOJ's 2025 RealPage proposed settlement and Competitive Impact Statement.
