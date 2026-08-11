# Editorial handoff

**Scheduled concept:** Two-Sided Markets  
**Calendar date:** 2026-07-27  
**Priority / phase:** 16 / P1  
**Proposed page title:** Two-Sided Markets: Network Effects, Liquidity, and Pricing  
**Recommended URL:** `/wiki/economics-for-founders/two-sided-markets`  
**Primary keyword:** two-sided markets  
**Search intent:** Practical informational and commercial investigation. The reader wants to determine whether a startup is genuinely operating a two-sided market; understand cross-side network effects, marketplace liquidity, fee allocation, subsidies, and unit economics; know which metrics belong in a pitch deck; and recognize when a platform model will not become defensible or profitable.  
**Secondary keywords:** two-sided marketplace, multi-sided platform, cross-side network effects, marketplace liquidity, platform pricing, marketplace take rate, chicken-and-egg problem, marketplace unit economics, network effects startup

**Suggested meta title:** Two-Sided Markets: A Founder's Guide

**Suggested meta description:** Learn how two-sided markets create cross-side network effects, reach liquidity, set fees and subsidies, and fail when marketplace economics break.

---

# Complete wiki draft

---
title: "Two-Sided Markets: Network Effects, Liquidity, and Pricing"
metaTitle: "Two-Sided Markets: A Founder's Guide"
metaDescription: "Learn how two-sided markets create cross-side network effects, reach liquidity, set fees and subsidies, and fail when marketplace economics break."
oneLiner: "A two-sided market connects interdependent participant groups whose participation changes the value available to the other side, making liquidity, price allocation, and governance joint operating decisions."
prereqs: ["Customer Segments", "Transaction-Based Pricing", "TAM, SAM, and SOM"]
tags: ["two-sided markets", "marketplaces", "platforms", "network effects", "liquidity", "take rate", "unit economics", "multi-homing", "pricing", "go-to-market"]
readingTime: 16
lastUpdated: "2026-07-27"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/economics-for-founders/two-sided-markets"
---

<!--
Forward-links to pages that do not yet exist (verify before publishing or convert to plain text):
- /wiki/economics-for-founders/network-effects (Network Effects)
- /wiki/economics-for-founders/marketplace-liquidity (Marketplace Liquidity)
- /wiki/unit-economics/customer-acquisition-cost (Customer Acquisition Cost)
- /wiki/unit-economics/contribution-margin (Contribution Margin)
-->

## Snapshot (TL;DR)

**What it is:** A two-sided market is a platform that enables interaction between two distinct, economically interdependent participant groups. Participation, quality, or activity on one side changes the value available to the other. Common examples connect buyers and sellers, riders and drivers, hosts and guests, cardholders and merchants, or software developers and users.

**What makes it different:** Serving two customer types is not enough. The economically important test is whether the platform can change participation and transaction volume by reallocating price, access, quality, or incentives between the sides. If adding useful supply improves buyer conversion, and more qualified demand improves supplier earnings and retention, there is a cross-side feedback loop.

**Core operating problem:** Reach sufficient **liquidity** in a narrow market cell: the right supply must be available for the right demand, at the right time, location, price, and quality. A million registered users do not create liquidity if they cannot make useful matches.

**Core economic model:**

`Side A utility = standalone value + cross-side value from B - price - friction`

`Side B utility = standalone value + cross-side value from A - price - friction`

The platform chooses more than one price. It chooses a **price structure** across sides, sometimes charging one side little or even subsidizing it because that side creates greater value for the other.

**Founder rule:** Optimize successful, repeatable interactions and contribution after incentives by local cohort. Do not optimize sign-ups, GMV, or take rate in isolation.

## Clear definition

A **two-sided market** connects two distinct groups that need each other in order to complete a valuable interaction, while the platform sets rules, access, discovery, trust, payments, or other infrastructure that affects the interaction.

The important feature is **indirect, or cross-side, network effects**:

- More relevant sellers can make the platform more useful to buyers.
- More qualified buyers can make the platform more useful to sellers.
- More developers can make an operating system more useful to users.
- More users can make the operating system more attractive to developers.

The two effects need not be equal. One side may care strongly about the other while the reverse effect is weak. The U.S. Department of Justice's current platform guidance explicitly notes that indirect network effects can be asymmetric and heterogeneous across sides and segments. ([DOJ, 2023 Merger Guidelines, Guideline 9](https://www.justice.gov/atr/merger-guidelines/applying-merger-guidelines/guideline-9))

