# Editorial handoff

**Scheduled concept:** Marketplace Model  
**Calendar date:** 2026-07-29  
**Priority / phase:** 18 / P1  
**Proposed page title:** Marketplace Business Model: Liquidity, Take Rate, and Unit Economics  
**Recommended URL:** `/wiki/business-models/marketplace-model`  
**Primary keyword:** marketplace business model  
**Search intent:** Practical informational and commercial investigation. The reader wants to decide whether a marketplace is the right business model, understand how supply and demand become transactions, choose a take rate and fee structure, measure liquidity and contribution economics, present marketplace traction to investors, and recognize regulatory, trust, or operating conditions that can break the model.  
**Secondary keywords:** online marketplace model, marketplace unit economics, marketplace liquidity, marketplace take rate, two-sided marketplace, marketplace metrics, marketplace revenue model, marketplace business model example

**Suggested meta title:** Marketplace Business Model: Founder Guide

**Suggested meta description:** Learn how marketplace models create liquidity, set take rates, measure unit economics, manage trust and payments, and recognize when the model breaks.

---

# Complete wiki draft

---
title: "Marketplace Business Model: Liquidity, Take Rate, and Unit Economics"
metaTitle: "Marketplace Business Model: Founder Guide"
metaDescription: "Learn how marketplace models create liquidity, set take rates, measure unit economics, manage trust and payments, and recognize when the model breaks."
oneLiner: "A marketplace is a multi-sided business that enables independent participants to find, evaluate, transact with, and often pay one another while the operator supplies the rules, trust, and transaction infrastructure."
prereqs: ["Business Model", "Two-Sided Markets", "Transaction-Based Pricing"]
tags: ["marketplace", "marketplace business model", "two-sided marketplace", "liquidity", "take rate", "GMV", "network effects", "unit economics", "platform", "trust and safety"]
readingTime: 18
lastUpdated: "2026-07-29"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/business-models/marketplace-model"
---

<!--
Internal-link routes verified against current canonical pages:
- /wiki/business-models (Business Model)
- /wiki/go-to-market/product-market-fit (Product-Market Fit)
- /wiki/economics-for-founders/network-effects (Network Effects)
- /wiki/economics-for-founders/switching-costs (Switching Costs and Lock-In)
- /wiki/unit-economics/contribution-margin (Contribution Margin)
- /wiki/unit-economics/customer-acquisition-cost (Customer Acquisition Cost)
-->

## Snapshot (TL;DR)

**What it is:** A marketplace enables two or more independent participant groups—usually buyers and sellers, customers and providers, or demand and supply—to find and transact with one another. The operator does not merely introduce leads. It designs the market: eligibility, search, ranking, pricing constraints, payment flows, reviews, dispute rules, guarantees, and enforcement.

**The defining economic object:** A completed, value-creating interaction between the sides. Registered users, listings, app downloads, and gross merchandise value matter only insofar as they explain whether the market reliably produces those interactions.

**Core operating funnel:**

`qualified demand → relevant supply → match → completed transaction → satisfactory outcome → repeat transaction`

**Core formulas:**

`Completed transactions = qualified demand × match rate × completion rate`

`GMV = completed transactions × average transaction value`

`Marketplace revenue = transaction fees + fixed fees + subscriptions + value-added services - refunds and credits`

`Contribution = marketplace revenue - transaction-variable marketplace costs`

**Founder rule:** Build density before breadth. A marketplace with 1,000 relevant providers available for a specific customer need, place, and time can be liquid; a marketplace with one million registered providers who are unavailable or irrelevant can be empty.

## Clear definition

A **marketplace business model** is a type of multi-sided platform that enables independent participants to make direct exchanges while the marketplace operator provides the infrastructure and governance that make those exchanges easier, safer, or more reliable.

