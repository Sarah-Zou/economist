---
title: "Marketplace Business Model: Liquidity, Take Rate, and Unit Economics"
metaTitle: "Marketplace Business Model: Founder Guide"
metaDescription: "Learn how marketplace models create liquidity, set take rates, measure unit economics, manage trust and payments, and recognize when the model breaks."
oneLiner: "A marketplace is a multi-sided business that lets independent participants find, evaluate, and transact with one another while the operator supplies the rules, trust, and transaction infrastructure."
prereqs: ["Two-Sided Markets", "Transaction-Based Pricing", "Pricing Metric (Value Metric)"]
tags: ["marketplace", "marketplace business model", "two-sided marketplace", "liquidity", "take rate", "GMV", "network effects", "unit economics", "platform", "trust and safety"]
readingTime: 20
lastUpdated: "2026-07-30"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/business-models/marketplace-model"
status: "published"
publishedAt: "2026-07-30"
---

<!--
Links used on this page whose target pages do not exist yet:
- /wiki/economics-for-founders/network-effects (Network Effects)
- /wiki/economics-for-founders/switching-costs (Switching Costs and Lock-In)
- /wiki/unit-economics/contribution-margin (Contribution Margin)
- /wiki/unit-economics/customer-acquisition-cost (Customer Acquisition Cost)
All other internal links verified against content/wiki/concepts as of 2026-07-30.
Note: pricing pages route under /wiki/pricing/<cluster>/<slug>; new clusters under /wiki/<cluster>/<slug>.
-->

## Snapshot (TL;DR)

**What it is:** A marketplace lets two or more independent participant groups — usually buyers and sellers, or demand and supply — find and transact with one another. The operator does not merely introduce leads. It designs the market: eligibility, search, ranking, pricing constraints, payment flows, reviews, dispute rules, guarantees, and enforcement.

**The defining economic object:** A completed, value-creating interaction between the sides. Registered users, listings, and downloads matter only insofar as they explain whether the market reliably produces those interactions.

**Core operating funnel:**

`qualified demand → relevant supply → match → completed transaction → satisfactory outcome → repeat transaction`

**Core formulas:**

`Completed transactions = qualified demand × match rate × completion rate`

`GMV = completed transactions × average transaction value`

`Marketplace revenue = transaction fees + fixed fees + subscriptions + value-added services − refunds and credits`

`Contribution = marketplace revenue − transaction-variable marketplace costs`

**Founder rule:** Build density before breadth. A marketplace with 1,000 relevant providers available for a specific customer need, place, and time can be liquid; a marketplace with a million registered providers who are unavailable or irrelevant can be empty.

## What is a marketplace business model?

A **marketplace business model** is a type of multi-sided platform that enables independent participants to make direct exchanges while the operator provides the infrastructure and governance that make those exchanges easier, safer, or more reliable.

