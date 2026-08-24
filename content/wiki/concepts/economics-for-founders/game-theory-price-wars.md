---
title: "Game Theory and Price Wars: Compete Without Destroying Contribution"
metaTitle: "Game Theory & Price Wars: A Founder's Guide"
metaDescription: "Model price-war payoffs the way an economist would: required volume lift, competitor response probabilities, runway risk, and the antitrust line between competing hard and coordinating."
oneLiner: "A price war is analysed by contribution after the likely competitor response — not by conversion after an isolated discount."
prereqs: ["Competition-Based Pricing", "Contribution Margin", "Competitive Advantage and Moats"]
tags: ["game theory", "price war", "competitive pricing", "contribution margin", "antitrust", "predatory pricing", "algorithmic pricing"]
readingTime: 13
lastUpdated: "2026-08-17"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/economics-for-founders/game-theory-price-wars"
status: "published"
publishedAt: "2026-08-17"
---

<!--
NOTE: categories/economics-for-founders.md currently registers only one page
(<span id="two-sided-markets">). Eleven concept pages in this cluster — including this
one — are unregistered and therefore invisible in wiki navigation. This needs a single
bulk registration pass rather than a one-off entry; flagged for review.
-->

## Snapshot (TL;DR)

**What it is:** A **price war** is a sequence of competitive price cuts in which each firm's best short-run response lowers profit for the market as a whole. Game theory is the tool for it because the payoff of your price depends on a decision someone else has not made yet.

**The wrong question:** "Will a lower price increase sales?" Almost always yes.

**The right question:** After likely matching, mix shift, support load, and the price customers now expect next year, does cumulative contribution and competitive position improve?

**Core decision rule:**

`required new volume = old volume x old unit contribution / new unit contribution`

Because variable cost does not fall with price, a cut of *x*% almost always demands a volume lift well above *x*%. Compute that lift before modelling anything else; it frequently ends the discussion.

**The legal line:** Competing hard on price is lawful and encouraged. *Agreeing* with a competitor on price is a per se violation. The distinction is not how aggressive the price is — it is whether the decision was made independently.

## What does game theory actually add?

It forces the assumption you would otherwise leave implicit: what the other firm does. A payoff matrix is the simplest device for making that explicit.

| Firm A / Firm B | B maintains price | B cuts price |
|---|---:|---:|
| **A maintains price** | A: 100, B: 100 | A: 40, B: 130 |
| **A cuts price** | A: 130, B: 40 | A: 55, B: 55 |

The cells are **contribution**, not revenue. If each firm assumes the other will hold, cutting looks individually rational. If both reason that way, both land on 55 — a prisoner's-dilemma payoff structure, and the formal reason price wars happen between rational firms with no ill intent.

Two caveats the matrix hides, and both matter more than the matrix:

- **The numbers are your estimates.** A payoff matrix is a way to write down a belief, not a way to discover one. Change the response probabilities and the recommended action flips.
- **Repetition changes behaviour, not the law.** In repeated interaction firms learn to expect retaliation, so aggressive cuts become less attractive. This is an *economic* prediction about independent decisions. It is not permission to signal, telegraph, or discuss future pricing — and public invitations to coordinate can themselves create exposure.

## Why does this matter to founders specifically?

**Price is the only variable a rival can copy the same afternoon.** A feature takes a quarter to reproduce; a discount takes a pricing-page edit. Whatever advantage a broad price cut creates is, by construction, the least durable kind.

**Percentage margin loss requires disproportionate volume.** With variable cost of 35% of price, a 25% price cut destroys 38% of unit contribution. That gap — not the headline discount — is what volume has to close.

**Discounting resets expectations, not just this quarter's price.** Customers wait for the next cut, procurement anchors to the low number, partners demand parity, and the sales team stops defending list price. A public price is far harder to reverse than a time-boxed offer.

**Runway is bargaining power.** A rival with more cash, a complementary revenue stream, or a lower cost to serve can simply outlast you. Symmetric endurance contests are only rational with an asymmetric cost position — or when the fight buys something structural.