Jean-Charles Rochet and Jean Tirole's foundational platform research framed the business-model problem as getting both sides on board and choosing how to court each side while earning money overall. Their sharper economic test is **price-structure non-neutrality**: holding the platform's total price constant, shifting price from one side to the other can change participation or transaction volume. ([Rochet and Tirole, 2003](https://www.idei.fr/fr/publications/platform-competition-two-sided-markets); [Rochet and Tirole, 2005/2006](https://www.idei.fr/publications/two-sided-markets-progress-report?lang=en))

### The practical founder test

Ask four questions:

1. **Distinct sides:** Are there separate participant groups with different jobs, constraints, and alternatives?
2. **Interaction:** Does the product enable a search, match, transaction, exchange, or complementary product relationship between them?
3. **Cross-side effect:** Does more *relevant and available* participation on one side measurably improve the other side's conversion, retention, willingness to pay, or outcomes?
4. **Price-structure effect:** Would shifting the same total fee or subsidy between sides change participation or transaction volume?

If the answer to the last two questions is no, the business may still be attractive, but "two-sided market" is probably not the mechanism doing the work.

### Two-sided market versus adjacent models

| Model | What the company principally does | Cross-side participation effect | Main economic control |
| --- | --- | --- | --- |
| Reseller or retailer | Buys inventory and resells it | Usually indirect or weak; the retailer is a principal in the sale | Merchandise margin, inventory turns |
| Lead-generation business | Sells introductions or leads | May be two-sided if supplier participation improves buyer value and vice versa | Lead quality, cost per qualified lead |
| SaaS tool for one user group | Improves one group's workflow | Often none, even if customers transact with others outside the product | Subscription retention and expansion |
| Marketplace | Enables buyers and independent suppliers to find and transact | Usually central | Liquidity, take rate, trust, contribution per match |
| Advertising-supported product | Connects audience attention and advertisers | Can be two-sided; ads fund access but may reduce audience utility | Attention, ad load, yield, retention |
| Developer platform | Connects users and complementary applications | Often central | Installed base, developer economics, distribution rules |
| Managed service | Operates a defined business function for customers | Usually delivery capacity rather than participant network effects | Scope, utilization, service margin |

A pipeline business can add a marketplace, and a marketplace can vertically integrate into supply. The label should follow the actual control and risk. If the company sets inventory, performs the service, controls fulfillment, and bears most delivery risk, investors may analyze it partly as an operator rather than a capital-light platform.

## Why two-sided markets matter to founders

### Growth on one side can improve acquisition and retention on the other

In a working positive loop, relevant supply improves demand conversion, which generates supplier earnings, which improves supply retention and availability, which further improves demand outcomes. The loop can lower acquisition cost or increase repeat use without an equivalent increase in paid marketing.

That is the promise. It is not automatic. The feedback must operate at the level where users actually make choices. A ride network is local by place and time. A labor marketplace may be local by skill, seniority, rate, time zone, and contract type. A B2B exchange may be narrow by specification, certification, delivery window, and credit terms.

Uber's fiscal 2025 Form 10-K makes the local constraint explicit: it says balancing supply and demand in a given area at a given time can matter more to service quality than the network's absolute size. It also warns that insufficient participation reduces network liquidity. ([Uber 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1543151/000154315126000015/uber-20251231.htm))

### The platform has two go-to-market motions, not one

Each side can have a different acquisition channel, activation event, sales cycle, willingness to pay, retention driver, and geographic density requirement. "Acquire users" is therefore too vague for a marketplace plan.

Founders must decide:

- which side is harder to acquire;
- which side creates more cross-side value;
- which side should be seeded first;
- whether one side should be free, rewarded, guaranteed, or contractually committed;
- when a market cell has enough density to admit more demand; and
- when to open the next geography, category, or use case.

The cheapest participant is not necessarily the right side to acquire first. Ten available specialists may create more buyer value than 10,000 low-intent profiles. Likewise, buyer demand that rarely converts can waste supplier time and cause supply churn.

### Pricing is a system, not a single take rate

A platform can charge access fees, listing fees, subscriptions, buyer service fees, seller commissions, payment fees, advertising, fulfillment fees, or premium tools. It can also pay referral rewards, guarantees, promotions, rebates, or minimum earnings.

The economic question is not simply "what take rate can we charge?" It is:

> Which combination of prices, subsidies, access rules, and service levels maximizes durable interaction volume and contribution across both sides?

The side with more elastic participation or greater cross-side value may receive the lower price. A free or subsidized side is not irrational if its participation generates enough incremental value and monetization elsewhere. It becomes irrational when the subsidy is permanent, competitors can cheaply copy it, or incremental activity never produces contribution.

Uber reports "Revenue Margin" as revenue divided by Gross Bookings, but its filing also describes driver incentives, consumer discounts, payments, insurance, network costs, and other direct transaction costs. This is a useful warning: a revenue ratio is not a profit margin, and accounting presentation can differ depending on whether the platform is principal or agent. ([Uber 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1543151/000154315126000015/uber-20251231.htm))

### Liquidity is the product before network effects become a moat

Early marketplaces often describe future defensibility before proving present utility. Users care first about whether the platform can solve the job now:

- Can the buyer find an acceptable option?
- Can the supplier earn enough from the available demand?
- How long does matching take?
- How often do accepted interactions cancel, fail, or move off-platform?
- Does the platform reduce search, trust, payment, compliance, or coordination cost?

Airbnb's current filing identifies transaction units and value explicitly: Nights and Seats Booked measure completed platform activity net of cancellations and alterations, while Gross Booking Value measures booking value and is a leading indicator of revenue. In 2025, it reported 533 million Nights and Seats Booked and $91.3 billion of Gross Booking Value. Those figures demonstrate scale, but the transferable founder lesson is the metric architecture: count realized interactions and transaction value, not just accounts. ([Airbnb 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1559720/000155972026000004/abnb-20251231.htm))

### Governance can create or destroy platform value

The platform chooses who can join, what may be listed, how ranking works, how prices are displayed, who bears loss, how disputes are resolved, and whether the operator competes with participants. These are product and economic decisions.

More participants can create negative effects: fraud, spam, low-quality supply, congestion, price undercutting, unsafe behavior, or excessive advertising. Airbnb notes that trust-and-safety measures are important but add cost and friction and can reduce listings or bookings. ([Airbnb 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1559720/000155972026000004/abnb-20251231.htm))

Regulators also treat platform structure as economically important. The EU Digital Markets Act identifies strong network effects, multi-sidedness, dependence, lock-in, lack of multi-homing, vertical integration, and data advantages as features that can weaken contestability for large gatekeepers. The Act's gatekeeper obligations do not apply to every startup, but the mechanisms are relevant long before a company reaches that scale. ([Regulation (EU) 2022/1925](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32022R1925))

## The mechanism: cross-side utility, liquidity, and price structure

### 1. Model the value to each side

A compact conceptual model is:

`U_A = V_A + alpha_A x Q_B - P_A - F_A`

`U_B = V_B + alpha_B x Q_A - P_B - F_B`

Where:

- `U_A`, `U_B` = expected utility from joining or transacting for each side;
- `V_A`, `V_B` = standalone value of the platform's tools or services;
- `Q_A`, `Q_B` = quality-adjusted, serviceable participation on the other side;
- `alpha_A`, `alpha_B` = strength of the cross-side effect;
- `P_A`, `P_B` = monetary price, net of incentives; and
- `F_A`, `F_B` = non-price friction: onboarding, waiting, risk, search, integration, or switching cost.

Participants join or transact when expected utility exceeds their next-best alternative. This is not a forecasting equation until its terms are estimated, but it forces the team to specify the mechanism.

Use **quality-adjusted, serviceable participation**, not raw accounts. A tutor who is unavailable for the requested subject and time contributes little to that match. A stale business listing can make search worse. A developer app that crashes may reduce platform value.

### 2. Define the market cell in which matching must clear

Write the smallest economically meaningful cell:

`Market cell = geography x category x time window x participant constraints`

Examples:

- rides within 10 minutes in a specific zone and hour;
- a licensed nurse for a night shift within commuting distance;
- an enterprise data connector for a particular system and security standard;
- a spare machine part with an exact specification and delivery deadline.

Liquidity measured globally can hide dead cells. Report cohorts and distributions: median and 90th-percentile time-to-match, fulfillment by neighborhood or category, and supplier utilization by day or skill.

### 3. Track liquidity from both sides

No single liquidity metric is sufficient. Start with:

`Demand fulfillment rate = completed matches / qualified demand events`

`Supply utilization = completed matches / serviceable supply opportunities`

`Match acceptance rate = accepted matches / matches offered`

`Repeat rate = participants with another completed interaction / eligible participants`

Also track time-to-match, cancellation, refund, dispute, and off-platform leakage. A high demand fulfillment rate paired with very low supply utilization can mean oversupply and supplier churn. High utilization paired with low fulfillment can mean shortages, long waits, and poor buyer retention.

### 4. Test price structure, not only total price

Let the total platform fee per transaction be:

`Total platform fee = buyer fee + seller fee`

If moving one dollar of fee from sellers to buyers changes participation, availability, conversion, or transactions, the split matters. Test the split within comparable market cells and allow enough time to observe retention effects on both sides.

Do not assume the higher-willingness-to-pay side should always pay more. Consider:

- participation elasticity on each side;
- the cross-side value each additional participant creates;
- the side's ability to pass the fee through;
- multi-homing and switching options;
- congestion or low-quality participation;
- acquisition and verification cost;
- fraud, credit, insurance, or support cost; and
- competitive reactions.

### 5. Reconcile GMV, revenue, and contribution

For a transaction marketplace:

`GMV = completed transaction count x average transaction value`

`Effective take rate = platform revenue / GMV`

`Transaction contribution = platform revenue - transaction-variable costs - incentives`

Variable costs may include payment processing, fraud and chargebacks, insurance, fulfillment, verification, customer support, refunds, credits, and side-specific guarantees. Keep sales and marketing separate for reporting if useful, but include acquisition and reactivation spending in cohort payback.

Compare take rates only after reconciling what each company includes in GMV, whether revenue is gross or net, and where incentives are presented. Two platforms with the same economic fee can report different revenue ratios.

### 6. Measure the cross-side effect directly

The causal question is:

> When serviceable participation on side B changes, what happens to conversion, retention, or willingness to pay on side A, holding other important factors constant?

A useful experimental measure is:

`Cross-side elasticity A<-B = % change in A outcome / % change in serviceable B participation`

Estimate it with staged geographic launches, randomized ranking or availability interventions, waitlist releases, or credible natural experiments. Avoid simply correlating large markets with good outcomes; attractive markets can cause both supply and demand to be high.

## Simple worked example: a local tutoring marketplace

Assume a marketplace connects families with independent tutors in one city and one subject category for one month.

### Step 1: Measure liquidity

- Qualified lesson requests: 800
- Completed bookings: 560
- Active tutors: 140
- Serviceable slots per tutor: 8
- Total serviceable slots: `140 x 8 = 1,120`

Demand fulfillment is:

`560 / 800 = 70%`

Supply utilization is:

`560 / 1,120 = 50%`

The aggregate data does not prove that the market has too much supply. Monday evening algebra could be short while weekend calculus is oversupplied. The operator should segment time-to-match, fulfillment, and utilization by subject, location, time, price band, and tutor quality.

### Step 2: Calculate GMV and fee revenue

Assume:

- Lesson price before platform fees: $90
- Buyer service fee: 5% of lesson value
- Tutor commission: 15% of lesson value

Monthly GMV is:

`560 x $90 = $50,400`

Buyer-fee revenue is:

`$50,400 x 5% = $2,520`

Tutor-commission revenue is:

`$50,400 x 15% = $7,560`

Total platform revenue is:

`$2,520 + $7,560 = $10,080`

The effective take rate is:

`$10,080 / $50,400 = 20%`

The buyer pays `$90 x 1.05 = $94.50` and the tutor receives `$90 x 0.85 = $76.50` before the tutor's own taxes and expenses. The platform keeps $18 before its costs.

### Step 3: Calculate transaction contribution

Assume:

- Blended payment cost: 3% of the buyer charge
- Variable verification, support, refund, and dispute cost: $4 per booking
- Demand-side credits and referral rewards: $2 per booking

Total buyer charges are:

`560 x $94.50 = $52,920`

Payment cost is:

`$52,920 x 3% = $1,587.60`

Other variable transaction cost is:

`560 x $4 = $2,240`

Demand incentives are:

`560 x $2 = $1,120`

Monthly transaction contribution is:

`$10,080 - $1,587.60 - $2,240 - $1,120 = $5,132.40`

Contribution per completed booking is:

`$5,132.40 / 560 = $9.17`

Contribution margin on platform revenue is:

`$5,132.40 / $10,080 = 50.9%`

If the month also acquired 90 first-time transacting buyers at $24 each and activated 15 new tutors at $140 each, acquisition and activation cash would be:

`(90 x $24) + (15 x $140) = $4,260`

Cash left after those growth costs is `$5,132.40 - $4,260 = $872.40`. That does not prove the new cohorts are profitable. The team still needs repeat transactions, retention, and side-specific payback.

### Step 4: Show why the fee split matters

Suppose the platform keeps the total fee at 20% but changes the split to a 15% buyer fee and 5% tutor commission.

Per $90 lesson:

- Buyer payment rises from $94.50 to `$90 x 1.15 = $103.50`.
- Tutor proceeds rise from $76.50 to `$90 x 0.95 = $85.50`.
- Platform revenue remains $18 per completed lesson.

Assume an experiment indicates that the higher buyer fee reduces completed demand by 12%, while the better tutor economics add 10% serviceable supply. Demand becomes the binding side:

`560 x (1 - 12%) = 493 completed bookings, rounded`

New GMV is:

`493 x $90 = $44,370`

New platform revenue is:

`$44,370 x 20% = $8,874`

With the same variable-cost assumptions:

- Payment cost: `493 x $103.50 x 3% = $1,530.77`
- Other variable cost: `493 x $4 = $1,972`
- Demand incentives: `493 x $2 = $986`
- Transaction contribution: `$8,874 - $1,530.77 - $1,972 - $986 = $4,385.23`

The total fee per completed transaction did not change, but transaction contribution fell from $5,132.40 to $4,385.23 because the allocation reduced demand more than it improved the binding constraint. A different market could produce the opposite result. The point is to measure the joint response, not to assume a universal "correct" side to charge.

## How founders, operators, and investors use the model

### Founders: choose a beachhead that can become liquid

Start narrower than the headline market. Define one market cell where participant needs are frequent, supply can be verified, and the company can observe a completed interaction. Sequence expansion only after the first cell has reliable fulfillment, repeat use, and contribution.

A credible launch plan says:

- which side is seeded first and why;
- the minimum useful variety or availability;
- the activation event for each side;
- the initial subsidy and its stop condition;
- the liquidity threshold for opening demand;
- the trust and dispute process; and
- the rule for expanding into the next cell.

Manual matching can be appropriate early. It reveals constraint data. The risk is disguising a managed service as scalable software, so record human time and intervention per match.

### Product and growth teams: optimize completed value, not sign-ups

Instrument the funnel separately for both sides:

1. acquired;
2. approved or verified;
3. serviceable or discoverable;
4. offered a match;
5. accepted;
6. completed;
7. paid or settled;
8. repeated; and
9. retained.

Growth experiments should specify the expected cross-side path. "Add 100 tutors" is incomplete. "Add 25 verified calculus tutors with Tuesday-evening availability to reduce p90 match time and increase first-request completion" is testable.

### Pricing teams: treat subsidies as investments with a causal return

For each promotion, guarantee, or fee reduction, define:

- targeted side and market cell;
- expected incremental serviceable participation;
- expected cross-side lift in completed transactions;
- transaction contribution after the subsidy;
- repeat behavior after the subsidy ends; and
- payback period and stop-loss.

Uber's filing illustrates how expensive this can become: it reports that incentives and promotions may be needed to generate network scale and liquidity, but may not succeed and can harm financial performance. ([Uber 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1543151/000154315126000015/uber-20251231.htm))

### Operators: balance quality-adjusted supply and demand

The weekly operating dashboard should show, by market cell:

- qualified demand and serviceable supply;
- fulfillment and utilization;
- median and p90 time-to-match;
- acceptance, cancellation, no-show, refund, and dispute rates;
- repeat and retention for each side;
- average transaction value and frequency;
- effective take rate and contribution per match;
- incentives by side and transaction cohort;
- off-platform leakage;
- participant concentration and multi-homing; and
- manual operations minutes per completed match.

Use distributions, not just averages. A platform can have acceptable average match time while the most valuable or vulnerable segment experiences systematic failure.

### Investors: test whether the network claim is causal and economic

A strong pitch-deck network slide shows a chain of evidence:

`More serviceable supply -> better buyer outcome -> more completed demand -> better supplier outcome -> higher retention or organic acquisition`

Support each arrow with a cohort, experiment, or operating metric. Good evidence includes:

- fulfillment and time-to-match improving as density rises;
- buyer conversion or retention improving with relevant supply;
- supplier utilization, earnings, or retention improving with qualified demand;
- repeat use rising while incentives per transaction fall;
- contribution per market cell improving after liquidity;
- a lower share of transactions requiring manual intervention; and
- multi-homing declining because outcomes are better, not because contracts prohibit alternatives.

Expect investors to ask:

- Is the network global, local, or category-specific?
- Which side is binding today?
- How much subsidy is required to launch a new cell?
- What happens when incentives stop?
- Are participants active, serviceable, and transacting, or merely registered?
- Can suppliers and buyers multi-home easily?
- Does the platform control enough of the interaction to monetize it?
- Does take-rate growth reduce liquidity or drive transactions off-platform?
- Are trust, insurance, fulfillment, and support costs included in contribution?
- Can a focused entrant achieve better liquidity in a narrow niche?

## Common mistakes and misinterpretations

### "We have buyers and sellers, so we have network effects"

Every market has buyers and sellers. The founder must demonstrate that platform participation on one side changes outcomes on the other, and that the effect is material. A directory with stale listings may connect two groups without creating a useful feedback loop.

### Counting registrations instead of serviceable participants

Registered accounts include inactive users, duplicates, out-of-scope supply, and unavailable participants. Use active buyers who generate qualified requests and verified suppliers with relevant availability.

### Treating GMV as revenue

GMV is transaction value, not platform revenue. Platform revenue depends on fees and accounting presentation. Neither figure is contribution. Reconcile GMV to revenue, variable costs, incentives, refunds, and cash settlement.

### Calling take rate a margin

An effective take rate of 20% says the platform reports $20 of revenue per $100 of GMV. It does not say how much remains after payments, insurance, fulfillment, fraud, support, guarantees, or promotions.

### Assuming more supply is always better

Excess low-quality or inactive supply increases search cost and reduces supplier utilization. The goal is not maximum listings; it is enough differentiated, reliable supply to fulfill qualified demand while providing attractive supplier outcomes.

### Optimizing one side's conversion in isolation

Lowering buyer price can increase demand but cause longer waits, supplier overload, or quality decline. Raising seller fees can lift near-term revenue but reduce availability and investment. Measure delayed effects on the other side.

### Launching too many markets at once

Dispersed supply and demand can make every cell illiquid. A smaller focused network can beat a larger broad platform. Uber's filing expressly warns that absolute network size can matter less than local supply-demand balance and execution.

### Assuming network effects guarantee winner-take-all

Participants may multi-home, needs may differ by segment, networks may be local, switching costs may be low, and congestion may rise with scale. Differentiated platforms can coexist. Network effects can support concentration, but they do not guarantee monopoly or durable margins.

### Using permanent subsidies as proof of liquidity

Paid activity can disappear when promotions stop. Report transactions and retention by incentive exposure. A market is not self-sustaining until repeat value and contribution survive normalized pricing.

### Forcing exclusivity to manufacture a moat

Exclusivity can sometimes protect investment or service quality, but it can also reduce participant choice and attract competition-law scrutiny. In a 2026 discussion of FTC v. Surescripts, FTC staff describes how de facto exclusive loyalty contracts on both sides can amplify the chicken-and-egg entry barrier and make multi-homing costly. Founders should obtain jurisdiction-specific legal advice before using exclusivity, parity clauses, loyalty pricing, or most-favored-nation terms. ([FTC, 2026](https://www.ftc.gov/enforcement/competition-matters/2026/02/how-loyalty-discounts-between-firms-harm-competition-when-there-are-network-effects-ftc-v-surescripts?page=0))

### Confusing data scale with a network effect

More interactions may generate data that improves ranking, fraud detection, or matching. That is a data-learning loop, not automatically a cross-side network effect. State the mechanism separately and test whether the improvement survives data portability, competitor data, or model commoditization. See [Data Moats](/wiki/ai-economics/data-moats).

### Ignoring operator-participant conflicts

When the platform sells its own product alongside independent participants, it may have incentives to favor itself in ranking, data access, pricing, or enforcement. DOJ platform guidance identifies this conflict as a competition concern. Even before regulation matters, perceived unfairness can cause the best suppliers to leave. ([DOJ, 2023 Merger Guidelines, Guideline 9](https://www.justice.gov/atr/merger-guidelines/applying-merger-guidelines/guideline-9))

## When this breaks

### The cross-side effect is weak

If buyers do not care how many relevant suppliers participate, or suppliers gain little from incremental demand, acquiring one side will not reliably improve the other. The business may be a useful SaaS tool, reseller, media product, or service, but the platform flywheel is not the main engine.

### Interactions are too infrequent to create retention

Markets for rare, high-stakes purchases may have weak natural repeat. The platform must earn enough from each interaction, create recurring workflow value, or acquire demand efficiently. A low take rate attached to one transaction every five years rarely supports expensive reacquisition and trust operations.

### The market fragments below viable density

If every geography, category, credential, or time window needs separate liquidity, the apparent TAM can split into thousands of tiny markets. Expansion then resembles repeated new-market launch rather than near-zero-cost software distribution.

### Multi-homing makes participation easy to copy

If buyers search several platforms and suppliers list everywhere with little cost, a competitor can access much of the same network. Defensibility must come from better outcomes, workflow, reputation, trust, exclusive inventory earned on fair terms, or lower operating cost.

### Participants bypass the platform

When the platform introduces parties but contributes little after the first transaction, they can move future business off-platform. Improve recurring value through payments, scheduling, protection, compliance, reputation, financing, or workflow. Do not rely only on punitive contract terms.

### Trust and adverse selection overwhelm contribution

Open access can attract low-quality supply, fraud, unsafe behavior, counterfeit goods, or non-serious demand. Verification, moderation, insurance, refunds, and dispute resolution may cost more than the fee pool. Narrow eligibility, price risk, and reject categories the platform cannot govern.

### Congestion turns the network effect negative

Too many sellers can increase search cost and reduce earnings. Too many buyers can create shortages, price spikes, and wait times. Too many advertisers can degrade the user experience. Ranking, capacity management, admission, and pricing must protect participant outcomes.

### The subsidy does not decay

If every transaction requires a driver guarantee, buyer coupon, free shipping, or sales-assisted matching, growth can magnify losses. A temporary subsidy should buy durable density, repeat use, or learning. If it only rents activity, the platform has not crossed the liquidity threshold.

### The platform cannot monetize without damaging liquidity

Users may value the match but resist fees, or higher take rates may push prices up, reduce supplier quality, or cause bypass. Advertising may damage the demand experience. If willingness to pay is below trust, payment, support, and acquisition cost, transaction scale will not fix the model.

### Regulation changes access, data, or governance economics

Platform rules vary by sector and jurisdiction. Labor classification, payments, taxes, consumer protection, product liability, insurance, data protection, content rules, interoperability, and competition law can change who may participate and which costs the operator bears. The EU Digital Markets Act is aimed at designated gatekeepers, but its focus on lock-in, multi-homing, data access, and self-preferencing shows why defensibility based solely on restricting access is fragile.

### A focused competitor solves the local problem better

Broad scale can hide weak category execution. A specialist platform may verify supply better, design a better workflow, price risk more accurately, and reach higher liquidity in a narrow market. Network effects defend the market cells where outcomes are strong, not every adjacent market on a slide.

## Founder implementation checklist

### Before launch

- Define each side, its job, next-best alternative, and activation event.
- Specify the interaction the platform enables and the market cell in which it must clear.
- Identify the binding side and the minimum useful variety or availability.
- Model fees, incentives, variable costs, and acquisition cash for both sides.
- Define verification, ranking, payment, cancellation, refund, and dispute rules.
- Instrument qualified demand, serviceable supply, completed interactions, and time-to-match.
- Decide what manual work is acceptable during discovery and how it will be measured.

### Before opening a new market cell

- Demonstrate stable fulfillment and supplier utilization in the current cell.
- Show repeat behavior after introductory incentives expire.
- Reconcile GMV, revenue, contribution, and cash settlement.
- Confirm which acquisition channels work for each side.
- Estimate subsidy required to seed the new cell and set a stop-loss.
- Ensure trust and support operations can handle category-specific risk.
- Define the liquidity threshold for admitting more demand or supply.

### Before claiming a network-effect moat in a pitch deck

- Draw the causal loop with a measurable outcome at every arrow.
- Show local or category cohorts, not only company-wide totals.
- Separate same-side, cross-side, data, scale, brand, and switching mechanisms.
- Report multi-homing and off-platform leakage.
- Show incentive-adjusted contribution and subsidy payback.
- Present evidence that retention or acquisition efficiency improves with density.
- Explain when congestion, quality, or regulation weakens the loop.

## Related concepts and internal-link suggestions

- [Transaction-Based Pricing](/wiki/pricing/models-and-metering/transaction-based-pricing): connect GMV, take rate, transaction fees, and contribution.
- [Pricing Metric (Value Metric)](/wiki/pricing/models-and-metering/pricing-metric-value-metric): choose whether to charge for access, listing, transaction value, or completed outcomes.
- [Customer Segments](/wiki/pricing/value-and-customers/customer-segments): define distinct sides and the within-side segments that value the network differently.
- [Willingness to Pay](/wiki/pricing/value-and-customers/willingness-to-pay): estimate participation and price response on each side.
- [Penetration Pricing](/wiki/pricing/foundations/penetration-strategy): evaluate temporary pricing used to build density without making subsidies permanent.
- [Hybrid Pricing](/wiki/pricing/models-and-metering/hybrid-pricing): combine access, subscription, transaction, and premium-service revenue.
- [TAM, SAM, and SOM](/wiki/go-to-market/tam-sam-som): size the market using serviceable market cells rather than global participant counts.
- [Ideal Customer Profile](/wiki/pricing/value-and-customers/ideal-customer-profile): prioritize the demand and supply participants most likely to create repeatable liquidity.
- [Managed Services](/wiki/business-models/managed-services): distinguish a platform's scalable interaction layer from human-operated delivery.
- [Data Moats](/wiki/ai-economics/data-moats): separate cross-side network effects from data-learning advantages.
- **Forward link:** `/wiki/economics-for-founders/network-effects` for direct, indirect, data, and social network effects.
- **Forward link:** `/wiki/economics-for-founders/marketplace-liquidity` for market-cell design, fulfillment, utilization, and time-to-match.

## Sources

1. Rochet, Jean-Charles, and Jean Tirole. ["Platform Competition in Two-Sided Markets"](https://www.idei.fr/fr/publications/platform-competition-two-sided-markets), *Journal of the European Economic Association* 1(4), 2003. Foundational primary research on getting both sides on board, platform competition, and price allocation.
2. Rochet, Jean-Charles, and Jean Tirole. ["Two-Sided Markets: A Progress Report"](https://www.idei.fr/publications/two-sided-markets-progress-report?lang=en), IDEI Working Paper 275, 2005; published in *RAND Journal of Economics* 37(3), 2006. Primary source for the price-structure non-neutrality definition.
3. Airbnb, Inc. [2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1559720/000155972026000004/abnb-20251231.htm), filed February 2026. Primary company filing on a two-sided marketplace, transaction and booking-value metrics, competition, and trust-and-safety tradeoffs.
4. Uber Technologies, Inc. [2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1543151/000154315126000015/uber-20251231.htm), filed February 2026. Primary company filing on network liquidity, local supply-demand balance, Gross Bookings, Revenue Margin, incentives, transaction costs, and accounting presentation.
5. U.S. Department of Justice and Federal Trade Commission. [2023 Merger Guidelines, Guideline 9](https://www.justice.gov/atr/merger-guidelines/applying-merger-guidelines/guideline-9), with DOJ's February 2025 use memorandum noted on the official guidelines page. Current primary agency guidance on multi-sided platforms, asymmetric network effects, multi-homing, operator-participant conflicts, and platform competition.
6. Federal Trade Commission. ["How Loyalty Discounts Between Firms Harm Competition When There Are Network Effects: FTC v. Surescripts"](https://www.ftc.gov/enforcement/competition-matters/2026/02/how-loyalty-discounts-between-firms-harm-competition-when-there-are-network-effects-ftc-v-surescripts?page=0), February 2026. Current primary agency analysis of critical mass, the chicken-and-egg problem, multi-homing, and de facto exclusivity in a two-sided market.
7. European Union. [Regulation (EU) 2022/1925, Digital Markets Act](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32022R1925). Primary law describing multi-sidedness, network effects, dependence, lock-in, lack of multi-homing, vertical integration, and data advantages in core platform services.

## Recommended internal links for the published page

**Highest priority:**

1. `/wiki/pricing/models-and-metering/transaction-based-pricing` - anchor: "transaction-based pricing"
2. `/wiki/pricing/models-and-metering/pricing-metric-value-metric` - anchor: "pricing metric"
3. `/wiki/pricing/value-and-customers/customer-segments` - anchor: "customer segments"
4. `/wiki/go-to-market/tam-sam-som` - anchor: "serviceable market"
5. `/wiki/ai-economics/data-moats` - anchor: "data moat"

**Contextual links:**

- `/wiki/pricing/value-and-customers/willingness-to-pay` - side-specific participation and price elasticity
- `/wiki/pricing/foundations/penetration-strategy` - temporary market-seeding price
- `/wiki/pricing/models-and-metering/hybrid-pricing` - access plus transaction pricing
- `/wiki/pricing/value-and-customers/ideal-customer-profile` - priority participants on each side
- `/wiki/business-models/managed-services` - manual delivery versus platform operations
- `/wiki/economics-for-founders/network-effects` - forward link after publication
- `/wiki/economics-for-founders/marketplace-liquidity` - forward link after publication