"Direct" does not mean the operator is passive. It means the participating sides retain meaningful control over the exchange — the seller decides what to offer, a provider performs the work, the buyer chooses among independent suppliers. Hagiu and Wright distinguish multi-sided platforms from resellers and vertically integrated firms using two features: the platform enables direct interactions between distinct sides, and each side affiliates with the platform. Critically, they treat control over price, quality, and delivery as a **spectrum**, so real businesses can sit between a pure marketplace and a reseller. ([Hagiu and Wright, *Multi-Sided Platforms*](https://www.hbs.edu/ris/Publication%20Files/15-037_cb5afe51-6150-4be9-ace2-39c6a8ace6d4.pdf))

A practical marketplace performs five jobs:

1. **Aggregate:** bring fragmented demand and supply into one discoverable place.
2. **Match:** help each side find a relevant counterparty at an acceptable time, price, and quality.
3. **Reduce transaction costs:** standardize listings, availability, quoting, contracting, payment, and records.
4. **Create trust:** verify participants, surface reputation, prevent fraud, resolve disputes, enforce rules.
5. **Govern:** decide who may participate, how offers rank, what conduct is allowed, and how fees and risks are allocated.

The joint DOJ/FTC 2023 Merger Guidelines describe platforms the same way — connecting multiple participant groups, controlling access, and influencing how interactions occur — and note that value can depend on participation on the same side or the other side, which is the basis of direct and indirect network effects. ([2023 Merger Guidelines, Guideline 9](https://www.justice.gov/atr/merger-guidelines/applying-merger-guidelines/guideline-9))

### The marketplace boundary test

Before calling a company a marketplace, answer:

- Are there at least two distinct participant groups, and does each obtain value from access to the other?
- Does the platform enable an actual interaction or transaction, not just an introduction?
- Does the provider or seller remain meaningfully responsible for the offer or fulfillment?
- Does the platform govern access, discovery, trust, or transaction flow?
- Can the operator observe enough of the interaction to measure market health and monetize it?

If most answers are no, the business may be software, lead generation, a reseller, an agency, or a [managed service](/wiki/business-models/managed-services) instead.

### Marketplace versus adjacent business models

| Model | Who controls the offer and fulfillment? | What the customer buys from the operator | Typical revenue | Primary risk |
| --- | --- | --- | --- | --- |
| Marketplace | Independent provider retains meaningful control; platform sets market rules | Access to and transaction with third-party supply | Take rate, fixed transaction fee, listing fee, subscription, ads, services | Liquidity, trust, leakage, payment and regulatory exposure |
| Retailer or reseller | Operator purchases, prices, and resells inventory or capacity | Product or service from the operator | Gross selling price less cost of goods | Inventory, pricing, obsolescence, fulfillment |
| Lead-generation site | Provider controls fulfillment; lead site may not observe or govern the transaction | Contact or prospect introduction | Cost per lead, advertising, referral fee | Lead quality and attribution |
| Vertical SaaS platform | Business customer sells to its own customer and is usually merchant of record | Software and workflow | [Subscription](/wiki/pricing/models-and-metering/subscription-model), usage, payments revenue share | Retention, adoption, software margin |
| [Managed service](/wiki/business-models/managed-services) or agency | Operator hires, assigns, or tightly manages delivery | An outcome or service from the operator | Project, retainer, usage, outcome fee | Labor capacity, service quality, utilization |

The categories overlap. A company can run a marketplace in one workflow, sell first-party inventory in another, and charge suppliers subscriptions. That hybridity is not a problem, but model each revenue stream, control right, and cost pool separately.

## Why does the marketplace model matter to founders?

**It scales variety without owning every unit of supply.** Independent suppliers contribute inventory, time, expertise, or assets, so selection can expand faster than for a company that must buy every item or employ every provider. The tradeoff is reduced control: supplier quality, availability, pricing, and behavior must be shaped through product design, incentives, contracts, and enforcement.

**It creates a different growth problem.** A conventional product can be useful to its first customer. A marketplace may not be — demand arrives to find too little relevant supply, while supply sees too little demand to stay active. You have two acquisition funnels, two value propositions, and a coordination problem. Rochet and Tirole's foundational model shows why the **allocation** of price between sides matters, not only total fees collected: one side may need a lower price or a subsidy because its participation creates more value for the other side. ([Rochet and Tirole, "Platform Competition in Two-Sided Markets"](https://onlinelibrary.wiley.com/doi/abs/10.1162/154247603322493212))

**It changes the meaning of product-market fit.** Marketplace [product-market fit](/wiki/go-to-market/product-market-fit) requires both sides to participate and enough matches to complete with acceptable speed, quality, and economics. A marketplace can have attractive buyer demand and no viable supply response, or abundant listings that never convert.

**It can produce defensibility — but does not guarantee it.** Density can create cross-side reinforcement, and completed transactions generate reviews and matching data. But a large participant count is not automatically a [network effect](/wiki/economics-for-founders/two-sided-markets). If users can easily multi-home, transact off-platform, or find the same counterparties elsewhere, scale provides little protection.

**It makes trust and payments part of the product.** Marketplaces sit close to money, identity, reputation, fulfillment, and disputes. Payment design allocates merchant-of-record duties, processing fees, payout timing, refunds, and negative-balance exposure — business-model choices, not API details. ([Stripe, Risk and liability management with Connect](https://docs.stripe.com/connect/risk-management))

**It shapes the fundraising narrative.** Investors need evidence you are creating a market rather than purchasing transactions with subsidies. A credible pitch separates market activity from company revenue, total supply from available relevant supply, sign-ups from qualified intent, gross bookings from completed and retained transactions, and nominal take rate from contribution after payment, support, trust, and incentive costs.

## How does a marketplace go from wedge to reinforcing loop?

### 1. Choose an atomic transaction

Define the smallest completed exchange that creates value and can be measured consistently — one booked appointment, one delivered order, one completed job, one rental night, one funded invoice. Write it tightly enough that finance, product, and operations count the same event, and specify whether canceled, refunded, partially fulfilled, or off-platform transactions count.

### 2. Choose a constrained initial market

Liquidity is local to a **market cell**, not global: category × geography, skill × seniority × time zone, origin × destination × time window, asset type × date range, or buyer segment × contract size. Launching ten categories in ten cities creates one hundred cold-start problems.

### 3. Build quality-adjusted supply

Count supply only when it can fulfill the defined transaction. A provider profile is not supply if the provider is unqualified, unavailable, too far away, at the wrong price, or unwilling to respond.

`Effective supply = listed supply × eligibility rate × availability rate × response rate`

This is a diagnostic identity, not an accounting formula. Its purpose is to show where nominal supply disappears before a buyer can transact. Treat the rates as roughly independent only if you have checked that they are — availability and response are often correlated for the same provider, so the product can understate true effective supply.

### 4. Acquire qualified demand

Demand is not traffic. It is a buyer with a specific need, budget, timing, and intent. Measure acquisition at the point where the marketplace has enough information to attempt a match. Low-intent requests impose cost on suppliers: if sellers repeatedly quote buyers who never transact, supplier retention can fall even while lead volume rises.

### 5. Match and convert

The matching system reduces search cost through filters, ranking, recommendations, auctions, quotes, availability, or curation. The objective is not maximum clicks; it is a high probability of a satisfactory transaction.

`Match rate = matched demand opportunities ÷ qualified demand opportunities`

`Completion rate = completed transactions ÷ matched opportunities`

`Fulfillment rate = completed transactions ÷ qualified demand opportunities`

Because `fulfillment rate = match rate × completion rate`, you can separate a relevance or availability problem from a checkout, cancellation, or fulfillment problem.

### 6. Complete, settle, and recover from failure

Decide when a transaction is complete, when suppliers are paid, who bears refunds and chargebacks, and how disputes affect ratings and access. Faster payouts improve supply retention but increase fraud and working-capital exposure. Buyer guarantees increase conversion but become a variable loss pool.

### 7. Generate repeat behavior

Repeat transactions lower acquisition cost and make demand predictable — but repeat can also bypass the platform once participants know each other. The marketplace must keep adding value after the first match through scheduling, workflow, payment protection, reputation, insurance, discovery, records, or guarantees.

### 8. Monetize without damaging the market

Common revenue streams: percentage commission (**take rate**), fixed fee per transaction, buyer service fee, supplier listing or subscription fee, payments markup, promoted placement or advertising, and logistics, insurance, verification, or financing services.

Etsy is a useful public illustration. In fiscal 2025 it reported $11,916.9M of GMS and $2,883.5M of revenue — a 24.2% revenue take rate, up 190 basis points from 22.3% in 2024. But $876.3M of that revenue (30.4%) was *services* revenue such as on-site ads and shipping labels, growing 11.3% year over year, while marketplace revenue actually declined 0.7%. ([Etsy Q4/FY2025 results](https://investors.etsy.com/news-events/press-releases/detail/218/etsy-inc-reports-fourth-quarter-and-full-year-2025-results)) The headline take rate rose largely because a non-transaction revenue stream grew — exactly the confound discussed below.

Price structure should reflect the value and elasticity of each side. Charging whichever side is easiest to invoice is not optimal if that side is the scarce participant whose presence creates the market. See [transaction-based pricing](/wiki/pricing/models-and-metering/transaction-based-pricing) and [choosing a pricing metric](/wiki/pricing/models-and-metering/pricing-metric-value-metric).

## Key Facts

- **Take rate is revenue ÷ GMV, and it is not one number.** Etsy defines revenue take rate as revenue divided by GMS and reported **24.2% for fiscal 2025** on $11,916.9M of GMS — up from 22.3% in 2024, with **30.4% of revenue coming from services rather than marketplace fees**. ([Etsy Q4/FY2025 results](https://investors.etsy.com/news-events/press-releases/detail/218/etsy-inc-reports-fourth-quarter-and-full-year-2025-results))
- **A marketplace's payment stack does not absorb its risk.** Stripe's Connect documentation states that a platform is **always responsible for its own negative balances**, and that platforms using indirect charges — the typical marketplace configuration — **should assign connected-account negative-balance responsibility to the platform**. ([Stripe, Risk and liability management with Connect](https://docs.stripe.com/connect/risk-management))
- **U.S. marketplaces face hard verification deadlines.** The INFORM Consumers Act defines a high-volume third-party seller as one with **200+ discrete sales and $5,000+ in gross revenues** in any 12-month period during the prior 24 months, and requires marketplaces to collect that seller's bank, contact, and tax information **within 10 days** of qualification, verify it **within 10 days** of receipt, and re-verify **annually**. ([FTC INFORM Consumers Act guidance](https://www.ftc.gov/business-guidance/resources/what-third-party-sellers-need-know-about-inform-consumers-act))
- **EU trader-traceability duties exempt only the smallest operators.** DSA Articles 29–32 impose trader traceability, compliance-by-design, and information duties on platforms allowing consumer–trader contracts, with Article 29 excluding micro enterprises (**<10 employees and <€2M turnover**) and small enterprises (**<50 employees and <€10M turnover**). ([Regulation (EU) 2022/2065](https://www.eu-digital-services-act.com/Digital_Services_Act_Articles.html))
- **Gross versus net reporting turns on control, not optics.** Under Topic 606 as clarified by ASU 2016-08, an entity reports gross consideration as **principal** when it controls the specified good or service before transfer and its **fee or commission** as agent when it arranges for another party to provide it — assessed separately for each specified good or service in a contract. ([FASB ASU 2016-08](https://storage.fasb.org/ASU%202016-08.pdf))

## What formulas and metrics should a marketplace track?

### Transaction volume and GMV

`Completed transactions = qualified requests × match rate × completion rate`

`GMV = completed transactions × average transaction value`

Use **GMV** or **GMS** for the value of transactions conducted through the marketplace, with a written policy for taxes, tips, shipping, cancellations, and refunds. GMV is market activity; it is usually not company revenue.

### Revenue and take rate

`Transaction revenue = GMV × transaction take rate + fixed transaction fees`

`Total marketplace revenue = transaction revenue + subscriptions + listing fees + ads + other services − refunds and credits`

`Blended take rate = total marketplace revenue ÷ GMV`

Always disclose a **transaction take rate** that excludes subscriptions, ads, and services alongside the blended figure. Otherwise a rising blended take rate may reflect a new revenue stream rather than higher fees on transactions — the Etsy pattern above.

Keep the numerator and denominator consistent. If revenue includes payment fees charged on shipping but GMV excludes shipping, or GMV is net of refunds while revenue is not, the ratio can move for the wrong reason.

### Contribution economics

`Marketplace contribution = marketplace revenue − payment processing − variable support − trust and safety − unrecovered refunds and disputes − transaction incentives − variable infrastructure − transaction-linked insurance or fulfillment`

`Contribution margin = marketplace contribution ÷ marketplace revenue`

`Contribution per completed transaction = marketplace contribution ÷ completed transactions`

Define which costs are included and keep the definition stable. Payment fees may sit in cost of revenue while trust and support staff sit in operating expenses; for internal unit economics, include every cost that rises because more transactions occur, regardless of statement classification. Etsy's cost of revenue — $817.8M in 2025 against $2,883.5M of revenue — includes payments fees, hosting and bandwidth, chargebacks, refunds it cannot recover from sellers, and third-party support. ([Etsy 2025 Form 10-K](https://investors.etsy.com/sec-filings/all-sec-filings/content/0001370637-26-000019/etsy-20251231.htm)) Those are precisely the costs a founder misses by modeling revenue as `GMV × take rate` and stopping there. Track **contribution margin** explicitly.

### Liquidity metrics

Liquidity means a participant with qualified intent can reliably find an acceptable counterparty and complete an exchange. Track by market cell and cohort:

- match rate, fulfillment rate, and cancellation rate;
- median and 90th-percentile time to match;
- supplier response rate and quote-to-book rate;
- repeat transaction rate and supplier earnings per available hour or listing;
- share of transactions completed entirely on-platform.

A global average hides dead zones. Show the distribution — the percentage of market cells above a target fulfillment rate, and the share of GMV those cells represent.

### Two acquisition equations

`Demand CAC = demand acquisition spend ÷ newly activated transacting buyers`

`Supply CAC = supply acquisition and onboarding spend ÷ newly activated transacting suppliers`

Do not divide by registrations. An activated supplier completes a defined first action — accepting and fulfilling a transaction — within a specified window. Measure retention separately for buyers and suppliers, but connect both to transactions. Track **customer acquisition cost** by side.

## Worked example: an equipment-repair marketplace

A marketplace connects small businesses with independent equipment-repair technicians in one metro area. In one month: 1,500 buyers submit qualified repair requests, 80% receive at least one acceptable match, 85% of matched requests become completed jobs, and the average completed job is $240.

`Matched requests = 1,500 × 80% = 1,200`

`Completed jobs = 1,200 × 85% = 1,020`

`Fulfillment rate = 1,020 ÷ 1,500 = 68%`

`GMV = 1,020 × $240 = $244,800`

The 68% fulfillment rate is more decision-useful than "1,500 leads." It shows 480 qualified buyers did not transact.

**Revenue.** The marketplace charges technicians 12% and buyers 3% (a 15% transaction take rate) and collects $99/month from 40 technician businesses.

`Transaction revenue = $244,800 × 15% = $36,720`

`Subscription revenue = 40 × $99 = $3,960`

`Total marketplace revenue = $40,680`

`Blended take rate = $40,680 ÷ $244,800 = 16.6%`

The dashboard should show both 15.0% transaction and 16.6% blended. The second is not evidence that transaction pricing increased.

**Contribution.**

| Cost | Assumption | Amount |
| --- | ---: | ---: |
| Payment processing | 2.9% of GMV + $0.30/job | $7,405.20 |
| Buyer and technician support | $3.00/job | $3,060.00 |
| Verification and trust operations | $1.25/job | $1,275.00 |
| Unrecovered refunds, disputes, guarantee losses | 1.0% of GMV | $2,448.00 |
| Transaction incentives | Monthly total | $4,000.00 |
| Variable hosting and messaging | $0.40/job | $408.00 |
| **Total variable marketplace cost** |  | **$18,596.20** |

`Marketplace contribution = $40,680 − $18,596.20 = $22,083.80`

`Contribution margin = 54.3%`  ·  `Contribution per job = $21.65`  ·  `Contribution ÷ GMV = 9.0%`

The marketplace charges a 15% transaction take rate but retains only 9.0% of GMV as contribution.

**Trust-loss stress test.** Hold volume and revenue constant and let a fraud and quality problem raise unrecovered losses from 1% to 5% of GMV ($12,240), support from $3 to $7 per job ($7,140), and incentives from $4,000 to $8,000. Total variable cost rises to $36,468.20, contribution falls to $4,211.80, and contribution margin collapses from **54.3% to 10.4%**. GMV, completion count, and take rate all look stable while the economics disappear.

Treat both scenarios as illustrations of *structure*, not benchmarks. The percentages depend entirely on the assumed cost rates, and a single month of 1,020 jobs is far too small a sample for the rates themselves to be stable — real cohorts show wide variance in dispute and cancellation rates.

**What the team should investigate next.** The 32% unfulfilled demand is the largest operating gap. Split it into: no relevant technician available; technician did not respond; buyer rejected price or timing; match accepted but canceled; and job moved off-platform. Each cause implies a different product, supply, pricing, or policy response. "Acquire more users" is not a diagnosis.

## How do founders apply the model in practice?

### Design the initial wedge

Choose a market cell where demand has a painful recurring coordination problem, supply is fragmented and reachable, the transaction is valuable enough to fund trust and payment costs, quality can be screened or signaled, and the platform can add value after the first introduction. A wedge is not simply a small [TAM](/wiki/go-to-market/tam-sam-som) — it is a place where the marketplace can become meaningfully more liquid than the alternatives.

### Sequence go-to-market around the constrained side

If qualified supply is scarce, demand marketing worsens the experience. If demand is scarce, onboarding more suppliers reduces provider earnings and response rates. A workable sequence: manually recruit enough relevant supply for one cell → generate a controlled amount of qualified demand → concierge-match to learn failure reasons → standardize the repeated workflow → automate only after exceptions are understood → expand to adjacent cells against explicit entry thresholds.

### Set marketplace pricing

Start with four questions: which side receives the more measurable economic value; which side is scarcer or more price-sensitive; which side creates more value for the other by joining; and which costs and liabilities the platform assumes per transaction.

Then test fee **allocation**, not just fee level. A buyer fee reduces checkout conversion; a seller fee raises offered prices, reduces availability, or increases leakage. Subscriptions work for high-frequency suppliers but deter long-tail supply. Listing fees screen low-intent inventory but shrink variety. Treat pricing experiments as market experiments: measure both sides, completed volume, repeat, leakage, and contribution — not only revenue per transaction.

### Design payments and the merchant model

Map the flow of funds before implementation. Who is the seller to the buyer? Who sets price and terms? Who is merchant of record? Who collects identity and tax information? Who pays payment and payout fees? Who bears refunds, disputes, fraud, and negative balances? When is payout released? Which jurisdiction's tax, licensing, employment, insurance, and consumer rules apply?

Stripe's documentation makes the dependency explicit: charge type and negative-balance responsibility determine who responds to a dispute and which account is debited for the chargeback and fees, and platforms using indirect charges should take negative-balance responsibility themselves. ([Stripe, Risk and liability management with Connect](https://docs.stripe.com/connect/risk-management)) A payment provider supplies infrastructure; it does not make the commercial and legal allocation decisions disappear.

### Plan trust and safety proportionally

Match controls to expected harm: identity and business verification; credential, license, or insurance checks; listing review; device, payment, and behavioral fraud signals; transaction holds or rolling reserves; reviews tied to verified transactions; and dispute intake with evidence, appeal, and enforcement. Every control creates friction — measure false positives, onboarding loss, appeal outcomes, and time to resolution alongside prevented loss.

### Report in three dashboard layers

| Layer | What it shows |
| --- | --- |
| Market health | Qualified demand, effective supply, match/completion/cancellation/repeat rates, time to match, cell-level coverage and concentration |
| Economics | GMV, transaction vs. non-transaction revenue, transaction and blended take rates, variable cost by driver, contribution per transaction and per cell, demand and supply CAC with payback |
| Trust and governance | Dispute, refund, chargeback, fraud, and incident rates; verification and enforcement outcomes; support contact rates; off-platform leakage; ranking or access exceptions |

### Use the model in the pitch

A strong marketplace traction slide shows the atomic transaction and initial cell; qualified demand, effective supply, and completed transactions; match rate, completion rate, and median time to match; buyer repeat and supplier active retention; GMV, transaction revenue, take rate, and contribution; and evidence that liquidity or economics improve for mature cohorts. A graph of registered users says almost nothing about whether a market exists.

## How do investors evaluate a marketplace?

**Is the market actually liquid?** Investors request cohort and market-cell data, not consolidated growth. They want to see that a buyer can reliably complete a transaction and that qualified suppliers earn enough to stay available.

**Is there evidence of a reinforcing loop?** Denser supply raising fulfillment and buyer repeat; more qualified demand raising supplier utilization and retention; older cells needing less incentive spend for the same service level. Correlation is not proof — brand spend, seasonality, or manual operations may drive both sides.

**Are the unit economics real?** Investors reconstruct contribution from payment statements, support cost, incentives, refunds, guarantees, insurance, and fulfillment. A marketplace that calls incentives "growth investment" forever may be hiding the price required to clear the market.

**Does the platform keep adding value?** The question is not "can users go off-platform" but "what workflow, protection, reputation, or demand access do they lose by leaving?" Evaluate **switching costs and lock-in** directly.

**Is GMV being confused with revenue?** Under Topic 606, gross versus net presentation turns on whether the entity controls the specified good or service before transfer, not on which number looks larger. ([FASB ASU 2016-08](https://storage.fasb.org/ASU%202016-08.pdf))

## What are the common mistakes?

- **Counting users instead of market outcomes.** Downloads, sign-ups, and listings are inputs; the outcome is a completed, satisfactory interaction. Always connect participant counts to availability, transactions, and retention.
- **Treating all supply as interchangeable.** A thousand providers in the wrong category, geography, price band, or time window do not make a market liquid. Use effective supply and market cells.
- **Reporting only blended averages.** Overall fulfillment can rise because volume shifts toward an already-dense city while new cities fail. Report cohorts and the distribution of cell-level outcomes.
- **Confusing GMV with revenue or cash.** GMV is value exchanged in the market; revenue is what the company earns under its contracts and accounting policy; cash held before payout may be payable to others. Present all three distinctly.
- **Calling subsidies network effects.** Discounts can coordinate a cold start, but volume that disappears when incentives stop is not an organic loop. Show contribution and retention after normalizing incentives.
- **Ignoring the second CAC.** Supplier recruiting, verification, onboarding, and activation cost money. Treating provider acquisition as a free community motion overstates unit economics.

## When does the marketplace model break?

- **The market is too thin or infrequent.** Rare transactions, highly specific needs, and fragmented geography can make relevant supply uneconomic to maintain. Human brokerage may remain necessary, making the business a service with software support.
- **Quality cannot be assessed before harm occurs.** For medical, financial, childcare, or infrastructure services, reviews are slow or inadequate, and verification, supervision, insurance, and remediation can overwhelm the take rate.
- **Participants multi-home and switching is easy.** If offers are portable and prices transparent, participants compare platforms or route around them. Scale alone will not prevent it, and a one-time match with no continuing workflow is especially vulnerable to disintermediation.
- **Trust costs rise faster than revenue.** Fraudsters adapt, higher transaction values raise expected loss, and expansion adds language, verification, and support complexity — the stress test above showed stable GMV with contribution margin falling from 54.3% to 10.4%.
- **The fee ceiling sits below the cost floor.** If participants can transact elsewhere cheaply, the marketplace may be unable to charge enough to cover payments, support, verification, losses, insurance, and acquisition. A large-GMV business can remain structurally uneconomic.

Two further failure modes deserve separate mention. **Governance creates conflicts:** when the operator ranks participants and also sells its own products, it has an incentive to favor itself — a conflict the 2023 Merger Guidelines specifically recognize for platform operators that are also participants, which can both damage trust and attract competition scrutiny. ([2023 Merger Guidelines, Guideline 9](https://www.justice.gov/atr/merger-guidelines/applying-merger-guidelines/guideline-9)) And **regulation changes the operating system:** obligations run well beyond terms of service. In the United States, the INFORM Consumers Act imposes collection, verification, disclosure, reporting-mechanism, and seller-suspension duties on covered consumer-product marketplaces. ([FTC INFORM Consumers Act guidance](https://www.ftc.gov/business-guidance/resources/what-third-party-sellers-need-know-about-inform-consumers-act)) In the EU, DSA Articles 29–32 add trader traceability, compliance-by-design, and information obligations for platforms letting consumers contract with traders, subject to the micro/small-enterprise exclusion. ([Regulation (EU) 2022/2065, Articles 29–32](https://www.eu-digital-services-act.com/Digital_Services_Act_Articles.html)) Employment classification, licensing, tax, sanctions, consumer protection, privacy, product safety, and insurance rules may also apply. Legal design should precede geographic or category expansion, not follow volume.

## Founder decision checklist

- What are the distinct sides, and what is the atomic transaction?
- Which terms do participants control, and which does the platform control?
- What is the first market cell, and which side is constrained today?
- What counts as qualified demand and effective supply, and what match, completion, and repeat levels indicate liquidity?
- Why will participants stay on-platform after meeting?
- What is the fee structure on each side; who is merchant of record; and who bears refunds, fraud, guarantees, and negative balances?
- What is contribution per completed transaction after all variable marketplace costs, and how much demand CAC and supply CAC does that support?
- Which trust controls and regulatory obligations must be in place before launch?
- Under what conditions would a reseller, SaaS, lead-generation, or managed-service model work better?

If the answers depend on "scale will fix it," the mechanism is incomplete.

## Frequently asked questions

**Q:** Is GMV the same as revenue?

**A:** No. GMV is the total value of transactions flowing through the market. Revenue is what the operator earns under its own contracts — usually a fee or commission for an agent, or the gross amount for a principal that controls the good or service before transfer. Report both, plus cash, separately.

**Q:** What is a "normal" take rate?

**A:** There is no universal benchmark, and cross-company comparisons are usually invalid because denominators and included services differ. Etsy reported 24.2% for 2025, but roughly a third of that revenue came from ads and shipping services rather than transaction fees. Compare your *transaction* take rate against what participants would pay elsewhere, and against your own contribution per transaction.

**Q:** Which side should I charge?

**A:** Charge based on measurable value received, price sensitivity, and cross-side value creation — not on billing convenience. The scarce side whose participation makes the market work is often the wrong side to tax heavily, at least early.

**Q:** How do I know whether I have a network effect or just a lot of users?

**A:** State the mechanism: who creates value for whom, which metric should move, and over what horizon. Then look for it in cohort data — do denser cells show higher fulfillment, higher repeat, and lower incentive spend per transaction than sparser ones at the same age?

**Q:** How do I stop participants from transacting off-platform?

**A:** Mostly by continuing to be worth the fee: payment protection, scheduling, records, dispute resolution, reputation, insurance, and access to new demand. Contractual anti-circumvention clauses help at the margin but rarely survive a platform that adds nothing after the introduction.

<!-- Educational disclaimer -->
> **Note:** This page is educational and does not constitute legal, tax, accounting, or financial advice. Marketplace regulation, payments licensing, employment classification, and revenue-recognition treatment are fact-specific and vary by jurisdiction. Consult qualified counsel and accountants before making structural decisions.

## Related concepts

- [Two-Sided Markets](/wiki/economics-for-founders/two-sided-markets) — cross-side effects, price allocation, and platform competition.
- [Transaction-Based Pricing](/wiki/pricing/models-and-metering/transaction-based-pricing) — connecting take rates and per-transaction fees to the value event.
- [Pricing Metric (Value Metric)](/wiki/pricing/models-and-metering/pricing-metric-value-metric) — choosing a measurable unit that tracks exchange value.
- [Subscription Model](/wiki/pricing/models-and-metering/subscription-model) — distinguishing supplier subscriptions from transaction monetization.
- [Managed Services](/wiki/business-models/managed-services) — comparing independent-supplier governance with operator-controlled delivery.
- [TAM, SAM, and SOM](/wiki/go-to-market/tam-sam-som) — sizing a wedge without confusing it with a market cell.

## Sources

1. Andrei Hagiu and Julian Wright, [*Multi-Sided Platforms*](https://www.hbs.edu/ris/Publication%20Files/15-037_cb5afe51-6150-4be9-ace2-39c6a8ace6d4.pdf), Harvard Business School Working Paper No. 15-037, November 2014; published version in *International Journal of Industrial Organization* 43 (2015): 162–174.
2. U.S. Department of Justice and Federal Trade Commission, [2023 Merger Guidelines, Guideline 9: "When a Merger Involves a Multi-Sided Platform, the Agencies Examine Competition Between Platforms, on a Platform, or to Displace a Platform"](https://www.justice.gov/atr/merger-guidelines/applying-merger-guidelines/guideline-9).
3. Jean-Charles Rochet and Jean Tirole, ["Platform Competition in Two-Sided Markets"](https://onlinelibrary.wiley.com/doi/abs/10.1162/154247603322493212), *Journal of the European Economic Association* 1, no. 4 (2003): 990–1029.
4. Stripe, [Risk and liability management with Connect](https://docs.stripe.com/connect/risk-management) and [Disputes on Connect platforms](https://docs.stripe.com/connect/disputes), documentation accessed July 30, 2026.
5. Etsy, Inc., [Fourth Quarter and Full Year 2025 Results](https://investors.etsy.com/news-events/press-releases/detail/218/etsy-inc-reports-fourth-quarter-and-full-year-2025-results), February 19, 2026, and [2025 Form 10-K](https://investors.etsy.com/sec-filings/all-sec-filings/content/0001370637-26-000019/etsy-20251231.htm).
6. Financial Accounting Standards Board, [ASU 2016-08: *Revenue from Contracts with Customers (Topic 606) — Principal versus Agent Considerations (Reporting Revenue Gross versus Net)*](https://storage.fasb.org/ASU%202016-08.pdf), March 2016.
7. U.S. Federal Trade Commission, [What Third Party Sellers Need to Know About the INFORM Consumers Act](https://www.ftc.gov/business-guidance/resources/what-third-party-sellers-need-know-about-inform-consumers-act), accessed July 30, 2026.
8. European Union, [Regulation (EU) 2022/2065 (Digital Services Act)](https://www.eu-digital-services-act.com/Digital_Services_Act_Articles.html), Articles 29–32.