**Your own cost curve may not be what you think.** Incremental volume from the marginal segment often carries more support, onboarding, payment, and fraud cost than the average. Using average variable cost flatters every price-cut model.

## Key Facts

- **A price war can capture a market and still destroy the industry's economics.** Chinese trade press reporting on China Association of Automobile Manufacturers data put the domestic auto industry's profit margin at **4.4% across 2025**, falling to roughly **3.2–3.4% in early 2026** — even as Chinese NEVs took a majority of global electric-vehicle share. Beijing convened manufacturers repeatedly to warn against below-cost selling, then moved to prohibit sales below whole-vehicle cost in **February 2026**. ([Gasgoo](https://autonews.gasgoo.com/articles/news/auto-industry-profit-margins-sink-to-new-lows-who-is-pocketing-the-profits-2060332298673922048); [Caixin Global, 15 April 2026](https://www.caixinglobal.com/2026-04-15/chinese-automakers-report-shrinking-profits-for-2025-amid-brutal-price-war-102434087.html))
- **Naked price agreements are per se illegal — no efficiency defence, no market-power threshold.** FTC guidance states that antitrust law requires each company to establish prices and other competitive terms **on its own**, and that price fixing, bid rigging, and market division are so harmful they are **always illegal**, carrying criminal exposure for individuals as well as firms. ([FTC, *Price Fixing*](https://www.ftc.gov/advice-guidance/competition-guidance/guide-antitrust-laws/dealings-competitors/price-fixing))
- **Predatory-pricing claims are hard to win, in both directions.** Under *Brooke Group* (1993) a plaintiff must prove **both** that prices were below an appropriate measure of the rival's costs **and** a "dangerous probability" of **recouping** the investment through later supra-competitive pricing. FTC guidance adds the cost benchmark: below **average variable cost** establishes a prima facie case; between average variable and average total cost, the plaintiff carries the burden. ([*Brooke Group Ltd. v. Brown & Williamson*, 509 U.S. 209](https://www.law.cornell.edu/supct/html/92-466.ZS.html); [FTC, *Predatory or Below-Cost Pricing*](https://www.ftc.gov/advice-guidance/competition-guidance/guide-antitrust-laws/single-firm-conduct/predatory-or-below-cost-pricing))
- **Pricing software is now an enforcement frontier.** In the DOJ's RealPage settlement — proposed **24–25 November 2025**, with the court entering a stipulation and order on **26 March 2026** and the United States' response to public comments published **8 May 2026** — RealPage must stop using competitors' non-public data in its revenue-management product and may train models only on **backward-looking non-public data at least 12 months old**, under a **three-year monitor**. ([DOJ press release](https://www.justice.gov/opa/pr/justice-department-requires-realpage-end-sharing-competitively-sensitive-information-and); [Federal Register, 8 May 2026](https://www.federalregister.gov/documents/2026/05/08/2026-09147/united-states-et-al-v-realpage-inc-et-al-response-to-public-comments))
- **Customers of the software are exposed too, not just the vendor.** The same DOJ action produced proposed settlements with five large landlords — Cortland, Greystar, LivCor, and, on **6 July 2026**, **Willow Bridge** (over 240,000 US units) — for sharing competitively sensitive data through an algorithmic pricing tool and aligning rents. ([DOJ, Willow Bridge](https://www.justice.gov/opa/pr/justice-department-reaches-proposed-settlement-willow-bridge-one-americas-largest-landlords))

## What is the framework?

### 1. Define the game before pricing it

Name the players, the segment, the product boundary, the time horizon, what each side can observe, and capacity constraints. Then list the moves that are *not* price: packaging, contract length, service level, financing, scope, guarantees, narrower focus. Most "price wars" are lost because the price lever was the only one on the table.

### 2. Compute required volume lift first

`unit contribution = price - variable cost`

`required new volume = old volume x old unit contribution / new unit contribution`

`required volume lift = required new volume / old volume - 1`

Use the *incremental* variable cost of the marginal segment, including support, onboarding, payment, and fraud. Fixed cost does not disappear from the analysis — it sets break-even and therefore how long you can fight.

### 3. Build a response tree and take an expectation

For each move, enumerate plausible competitor responses — ignore, match, undercut, bundle around you, target your top accounts, change product — and attach a probability range.

`expected contribution = sum(response probability x contribution under that response)`

Then evaluate the move against the expectation, not against the best branch. The most common failure in practice is building the tree and then arguing from the 30% branch.

### 4. Diagnose whether you have a structural advantage

A price move is defensible when it *expresses* something real: lower cost to serve, a self-serve motion, a different package, cheaper acquisition, perishable excess capacity, or a revenue stream the rival lacks. A cash subsidy is not a moat — see [moats](/wiki/strategy/moats) and [economies of scale](/wiki/economics-for-founders/economies-of-scale) for what qualifies.

### 5. Preserve reversibility

Prefer a time-boxed offer, a segment-specific plan, a usage allowance, an annual-commitment price, a migration credit, or a repackaged tier. Each tests the hypothesis without resetting the market price, and each can be withdrawn.

### 6. Keep the decision provably independent

Use public market information and internal analysis; document the customer-value and cost reasoning behind the number. Do not discuss future prices, discounts, bids, capacity, or terms with competitors — directly or through an intermediary, trade association, or shared software. Where a pricing tool ingests competitors' non-public data, treat that as a legal question before a technical one: the DOJ's position is that an algorithm cannot do what a person could not.

## Worked example: does the cut pay?

A startup sells 10,000 units per month at **$100**; incremental variable cost is **$35**.

`monthly contribution = 10,000 x ($100 - $35) = $650,000`

It considers **$75** and forecasts 35% more volume *if the rival holds*.

| | Now | At $75, +35%, no response |
|---|---:|---:|
| Price | $100 | $75 |
| Unit contribution | $65 | $40 |
| Volume | 10,000 | 13,500 |
| **Monthly contribution** | **$650,000** | **$540,000** |

Volume and revenue both rise; contribution falls **$110,000**. The break-even volume is:

`$650,000 / $40 = 16,250 units` → `required lift = 62.5%`

The forecast 35% is not close. And if incremental volume carries **$3** per unit of extra support and payment cost, unit contribution is $37, break-even volume is **17,568**, and the required lift is **75.7%**.

### Now price the response

Three branches, defined explicitly so the volume figures are auditable:

| Rival's response | Prob. | Our volume | Contribution @ $40 |
|---|---:|---:|---:|
| Holds price | 30% | 13,500 | $540,000 |
| Matches at $75 (lift limited to 10%) | 60% | 11,000 | $440,000 |
| Undercuts to $70; we hold at $75 and lose 5% of volume | 10% | 9,500 | $380,000 |
| **Expected contribution** | | | **$464,000** |

`expected monthly loss = $650,000 - $464,000 = $186,000`

Against **$1.2M** of cash earmarked for this strategy, the war consumes that reserve in about **6.5 months** — before other burn. Carry the $3 incremental service cost through every branch and expected contribution falls to **$429,200**, the monthly loss rises to **$220,800**, and the reserve lasts about **5.4 months**.

### The narrower alternative

Hold **$100** list, and offer **$80** for an annual prepaid commitment in a low-support segment. Unit contribution is $45, so break-even is 14,444 units — a 44.4% lift, still demanding, but the offer is reversible, segment-fenced, brings cash forward, and lowers acquisition cost. It also does not tell the market that list price was never real.

### What this arithmetic hides

Every number above is a point estimate standing in for a distribution. The three response probabilities are unobservable and were chosen, not measured; shifting the "holds price" branch from 30% to 50% moves expected contribution by $50,000 a month. The volume elasticities are forecasts. The model's value is not the $464,000 — it is that the two decision-sensitive assumptions are the rival's probability of matching and the incremental cost to serve. Report it as a range and name those two assumptions.

## What are the common mistakes?

- **Modelling revenue instead of contribution.** More units at a worse unit economic can destroy value while every growth dashboard turns green.
- **Assuming no response.** Price is the most observable and most cheaply copied variable you have.
- **Using average variable cost.** The marginal buyer usually costs more to serve than the average one; see [fixed vs. variable costs](/wiki/economics-for-founders/fixed-vs-variable-costs).
- **Discounting with no give-get.** A concession granted for nothing teaches the customer that list price is an opening bid.
- **Confusing a price cut with a strategy.** If the cut is not the expression of a cost, packaging, or channel advantage, it is a subsidy with an end date.

## When does this framework break?

**The market definition is wrong.** A payoff matrix is only as good as the boundary drawn around it. Rivals with different cost structures, objectives, financing, capacity, or complementary revenue will not respond as your matrix assumes — and a firm optimising for share, strategic position, or a parent company's ecosystem is not playing the game you modelled.

**Static contribution misses lifetime effects.** A discount can generate learning, liquidity, referrals, or genuine [switching costs](/wiki/economics-for-founders/switching-costs) — or attract low-retention bargain seekers who churn. Track discount cohorts through retention and expansion before concluding either way.

**Winner-take-all conditions change the calculus.** Where strong [network effects](/wiki/economics-for-founders/network-effects) or [winner-take-all dynamics](/wiki/economics-for-founders/winner-take-all-dynamics) exist, buying share below cost can be rational because the feedback loop is real. The test is whether the loop is demonstrable, not asserted — most markets described this way are not.

**The legal analysis is not reducible to the economics.** Antitrust outcomes turn on facts, jurisdiction, and market position, not on payoff matrices. Get counsel before relying on competitor data, parity or most-favoured-nation clauses, resale restrictions, below-cost exclusion strategies, or automated pricing informed by non-public competitor information.

## Frequently asked questions

**Q:** A competitor just cut price 20%. Should we match?

**A:** Compute your required volume lift at the matched price first — with the *incremental* cost of serving the marginal customer, not the average. Then ask which segments actually face the competing offer; usually it is a minority. Matching across the board to defend a fraction of the base is the expensive default. Options that are almost always better: match only in the contested segment behind a fence, hold price and add value, or let the account go and measure what it was worth.

**Q:** How aggressively can we price without antitrust risk?

**A:** Aggressive pricing decided independently is lawful — courts and the FTC are notably sceptical of predatory-pricing claims, and *Brooke Group* requires proof of both below-cost pricing and a dangerous probability of recoupment. The risk is not the level of the price; it is any agreement, signal, or shared mechanism that makes the decision non-independent. Most startups are nowhere near the market power predatory-pricing law requires, and are far closer to the information-sharing line. This is educational framing, not legal advice.

**Q:** Can we use a competitive-pricing tool that sees other vendors' prices?

**A:** Public prices are public — you may observe and react to them. The exposure comes from non-public competitor data entering the recommendation, which is precisely what the RealPage settlements addressed, and from tool users as well as vendors. Before adopting one, ask what data sources train the model, whether any are non-public and competitor-sourced, and whether the vendor will contract to that. The DOJ's framing is that an algorithm may not do what a person may not.

**Q:** Isn't losing money to win the market sometimes right?

**A:** Sometimes — where a genuine feedback loop makes early share self-reinforcing, or where you hold a structural cost advantage the rival cannot match. Both are testable claims. Absent one of them, you are financing a temporary price position out of equity, and the endurance contest is won by whoever has more of it. China's EV market is the cautionary version: dominant global share, industry margin near 3%.

**Q:** How do we exit a price war we are already in?

**A:** Not by announcing anything to the market — signalling intent to competitors is the wrong move both commercially and legally. Change what you are selling instead: repackage so the discounted price attaches to a narrower bundle, add a give-get to every concession, migrate the value metric, expiring the promotional price by its own terms. Then rebuild the price on measured [willingness to pay](/wiki/pricing/value-and-customers/willingness-to-pay) in the segments you intend to keep.

## Related concepts

- [Competition-Based Pricing](/wiki/pricing/foundations/competition-based-pricing): use rivals' prices as context without outsourcing your strategy to them.
- [Contribution Margin](/wiki/unit-economics/contribution-margin): the only denominator in which a price war can be honestly scored.
- [Price Elasticity](/wiki/economics-for-founders/price-elasticity): estimate the volume response instead of assuming it.
- [Moats](/wiki/strategy/moats): distinguish structural advantage from subsidised share.
- [Economies of Scale](/wiki/economics-for-founders/economies-of-scale): test whether a cost advantage is real and achievable at your volume.
- [Winner-Take-All Dynamics](/wiki/economics-for-founders/winner-take-all-dynamics): decide whether buying share compounds or evaporates.
- [Switching Costs](/wiki/economics-for-founders/switching-costs): check whether discounted adoption persists after the discount.
- [Positioning](/wiki/go-to-market/positioning): compete on a differentiated buying reason rather than a number.
- [Burn Rate and Runway](/wiki/unit-economics/burn-rate-runway): size the reserve a price war would actually consume.
- [Good-Better-Best](/wiki/pricing/packaging-and-bundling/good-better-best): fence a competitive price into one tier instead of resetting all of them.

## Sources

1. [Federal Trade Commission, *Price Fixing*](https://www.ftc.gov/advice-guidance/competition-guidance/guide-antitrust-laws/dealings-competitors/price-fixing)
2. [Federal Trade Commission, *Predatory or Below-Cost Pricing*](https://www.ftc.gov/advice-guidance/competition-guidance/guide-antitrust-laws/single-firm-conduct/predatory-or-below-cost-pricing)
3. [*Brooke Group Ltd. v. Brown & Williamson Tobacco Corp.*, 509 U.S. 209 (1993)](https://www.law.cornell.edu/supct/html/92-466.ZS.html)
4. [Federal Trade Commission, "Price fixing by algorithm is still price fixing," March 2024](https://www.ftc.gov/business-guidance/blog/2024/03/price-fixing-algorithm-still-price-fixing)
5. [U.S. Department of Justice, "Justice Department Requires RealPage to End the Sharing of Competitively Sensitive Information and Alignment of Pricing Among Competitors," November 2025](https://www.justice.gov/opa/pr/justice-department-requires-realpage-end-sharing-competitively-sensitive-information-and)
6. [U.S. Department of Justice, *United States et al. v. RealPage, Inc. et al.*, Competitive Impact Statement](https://www.justice.gov/atr/media/1419471/dl)
7. [Federal Register, *United States et al. v. RealPage, Inc. et al.* — Response to Public Comments, 8 May 2026](https://www.federalregister.gov/documents/2026/05/08/2026-09147/united-states-et-al-v-realpage-inc-et-al-response-to-public-comments)
8. [U.S. Department of Justice, "Justice Department Reaches Proposed Settlement with Willow Bridge," 6 July 2026](https://www.justice.gov/opa/pr/justice-department-reaches-proposed-settlement-willow-bridge-one-americas-largest-landlords)
9. [Caixin Global, "Chinese Automakers Report Shrinking Profits for 2025 Amid Brutal Price War," 15 April 2026](https://www.caixinglobal.com/2026-04-15/chinese-automakers-report-shrinking-profits-for-2025-amid-brutal-price-war-102434087.html)
10. [Gasgoo, "Auto Industry Profit Margins Sink to New Lows: Who Is Pocketing the Profits?"](https://autonews.gasgoo.com/articles/news/auto-industry-profit-margins-sink-to-new-lows-who-is-pocketing-the-profits-2060332298673922048)

The Chinese auto-industry margin figures originate with China Association of Automobile Manufacturers and national statistics data as reported by industry press; they are cited as reported rather than from the primary release. The payoff matrix and worked example are illustrative, and all figures in them are hypothetical.

---

*This page is an educational and operating explanation, not legal or financial advice. Antitrust rules on pricing, information exchange, algorithmic pricing tools, and below-cost pricing vary by jurisdiction, market position, and facts — obtain qualified counsel before relying on any of it.*