The word **direct** does not mean the operator is passive. It means the participating sides retain meaningful control over the exchange—for example, the seller determines what to offer, a service provider performs the work, or the buyer chooses among independent suppliers. Hagiu and Wright distinguish multi-sided platforms from resellers and vertically integrated firms using two features: the platform enables direct interactions between distinct sides, and each side affiliates with the platform. Their definition treats control over price, quality, delivery, or other key terms as a spectrum, so real businesses can sit between a pure marketplace and a reseller. ([Hagiu and Wright, *Multi-Sided Platforms*](https://www.hbs.edu/ris/Publication%20Files/15-037_cb5afe51-6150-4be9-ace2-39c6a8ace6d4.pdf))

A practical marketplace usually performs five jobs:

1. **Aggregate:** bring fragmented demand and supply into one discoverable place.
2. **Match:** help each side find a relevant counterparty at an acceptable time, price, and quality.
3. **Reduce transaction costs:** standardize listings, availability, quoting, contracting, payment, and records.
4. **Create trust:** verify participants, surface reputation, prevent fraud, resolve disputes, and enforce rules.
5. **Govern:** decide who may participate, how offers rank, what conduct is allowed, and how fees and risks are allocated.

The U.S. Department of Justice's platform guidance similarly describes platforms as connecting multiple participant groups, controlling access, and influencing how interactions occur. It also notes that value can depend on participation on the same side or the other side—the basis of direct and indirect network effects. ([DOJ 2023 Merger Guidelines, Guideline 9](https://www.justice.gov/atr/merger-guidelines/applying-merger-guidelines/guideline-9))

### The marketplace boundary test

Before calling a company a marketplace, answer these questions:

- Are there at least two distinct participant groups?
- Do members of one group obtain value from access to the other group?
- Does the platform enable an interaction or transaction between them?
- Does the provider or seller remain meaningfully responsible for the offer or fulfillment?
- Does the platform govern access, discovery, trust, or transaction flow?
- Can the operator observe enough of the interaction to measure marketplace health and monetize it?

If most answers are no, the business may be software, lead generation, a reseller, an agency, or a managed service rather than a marketplace.

### Marketplace versus adjacent business models

| Model | Who controls the offer and fulfillment? | What the customer buys from the operator | Typical revenue | Primary risk |
| --- | --- | --- | --- | --- |
| Marketplace | Independent provider retains meaningful control; platform sets market rules | Access to and transaction with third-party supply | Take rate, fixed transaction fee, listing fee, subscription, ads, services | Liquidity, trust, leakage, payment and regulatory exposure |
| Retailer or reseller | Operator purchases, prices, and resells inventory or capacity | Product or service from the operator | Gross selling price less cost of goods or capacity | Inventory, pricing, obsolescence, fulfillment |
| Lead-generation site | Provider controls fulfillment; lead site may not observe or govern the transaction | Contact or prospect introduction | Cost per lead, advertising, referral fee | Lead quality and attribution |
| Vertical SaaS platform | Business customer sells to its own customer and is usually merchant of record | Software and workflow | Subscription, usage, payments revenue share | Retention, product adoption, software margin |
| Managed service or agency | Operator hires, assigns, or tightly manages delivery resources | An outcome or service from the operator | Project, retainer, usage, outcome fee | Labor capacity, service quality, utilization |

The categories can overlap. A company can operate a marketplace in one workflow, sell first-party inventory in another, and charge SaaS subscriptions to suppliers. That hybridity is not a problem, but founders should model each revenue stream, control right, and cost pool separately.

## Why the marketplace model matters to founders

### It can scale variety without owning every unit of supply

Independent suppliers contribute inventory, time, expertise, or assets. That can let the marketplace expand selection faster than a company that must purchase every item or employ every provider. The tradeoff is reduced direct control: supplier quality, availability, pricing, and behavior must be shaped through product design, incentives, contracts, and enforcement.

### It creates a different growth problem

A conventional product can be useful to its first customer. A marketplace may not be: demand arrives to find too little relevant supply, while supply sees too little demand to remain active. The founder therefore has two acquisition funnels, two value propositions, and a coordination problem.

Rochet and Tirole's foundational model shows why the **allocation** of prices between sides matters, not only the total fees collected. One side may need a lower price or subsidy because its participation creates more value for the other side. ([Rochet and Tirole, “Platform Competition in Two-Sided Markets”](https://onlinelibrary.wiley.com/doi/10.1162/154247603322493212))

### It changes the meaning of product-market fit

Marketplace product-market fit is not just strong demand for an app. It requires both sides to participate and enough matches to complete with acceptable speed, quality, and economics. A marketplace can have attractive buyer demand but no viable supply response, or abundant listings that never convert.

### It can produce defensibility—but does not guarantee it

Useful market density can create cross-side reinforcement: more relevant supply improves buyer outcomes, and more qualified demand improves supplier earnings. Completed transactions can also generate reviews, behavioral data, and better matching. But a large participant count is not automatically a network effect. If users can easily multi-home, transact off-platform, or obtain the same counterparties elsewhere, scale may provide little protection.

### It makes trust and payments part of the product

Marketplaces often sit close to money, identity, reputation, fulfillment, and disputes. Stripe's current marketplace documentation illustrates how payment design allocates merchant-of-record duties, processing fees, payouts, refunds, and negative-balance exposure. In a common marketplace configuration, the platform controls funds and bears its own transaction losses; those are business-model choices, not an API detail. ([Stripe Connect marketplace model](https://docs.stripe.com/connect/saas-platforms-and-marketplaces), [Stripe risk and liability guidance](https://docs.stripe.com/connect/risk-management))

### It affects the fundraising narrative

Investors usually need evidence that the company is creating a market rather than purchasing transactions with subsidies. A credible pitch separates:

- market activity from company revenue;
- total supply from available, relevant supply;
- demand sign-ups from qualified transaction intent;
- gross bookings from completed and retained transactions;
- nominal take rate from contribution after payment, support, trust, and incentive costs;
- broad platform claims from cohort-level evidence of increasing liquidity or retention.

## The marketplace mechanism: from wedge to reinforcing loop

The marketplace model works when a focused market repeatedly moves through eight linked stages.

### 1. Choose an atomic transaction

Define the smallest completed exchange that creates value and can be measured consistently. Examples include one booked appointment, one delivered order, one completed job, one rental night, or one funded invoice.

Write the transaction definition tightly enough that finance, product, and operations would count the same event. Specify whether canceled, refunded, partially fulfilled, or off-platform transactions count.

### 2. Choose a constrained initial market

Liquidity is usually local to a **market cell**, not global. A cell might be:

- category × geography;
- skill × seniority × time zone;
- origin × destination × time window;
- asset type × date range;
- buyer segment × contract size;
- clinical specialty × payer × available appointment window.

Launching ten categories and ten cities at once creates one hundred cold-start problems. A narrow wedge concentrates learning and transaction probability.

### 3. Build quality-adjusted supply

Count supply only when it can fulfill the defined transaction. A provider profile is not supply if the provider is unqualified, unavailable, too far away, at the wrong price, or unwilling to respond.

A useful supply measure is:

`Effective supply = listed supply × eligibility rate × availability rate × response rate`

This is a diagnostic identity, not an accounting formula. Its purpose is to show where nominal supply disappears before a buyer can transact.

### 4. Acquire qualified demand

Demand is not traffic. It is a buyer with a sufficiently specific need, budget, timing, and intent. Measure acquisition at the point where the marketplace has enough information to attempt a match.

Demand quality matters because low-intent requests impose cost on suppliers. If sellers repeatedly quote buyers who never transact, supplier retention can fall even while lead volume rises.

### 5. Match and convert

The matching system reduces search cost. It may use filters, ranking, recommendations, auctions, quotes, availability, or managed curation. The objective is not maximum clicks; it is a high probability of a satisfactory transaction.

Track at least:

`Match rate = matched demand opportunities ÷ qualified demand opportunities`

`Completion rate = completed transactions ÷ matched opportunities`

`Fulfillment rate = completed transactions ÷ qualified demand opportunities`

Because `fulfillment rate = match rate × completion rate`, a team can distinguish a relevance or availability problem from a checkout, cancellation, or fulfillment problem.

### 6. Complete, settle, and recover from failure

The marketplace must decide when a transaction is complete, when suppliers are paid, who bears refunds or chargebacks, and how disputes affect ratings and access. Faster payouts may improve supply retention but increase fraud or working-capital exposure. Buyer guarantees may increase conversion but become a variable loss pool.

### 7. Generate repeat behavior

Repeat transactions can lower acquisition cost and make demand more predictable. But repeat can also bypass the platform once participants know each other. The marketplace must continue adding value after the first match through scheduling, workflow, payment protection, reputation, insurance, convenience, discovery, records, or guarantees.

### 8. Monetize without damaging the market

Common marketplace revenue streams include:

- percentage commission or **take rate**;
- fixed fee per transaction;
- buyer service fee;
- supplier listing, membership, or subscription fee;
- payments or payout markup;
- promoted placement or advertising;
- logistics, insurance, verification, financing, or software services.

Etsy's 2025 Form 10-K is a useful real-world illustration. Etsy reported transaction, payments-processing, and listing fees as marketplace revenue, plus optional services such as on-site advertising and shipping labels. It defined gross merchandise sales (GMS) separately from revenue and defined revenue take rate as revenue divided by GMS. ([Etsy 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1370637/000137063726000019/etsy-20251231.htm))

The price structure should reflect the value and elasticity of each side. Charging the side that is easiest to invoice is not necessarily optimal if that side is the scarce participant whose presence creates the market.

## Key formulas and the marketplace metric tree

### Transaction volume and GMV

For a simple request-based marketplace:

`Completed transactions = qualified requests × match rate × completion rate`

`GMV = completed transactions × average transaction value`

Use **GMV** or **GMS** for the value of transactions conducted through the marketplace, using a written policy for taxes, tips, shipping, cancellations, and refunds. GMV is market activity; it is usually not company revenue.

### Revenue and take rate

`Transaction revenue = GMV × transaction take rate + fixed transaction fees`

`Total marketplace revenue = transaction revenue + subscriptions + listing fees + ads + other services - revenue refunds and credits`

`Blended take rate = total marketplace revenue ÷ GMV`

Also disclose a **transaction take rate** that excludes subscriptions, ads, and other services. Otherwise a rising blended take rate may reflect a new revenue stream rather than a higher fee on transactions.

Use a consistent numerator and denominator. If revenue includes payment fees charged on shipping but GMV excludes shipping, the ratio becomes difficult to interpret. If GMV is net of refunds while the revenue numerator is not, the ratio can rise for the wrong reason.

### Marketplace contribution economics

`Marketplace contribution = marketplace revenue - payment processing - payouts - variable support - trust and safety - unrecovered refunds and disputes - transaction incentives - variable infrastructure - transaction-linked insurance or fulfillment`

`Contribution margin = marketplace contribution ÷ marketplace revenue`

`Contribution per completed transaction = marketplace contribution ÷ completed transactions`

Define which costs are included and keep the definition stable. Payment fees may be cost of revenue, while trust and support employees may be operating expenses in statutory accounts. For internal unit economics, include costs that rise because more marketplace transactions occur, regardless of financial-statement classification.

Etsy's filing shows why this matters: its cost of revenue includes payments fees, cloud hosting and bandwidth, chargebacks, refunds it cannot recover from sellers, and third-party customer support. Those are precisely the costs a founder can miss by modeling revenue as `GMV × take rate` and stopping there. ([Etsy 2025 Form 10-K, cost of revenue](https://www.sec.gov/Archives/edgar/data/1370637/000137063726000019/etsy-20251231.htm))

### Liquidity metrics

Liquidity means that a participant with a qualified intent can reliably find an acceptable counterparty and complete an exchange. Track it by market cell and cohort using:

- match rate;
- fulfillment or booking rate;
- median and 90th-percentile time to match;
- supplier response rate and response time;
- quote-to-book rate;
- cancellation and refund rates by side and reason;
- price dispersion for comparable transactions;
- repeat transaction rate;
- supplier utilization or earnings per available hour/listing;
- demand concentration and supply concentration;
- percentage of transactions completed entirely on-platform.

A global average can hide dead zones. Show the distribution: for example, the percentage of market cells above a target fulfillment rate and the share of GMV those cells represent.

### Marketplace acquisition and retention

There are two acquisition equations:

`Demand CAC = demand acquisition spend ÷ newly activated transacting buyers`

`Supply CAC = supply acquisition and onboarding spend ÷ newly activated transacting suppliers`

Do not divide by registrations. An activated supplier completes a defined first action—such as accepting and fulfilling a transaction—within a specified time.

Measure retention separately for buyers and suppliers, but connect both to transactions:

- buyer repeat rate and purchase frequency;
- supplier active-month retention;
- supplier earnings or utilization retention;
- contribution retained by acquisition cohort;
- cross-side effects when one cohort changes.

## Simple worked example

Consider a marketplace that connects small businesses with independent equipment-repair technicians in one metro area.

### Operating funnel

In one month:

- 1,500 buyers submit qualified repair requests.
- 80% receive at least one acceptable match.
- 85% of matched requests become completed jobs.
- The average completed job value is $240.

The funnel is:

`Matched requests = 1,500 × 80% = 1,200`

`Completed jobs = 1,200 × 85% = 1,020`

`Fulfillment rate = 1,020 ÷ 1,500 = 68%`

`GMV = 1,020 × $240 = $244,800`

The 68% fulfillment rate is more decision-useful than “1,500 leads.” It shows that 480 qualified buyers did not complete a transaction.

### Revenue

Assume the marketplace charges technicians 12% and buyers 3%, for a 15% transaction take rate. It also earns $99 monthly subscriptions from 40 technician businesses.

`Transaction revenue = $244,800 × 15% = $36,720`

`Subscription revenue = 40 × $99 = $3,960`

`Total marketplace revenue = $36,720 + $3,960 = $40,680`

`Blended take rate = $40,680 ÷ $244,800 = 16.6%`

The operating dashboard should show both 15.0% transaction take rate and 16.6% blended take rate. The second is not evidence that transaction pricing increased; it includes subscriptions.

### Contribution economics

Assume these monthly transaction-variable costs:

| Cost | Assumption | Amount |
| --- | ---: | ---: |
| Payment processing | 2.9% of GMV + $0.30 per completed job | $7,405.20 |
| Buyer and technician support | $3.00 per completed job | $3,060.00 |
| Verification and trust operations | $1.25 per completed job | $1,275.00 |
| Unrecovered refunds, disputes, and guarantee losses | 1.0% of GMV | $2,448.00 |
| Transaction incentives | Monthly total | $4,000.00 |
| Variable hosting and messaging | $0.40 per completed job | $408.00 |
| **Total variable marketplace cost** |  | **$18,596.20** |

Therefore:

`Marketplace contribution = $40,680 - $18,596.20 = $22,083.80`

`Contribution margin = $22,083.80 ÷ $40,680 = 54.3%`

`Contribution per completed job = $22,083.80 ÷ 1,020 = $21.65`

This marketplace has a 15% transaction take rate but retains only 9.0% of GMV as contribution:

`Contribution ÷ GMV = $22,083.80 ÷ $244,800 = 9.0%`

### Trust-loss stress test

Now assume a fraud and quality problem raises unrecovered losses from 1% to 5% of GMV, support from $3 to $7 per completed job, and transaction incentives from $4,000 to $8,000. With volume and revenue unchanged:

- unrecovered losses rise to $12,240;
- support rises to $7,140;
- incentives rise to $8,000;
- total variable marketplace cost rises to $36,468.20;
- marketplace contribution falls to $4,211.80;
- contribution margin falls to 10.4%.

The example shows why trust is an economic input. GMV, completion count, and take rate can look stable while contribution collapses.

### What the team should investigate next

The 32% unfulfilled demand is the largest operating gap. The team should split it into:

- no relevant technician available;
- technician did not respond;
- buyer rejected price or timing;
- match accepted but canceled;
- payment failed;
- job moved off-platform;
- quality or eligibility rule blocked the match.

Each cause implies a different product, supply, pricing, or policy response. “Acquire more users” is not a diagnosis.

## How investors evaluate a marketplace

### Is the market actually liquid?

Investors will often request cohort and market-cell data, not only consolidated growth. They want to see whether a buyer can reliably complete a transaction and whether qualified suppliers earn enough to remain available.

### Is there evidence of a reinforcing loop?

Evidence can include:

- denser supply leading to higher fulfillment and buyer repeat;
- more qualified demand leading to higher supplier utilization and retention;
- more transactions improving matching, trust, or conversion;
- older cells requiring less incentive spend for the same service level.

Correlation is not proof. A third variable—brand spend, seasonality, or manual operations—may drive both sides.

### Are unit economics real?

Investors may reconstruct contribution from payment statements, support cost, incentives, refunds, guarantees, insurance, and fulfillment. A marketplace that calls incentives “growth investment” forever may be hiding the price required to clear the market.

### Does the platform continue adding value?

If participants can exchange contact details and reproduce the transaction cheaply, take-rate revenue is fragile. The investor question is not merely, “Can users go off-platform?” It is, “What valuable workflow, protection, reputation, or demand access do they lose by leaving?”

### What is the operator's control and liability?

Greater control can improve consistency, but it can also add cost or move the model toward retail, managed service, or employer-like risk. Investors and accountants will examine contractual rights and actual operations, not the marketplace label.

### Is GMV being confused with revenue?

Under U.S. GAAP principal-versus-agent guidance, an entity generally reports gross consideration as a principal when it controls the specified good or service before transfer, and reports its fee or commission as an agent when it arranges for another party to provide it. The conclusion depends on control and the specified promise, not on which number makes the company look larger. ([FASB ASU 2016-08, Topic 606](https://storage.fasb.org/ASU%202016-08.pdf))

## Common mistakes and misinterpretations

### Counting users instead of market outcomes

Downloads, sign-ups, providers, and listings are inputs. The outcome is a completed, satisfactory interaction. Always connect participant counts to availability, transactions, and retention.

### Treating all supply as interchangeable

One thousand providers in the wrong category, geography, price band, credential set, or time window do not make a market liquid. Use effective supply and market cells.

### Reporting only blended averages

Overall fulfillment can rise because volume shifts toward an already-dense city while new cities fail. Report comparable cohorts and the distribution of cell-level outcomes.

### Confusing GMV with revenue or cash

GMV is the value exchanged in the market. Revenue is the amount the company earns under its contracts and accounting policy. Cash held before supplier payout may be restricted or payable to others. Present all three distinctly.

## When this breaks: limitations and failure modes

### The market is too thin or infrequent

Rare transactions, highly specific needs, and fragmented geography can make it uneconomic to maintain relevant supply. Human brokerage may remain necessary, turning the business into a service with software support.

### Quality cannot be assessed before harm occurs

For medical, financial, childcare, infrastructure, or other high-stakes services, reviews may be slow, biased, or inadequate. Verification, supervision, insurance, and remediation can overwhelm the take rate.

### Adverse selection dominates

If the best buyers and suppliers can transact through reputation or direct channels, the marketplace may retain disproportionate fraud, low quality, or price-sensitive participants. Higher fees or stricter rules can accelerate that selection.

### Participants multi-home and switching is easy

Marketplaces often compete for the same supply and demand. If offers are portable and prices transparent, participants can compare platforms or route around them. Scale alone will not prevent this.

### The platform does not own a continuing workflow

A one-time match is vulnerable to disintermediation. If the second transaction gains little from platform payment, scheduling, protection, records, reputation, or demand generation, recurring take-rate revenue may not be durable.

### Trust costs rise faster than revenue

Fraudsters adapt, higher transaction values increase expected loss, and global expansion adds language, verification, and support complexity. The worked example showed stable GMV with contribution margin collapsing from 54.3% to 10.4% under a trust-loss shock.

### Local liquidity does not generalize

Success in one city, category, or customer segment may depend on specific supply economics, regulation, or buying behavior. Treat expansion as a new-market test, not a copy-and-paste rollout.

### The fee ceiling is below the cost floor

If participants can transact elsewhere cheaply, the marketplace may be unable to charge enough to cover payments, support, verification, losses, insurance, and acquisition. A large GMV business can remain structurally uneconomic.

### Governance creates conflicts

When the operator ranks participants and also sells its own products or services, it may have an incentive to favor itself. DOJ guidance specifically recognizes the conflict that can arise when a platform operator is also a participant. This can damage trust and attract competition scrutiny. ([DOJ Guideline 9](https://www.justice.gov/atr/merger-guidelines/applying-merger-guidelines/guideline-9))

### Regulation changes the operating system

Marketplace obligations are not limited to terms of service. In the United States, the INFORM Consumers Act requires covered consumer-product marketplaces to collect, verify, and in some cases disclose information about high-volume third-party sellers, maintain reporting mechanisms, and suspend sellers that fail required compliance steps. ([FTC INFORM Consumers Act guidance](https://www.ftc.gov/business-guidance/resources/what-third-party-sellers-need-know-about-inform-consumers-act))

In the European Union, the Digital Services Act includes trader-traceability and interface-design obligations for covered platforms that let consumers contract with traders, subject to scope and small-business provisions. It also requires action when certain seller information is unreliable and obligations relating to illegal products or services. ([EU Digital Services Act, Articles 29–32](https://eur-lex.europa.eu/eli/reg/2022/2065))

Employment classification, licensing, tax, payments, sanctions, consumer protection, privacy, product safety, and insurance may also apply based on the transaction and jurisdictions. Legal design should happen before geographic or category expansion, not after volume arrives.

### Accounting and metric definitions drift

As the model adds subscriptions, payments, ads, logistics, or first-party inventory, one blended take rate becomes less informative. Revenue may be gross for some promises and net for others. Keep a metric dictionary and reconcile operating metrics to financial statements.

## Founder decision checklist

Before committing to a marketplace model, answer:

- What are the distinct sides?
- What is the atomic transaction?
- Which terms do participants control, and which does the platform control?
- What is the first market cell?
- Which side is constrained today?
- What counts as qualified demand and effective supply?
- What match, completion, and repeat levels indicate liquidity?
- Why will participants remain on-platform after meeting?
- What is the fee structure on each side?
- Who is merchant of record and who controls funds?
- Who bears refunds, fraud, guarantees, and negative balances?
- What is contribution per completed transaction after all variable marketplace costs?
- How much demand CAC and supply CAC is required?
- Which trust controls are necessary before launch?
- Which regulatory obligations change onboarding, listings, payment, or support?
- What cohort evidence would demonstrate a reinforcing loop?
- Under what conditions would a reseller, SaaS, lead-generation, or managed-service model work better?

If the answers depend on “scale will fix it,” the marketplace mechanism is incomplete.

## Related concepts and internal-link suggestions

- [Business Models](/wiki/business-models) — use as the parent hub and compare marketplace, subscription, reseller, and service structures.
- [Two-Sided Markets](/wiki/economics-for-founders/two-sided-markets) — explain cross-side effects, price allocation, and platform competition.
- [Transaction-Based Pricing](/wiki/pricing/models-and-metering/transaction-based-pricing) — connect take rates and per-transaction fees to the value event.
- [Pricing Metric (Value Metric)](/wiki/pricing/models-and-metering/pricing-metric-value-metric) — choose a measurable unit that tracks exchange value.
- [Subscription Model](/wiki/pricing/models-and-metering/subscription-model) — distinguish supplier subscriptions from transaction monetization.
- [Managed Services](/wiki/business-models/managed-services) — compare independent-supplier governance with operator-controlled delivery.
- [Product-Market Fit](/wiki/go-to-market/product-market-fit) — extend product-market fit to both sides and the transaction.
- [Network Effects](/wiki/economics-for-founders/network-effects) — test whether participation actually improves value for others.
- [Switching Costs and Lock-In](/wiki/economics-for-founders/switching-costs) — analyze multi-homing, portability, and off-platform leakage.
- [Contribution Margin](/wiki/unit-economics/contribution-margin) — model the costs hidden beneath the headline take rate.
- [Customer Acquisition Cost](/wiki/unit-economics/customer-acquisition-cost) — calculate demand and supply acquisition separately.

## Sources used

- Andrei Hagiu and Julian Wright, [*Multi-Sided Platforms*](https://www.hbs.edu/ris/Publication%20Files/15-037_cb5afe51-6150-4be9-ace2-39c6a8ace6d4.pdf), Harvard Business School Working Paper 15-037, 2015.
- Jean-Charles Rochet and Jean Tirole, [“Platform Competition in Two-Sided Markets”](https://onlinelibrary.wiley.com/doi/10.1162/154247603322493212), *Journal of the European Economic Association*, 2003.
- U.S. Department of Justice and Federal Trade Commission, [2023 Merger Guidelines, Guideline 9](https://www.justice.gov/atr/merger-guidelines/applying-merger-guidelines/guideline-9).
- Etsy, Inc., [2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1370637/000137063726000019/etsy-20251231.htm), filed February 19, 2026.
- Financial Accounting Standards Board, [ASU 2016-08: Principal versus Agent Considerations](https://storage.fasb.org/ASU%202016-08.pdf), Topic 606.
- Stripe, [Introduction to SaaS platforms and marketplaces with Connect](https://docs.stripe.com/connect/saas-platforms-and-marketplaces) and [Risk and liability management](https://docs.stripe.com/connect/risk-management), current documentation accessed July 29, 2026.
- U.S. Federal Trade Commission, [INFORM Consumers Act guidance for third-party sellers and marketplaces](https://www.ftc.gov/business-guidance/resources/what-third-party-sellers-need-know-about-inform-consumers-act), current guidance accessed July 29, 2026.
- European Union, [Regulation (EU) 2022/2065, Digital Services Act](https://eur-lex.europa.eu/eli/reg/2022/2065), especially Articles 29–32.

---

## Recommended internal links for the editor

**Highest priority:**

1. `/wiki/economics-for-founders/two-sided-markets` — anchor: “two-sided markets” or “cross-side effects.”
2. `/wiki/pricing/models-and-metering/transaction-based-pricing` — anchor: “transaction-based pricing” or “take rate.”
3. `/wiki/pricing/models-and-metering/pricing-metric-value-metric` — anchor: “pricing metric” or “atomic transaction.”
4. `/wiki/business-models/managed-services` — anchor: “managed service” when discussing operator control.
5. `/wiki/pricing/models-and-metering/subscription-model` — anchor: “supplier subscription” or “subscription model.”

**Additional related pages:**

6. `/wiki/go-to-market/product-market-fit` — anchor: “marketplace product-market fit.”
7. `/wiki/economics-for-founders/network-effects` — anchor: “network effects.”
8. `/wiki/economics-for-founders/switching-costs` — anchor: “multi-homing” or “switching costs.”
9. `/wiki/unit-economics/contribution-margin` — anchor: “contribution margin.”
10. `/wiki/unit-economics/customer-acquisition-cost` — anchor: “demand CAC” and “supply CAC.”
