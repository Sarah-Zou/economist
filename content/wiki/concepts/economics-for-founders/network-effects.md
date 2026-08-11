---
title: "Network Effects: How Founders Build, Measure, and Defend Them"
metaTitle: "Network Effects: A Practical Founder Guide"
metaDescription: "Learn how founders identify, measure, and build network effects using atomic networks, liquidity, causal elasticity tests, and contribution economics."
oneLiner: "A network effect exists when another relevant participant changes the value a user receives — a feedback loop that can strengthen, saturate, or turn negative as the network grows."
prereqs: ["Two-Sided Markets", "Marketplace Business Model", "Customer Segments", "Product-Market Fit"]
tags: ["network effects", "platforms", "marketplaces", "liquidity", "critical mass", "two-sided markets", "unit economics", "defensibility", "go-to-market", "pricing"]
readingTime: 16
lastUpdated: "2026-08-10"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/economics-for-founders/network-effects"
status: "published"
publishedAt: "2026-08-10"
---

<!--
Forward-links referenced as plain text because the target pages do not exist yet:
- Switching Costs and Lock-In (/wiki/economics-for-founders/switching-costs)
- Marketplace Liquidity (/wiki/economics-for-founders/marketplace-liquidity)
- Economies of Scale (/wiki/economics-for-founders/economies-of-scale)
- Platform Strategy and Ecosystems (/wiki/strategy/platform-strategy)
- Contribution Margin (/wiki/unit-economics/contribution-margin)
- Customer Acquisition Cost (/wiki/unit-economics/customer-acquisition-cost)
NOTE: /wiki/strategy/moats now exists (published 2026-08-06) and is linked live.
NOTE: the "economics-for-founders" cluster still has no categories/economics-for-founders.md,
so this page will not appear in wiki navigation until a category file and registration entry exist.
-->

## Snapshot (TL;DR)

**What it is:** A network effect is a causal change in the value of a product to one participant when other relevant participants join, leave, contribute, or become more active. It can be positive or negative, direct (within one group) or indirect (across sides of a platform).

**What it is not:** User growth, word of mouth, low marginal cost, retention, proprietary data, integrations, or a large community. Each of those can cause, result from, or reinforce a network effect — none proves one.

**Core mechanism:**

`more relevant participation -> better interaction or outcome -> greater user value -> higher activation, retention, or contribution -> more relevant participation`

The word **relevant** does the work. A driver in another country does not shorten a rider's wait in Boston. A dormant account answers no questions. Ten poor listings can reduce buyer value. The useful network is usually smaller, more local, more active, and more quality-sensitive than the headline user count.

**Founder rule:** Name the atomic network, the participant sides, the value event, and the sign of each effect. Then estimate the causal change in that value event and reconcile it to contribution after incentives. Do not put "network effects" in a pitch deck until those statements are falsifiable.

## What exactly is a network effect?

A **network effect** exists when the utility a participant receives from a product depends partly on participation by other users or complementary participants.

Katz and Shapiro's foundational analysis examined products for which user utility rises with the number of other agents consuming compatible products, and showed why expectations, compatibility, and the installed base shape competition rather than simply rewarding the product with the most registrations.

The 2023 US Merger Guidelines offer an operating definition that is useful for founders: value for participants on one side of a platform may depend on the number of participants on the same side (**direct** effects) or on other sides (**indirect** effects), and indirect effects can differ in strength across sides and segments.

Three qualifications keep the definition honest:

1. **The effect is causal.** A product can grow because it is excellent without becoming more valuable when more people join. Growth and network effects coexist, but growth alone does not identify the mechanism.
2. **The unit is participation, not membership.** Active counterparties, useful content, available inventory, trusted reviewers, or qualified developers may matter. Registered accounts usually do not.
3. **The effect can be negative.** More sellers can improve buyer variety while reducing each seller's expected demand. More users can add useful content *and* add noise, fraud, congestion, and moderation cost.

### Direct, or same-side, effects

A **direct network effect** occurs when participation on one side changes value for participants on that same side: a messaging tool becomes useful when the people you need to reach are on it; a professional community improves when more qualified peers answer questions.

Direct does not mean positive. Dating, labor, creator, and auction markets can carry positive connection effects alongside negative competition and congestion effects. The OECD's platform analysis notes explicitly that not all platforms have positive direct network effects — dating platforms are its example of a negative one.

### Indirect, or cross-side, effects

An **indirect network effect** occurs when participation by one group changes value for another: more qualified drivers improve rider wait times; more active buyers improve seller earnings and retention; more useful applications increase an operating system's value to users.

Rochet and Tirole formalized the platform problem as getting both sides on board while choosing how to allocate price across them. The platform does not choose one price; it chooses a **price structure** that affects participation and transaction volume on every side.

Cross-side effects are rarely symmetric. Riders care about nearby driver availability, while an individual driver cares about expected paid time rather than the raw rider count. Advertisers value audience reach; users often dislike additional ads. Map each direction separately.

### Which adjacent ideas get mistaken for network effects?

| Idea | What changes as the business grows? | The distinguishing test |
| --- | --- | --- |
| Network effect | Value to a participant changes because relevant participation changes | If comparable participants are added or removed, does another user's outcome change? |
| Virality | Existing users cause acquisition of new users | Does one active user generate invitations, shares, or organic sign-ups? |
| Economies of scale | The company's average or marginal cost changes with output | Does more volume lower cost per unit even if user value is unchanged? |
| Learning or data effect | More observations improve the company's model or product | Does added use create a measurable improvement that reaches later users? |
| Switching cost | Leaving becomes costly through migration, workflow, or contract | Would value stay the same but exit still be expensive? |
| Marketplace liquidity | Participants can reliably complete the desired interaction | Does the right supply meet the right demand at the right time, place, and quality? |

These mechanisms reinforce one another — a marketplace can have cross-side effects, data learning, scale economies, brand trust, and switching costs at once. A defensibility claim should name each mechanism and its evidence rather than calling the bundle a network effect.

## Key Facts

- **Headline participation and economic value diverge sharply.** Reddit reported **121.4 million global DAUq in Q4 2025**, of which only **50.7 million were logged in**, and quarterly ARPU of **$10.79 in the US versus $2.31 internationally** — a 4.7x gap in monetizable value per daily participant. [Reddit Q4 2025 results](https://s203.q4cdn.com/380862485/files/doc_financials/2025/q4/Q4-25-Earnings-Press-Release.pdf)
- **Issuers themselves warn that participation metrics need not track revenue.** Reddit's 2025 Form 10-K states that while DAUq may be used to gauge platform usage, **it may not correlate to revenue**. [Reddit 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1713445/000171344526000022/rddt-20251231.htm)
- **Local balance can matter more than network size.** Uber's 2025 Form 10-K states that balancing supply and demand in a given area at a given time can matter more to service quality than the network's absolute size, and that smaller competitors may overcome network effects. [Uber 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1543151/000154315126000015/uber-20251231.htm)
- **Realized interactions, not accounts, are the unit that matters.** Airbnb counts **Nights and Seats Booked net of cancellations — 533.0 million in 2025** — against $91.3 billion of Gross Booking Value. [Airbnb Q4 2025 results](https://news.airbnb.com/airbnb-q4-2025-financial-results/)
- **Scale is not automatically gateway power.** On **5 February 2026** the European Commission found that Apple Ads and Apple Maps **should not be designated** under the Digital Markets Act: both met the quantitative thresholds but neither was an important gateway for business users to reach end users. [European Commission](https://digital-markets-act.ec.europa.eu/commission-finds-apple-ads-and-apple-maps-should-not-be-designated-under-digital-markets-act-2026-02-05_en)
- **Cross-side effects are asymmetric by default.** The **2023 Merger Guidelines (Guideline 9)** state that indirect network effects can differ in strength across the sides and segments of a platform, so each direction must be measured separately. [DOJ/FTC Merger Guidelines](https://www.justice.gov/atr/merger-guidelines/applying-merger-guidelines/guideline-9)

## Why do network effects matter to founders?

### They change what the product must deliver

For a networked product, the product is not only software — it is also the quality, availability, and conduct of the participants encountered through the software. That forces teams to design identity, discovery, matching, reputation, moderation, payments, dispute resolution, and exit rules. Airbnb's 2025 Form 10-K illustrates the scale of that infrastructure: its system of trust spans reviews, account protection, risk scoring, secure payments, background checks in some jurisdictions, fraud prevention, insurance, booking restrictions, and refunds. Those mechanisms turn potential participation into trusted interaction.

### They determine go-to-market sequencing

A conventional product can acquire customers wherever demand is cheapest. A networked product usually has to concentrate acquisition inside one atomic network until the interaction works reliably — enough electricians within a service radius, a whole working group rather than scattered individuals, one valuable application category before broad developer coverage. The question shifts from "How many users can we acquire?" to "Which constrained network cell can we make reliably valuable, and which side must be seeded next?"

### They make pricing a participation-control system

The side that creates the most value is often not the side that pays the most. Charging one side less, offering a guarantee, or subsidizing participation can raise value on another side and expand the contribution pool — but a permanent subsidy can disguise weak organic value. Distinguish **temporary seeding cost**, **ongoing service cost**, **structural subsidy** funded by another side, and **unrecovered incentive** paid because the network cannot retain participants without it.

### They can support a moat, but do not guarantee one

Network effects raise an entrant's coordination cost: a rival may need to assemble compatible users, supply, or complementors before its standalone product is useful. The Merger Guidelines recognize that depriving rivals of participants or interoperability can entrench a platform, while technological transitions create openings for entrants to capture new network effects. But an effect can be local, easy to multi-home, portable through standards, damaged by poor governance, or beaten by a better product. See [Competitive Advantage and Moats](/wiki/strategy/moats) for the durability test.

### They change the fundraising conversation

Investors need more than a loop diagram. They want the atomic network, who creates value for whom, whether the effect is causal and repeatable, seeding capital per cell, whether incentives fall after liquidity improves, whether participants multi-home, and whether the effect saturates or turns negative. A credible network-effects slide is an evidence slide, not a claim of inevitability.

## How do you model and measure a network effect?

### 1. Define the atomic network and the value event

The **atomic network** is the smallest group of participants within which additional relevant participation can change user value — riders and available drivers in a city-zone and time window; buyers and serviceable sellers within a category, geography, and delivery promise; players within a game mode, region, and skill band; users and developers within one compatible standard.

Then define the **value event**: a useful connection, qualified response, completed transaction, resolved request, or compatible integration. If the event is vague, the network claim cannot be tested.

### 2. Write the participant-value equation

For participant group `s`:

`U_s = B_s - P_s - F_s + alpha_ss x Q_s + sum(beta_st x Q_t) - C_s`

Where `U_s` is value received; `B_s` is standalone benefit without the network; `P_s` is price paid; `F_s` is non-price friction such as onboarding, search, delay, or risk; `Q_s` and `Q_t` are quality-adjusted active participation on the same and other sides; `alpha_ss` is the same-side effect (either sign); `beta_st` is the cross-side effect from side `t`; and `C_s` captures congestion, competition, fraud, and noise that rise with participation.

This is a map, not a valuation formula. Its purpose is to force explicit statements: if more sellers improve buyer choice but reduce seller conversion, `beta_buyer,seller` is positive while `alpha_seller,seller` is negative.

### 3. Measure quality-adjusted density, not total users

Weight active participants by the constraint that actually binds — availability, response rate, trust, inventory fit, skill, location, language, or expected completion quality. Use the simplest defensible weighting and disclose it. Useful density measures include available providers per qualified request in a zone-hour, serviceable listings per buyer search, expected qualified responses per request, active collaborators per workspace, and compatible complements per use case.

The denominator matters as much as the numerator. Five providers may be abundant for one weekly request and inadequate for fifty simultaneous ones.

### 4. Estimate the network-effect elasticity

Choose an outcome `Y` that represents participant value — completion rate, response probability, time-to-match, repeat use — and estimate:

`Network-effect elasticity = % change in Y / % change in relevant active participation`

An elasticity of `0.75` means a 10% increase in relevant supply is associated with roughly a 7.5% increase in the specified outcome **over the measured range**. It does not mean the next 10% will do the same.

Correlation is especially dangerous here: strong markets attract both sides, so participation and outcomes rise together even when added users caused nothing. Product releases, marketing, seasonality, price, and local economic conditions move both. Prefer randomized rollout by cluster, switchback tests by market and time, matched geographic holdouts, or controlled seeding of one side with pre-registered outcomes.

Individual-user A/B tests can be biased because treated participants interact with control participants. Brennan, Mirrokni, and Pouget-Abadie describe this interference problem in one-sided bipartite experiments — where units do not interact directly but through connections on the other side of the graph — and study cluster randomization to reduce it.

### 5. Reconcile network improvement to contribution

For a transaction network:

`Completed transactions = qualified demand x match rate x completion rate`

`Platform revenue = completed transactions x average transaction value x take rate`

`Network contribution = platform revenue - variable transaction cost - participant incentives - variable trust and support cost`

`Seeding payback = one-time seeding cost / recurring incremental network contribution`

For non-transaction networks, replace transaction contribution with whatever the business actually captures: incremental subscription gross profit, ad contribution, expansion revenue, or lower support cost. Keep the causal chain visible — `added participation -> participant outcome -> behavior -> revenue or cost -> contribution`. If the chain stops at engagement, the economic claim is incomplete.

## Worked example: a local services network

A startup connects households with on-demand repair providers and claims that more providers create a positive cross-side effect by improving job completion. The team tests matched neighborhood-hour clusters for one week.

### Step 1 — Define the test

- **Atomic network:** neighborhood-hour cluster within one city.
- **Value event:** a requested job completed within the promised window.
- **Intervention:** incentives recruit 40 additional active providers in treatment clusters, raising supply from 200 to 240. No demand promotion runs during the test.
- **Design:** comparable clusters are randomized together so providers and requests inside one local market receive consistent treatment, limiting spillover between treated and control users.

Assume the matched controls support the conclusion that the completion change is incremental rather than seasonal.

### Step 2 — Measure the demand-side effect

| Metric | Before | After | Change |
| --- | ---: | ---: | ---: |
| Qualified weekly requests | 2,000 | 2,000 | 0% |
| Active providers | 200 | 240 | +20% |
| Request-to-completed-job rate | 60% | 69% | +9 pp / +15% relative |
| Completed jobs | 1,200 | 1,380 | +180 |

`E_D<-S = 15% relative increase in completion / 20% increase in active supply = 0.75`

That is evidence of a positive supply-to-demand effect over this density range — not evidence that the same coefficient holds in another neighborhood, category, or supply level.

### Step 3 — Check the negative same-side effect

Assume an average job price of `$30`, a 20% take rate, and `$24` to the provider per completed job before their own expenses.

| | Before | After |
| --- | ---: | ---: |
| Jobs per provider | 1,200 / 200 = 6.00 | 1,380 / 240 = 5.75 |
| Gross weekly earnings per provider | $144 | $138 |

Demand-side value improved, but average provider earnings fell by `$6`, about 4.2%. One intervention produced a positive cross-side effect and a negative same-side effect at the same time. If provider retention falls, the apparent gain reverses — so measure earnings distributions, utilization, and retention separately for incumbent and newly recruited providers.

### Step 4 — Reconcile contribution economics

Assume variable payment, support, and trust costs of `$1.50` per completed job.

| | Before | After |
| --- | ---: | ---: |
| Revenue | 1,200 x $30 x 20% = $7,200 | 1,380 x $30 x 20% = $8,280 |
| Variable cost | $1,800 | $2,070 |
| Weekly contribution | $5,400 | $6,210 |

`Incremental weekly contribution = $810`

`Seeding payback = $4,000 recruitment incentive / $810 = 4.9 weeks`

Read that payback with care. It treats the recruitment incentive as one-time and the completion lift as permanent — two assumptions the test has not yet earned. If the lift decays when incentives end, or provider churn rises because earnings fell, the true payback is longer or never arrives. A measured increase in household repeat rate would strengthen the return loop, but should not enter the base payback until the repeat cohort matures.

### Step 5 — Make the operating decision

The evidence supports targeted supply seeding in under-filled cells, not indiscriminate provider growth across the city. The next tests: Does the lift persist after the incentive expires? Does better completion raise household repeat demand? At what density does the completion effect flatten? Does contribution stay positive after refunds, disputes, fraud, and onboarding?

The founder can now describe a measured mechanism — additional verified local supply caused more completed jobs and higher contribution — while naming the provider-utilization constraint that must be repaired for the loop to compound.

## How do founders, operators, and investors use this?

**Founders — choose a narrow wedge.** Start where participants' needs overlap tightly enough to create repeated value: one geography, job type, workflow, language, or interest community. A narrow network with high interaction probability usually beats a broad network with sparse connections. Expand only after the current cell has a repeatable playbook for acquiring the constrained side, verifying quality, generating the value event, retaining both sides, and reducing incentives as organic value rises. State which asset transfers to the next cell — a density advantage in one city may not.

**Product teams — design for useful interaction, not activity.** Reduce the distance between participation and the value event: onboarding that captures match-relevant attributes, availability made legible, ranking that balances relevance and opportunity, reputation that is hard to game, invitations tied to a real collaborative need, and recovery flows for cancellations and failed connections. More engagement is not the goal; more successful, trusted, sustainable interaction is.

**Growth teams — separate the two loops.** An **acquisition loop** means participation generates invitations, referrals, or search visibility. A **value loop** means added relevant participation improves another participant's outcome. A product can be viral without network effects, or have network effects without viral acquisition. Diagnosing them separately prevents false attribution.

**Marketplace operators — manage each cell as a market.** Track qualified demand, quality-adjusted available supply, balance ratio, match and completion rates, time-to-match and tail latency, provider earnings and utilization, incentives by side, contribution after trust and refund costs, and health metrics such as fraud and moderation backlog. Uber's 2025 Form 10-K is an unusually direct caution against headline-scale analysis: success depends on geographic-market liquidity, and supply-demand balance in a given area and time may matter more to service quality than absolute network size.

**Investors — triangulate five lenses.** Mechanism (who creates value for whom), measurement (does controlled variation in participation change an outcome), economics (does the outcome improve contribution after the cost of governing the network), durability (can participants multi-home, port data, or bypass), and failure modes (congestion, low trust, adverse selection, regulation, technological transition). Look for cell-level cohort evidence, not one company-wide correlation between user count and revenue.

## What are the common mistakes?

### "Our user base is growing, so we have network effects"

Growth may come from a better standalone product, paid acquisition, distribution, or brand. Show that relevant participation changes another participant's outcome.

### Counting registered users instead of serviceable participation

Dormant, unavailable, incompatible, duplicate, or geographically irrelevant accounts may add nothing. Reddit's own disclosure that DAUq may not correlate to revenue is the clean version of this warning.

### Using Metcalfe-style `n squared` math as valuation

Possible pairwise connections grow rapidly with size, but they are not equally likely or valuable. Relevance, direction, capacity, quality, clustering, and congestion determine realized value. Use observed interaction and outcome data.

### Confusing network effects with virality, or data with networks

A referral loop changes acquisition; a network effect changes product value. And more users generating data is not a network effect until the company obtains lawful access, converts observations into reliable learning, ships an improvement, and delivers measurable customer value — see [Data Moats](/wiki/ai-economics/data-moats).

### Ignoring the sign of each arrow

More buyers can help sellers while more sellers hurt other sellers. More viewers attract creators while low-quality content hurts viewers. A loop diagram with only positive arrows is usually incomplete.

### Treating subsidized activity as organic liquidity

Incentives are a rational way to seed a market; they are not proof of a self-sustaining effect. Track behavior and contribution after the incentive declines. Reporting GMV rather than contribution hides the same problem.

## When does the network-effects story break?

### The network fragments

Participants separated by geography, time, language, skill, workflow, device, or regulation form a collection of small cells rather than one network. Headline scale does not help, and expansion means solving the cold start repeatedly.

### The effect saturates, or congestion dominates

The first ten relevant participants may add enormous value and the next thousand almost none. Beyond that point, more participants can raise search cost, response noise, wait time, fraud, moderation load, and seller competition. The net effect turns negative when the harm from additional participation exceeds its variety value.

### Multi-homing, portability, or interoperability shares the effect

Drivers, sellers, creators, advertisers, and developers can use several networks at once. Open standards let participants on different products interact, and data portability reduces migration friction. The European Commission's April 2026 DMA review reports early effects from choice screens, data-portability tools, alternative app stores, and interoperability obligations, including new messaging apps launched because of interoperability. The lesson is not to avoid interoperability; it is to avoid assuming closed access will remain a durable source of value.

### Participants bypass the platform, or frequency is too low

Once participants find one another they may transact off-platform to avoid fees. Low-frequency interactions also slow learning, retention, and cross-side feedback. The platform must keep earning its place through trust, payments, workflow, insurance, reputation, or discovery.

### Concentration or governance failure inverts the loop

A single large supplier, creator, or distribution partner may account for most of the apparent cross-side value, converting defensibility into bargaining risk. Separately, fraud, abuse, manipulation, or perceived operator bias can trigger negative feedback: Reddit's 2025 filing describes dependence on volunteer moderators, notes that enforcement demands can spike on short notice, and warns that any moderator can stop moderating at will. Scale amplifies both useful contribution and governance exposure. Where the operator also competes with its own participants, the Merger Guidelines identify that conflict as a competition concern.

### The company cannot capture the value

A network may create real participant surplus with no viable monetization point. Attempts to capture it through fees, ads, access restrictions, or data use can weaken participation. Network value and company value are related, not identical.

## Founder checklist

Answer each with a metric, a test, or an explicit hypothesis:

1. What is the smallest atomic network, and who are the participant sides?
2. What is the value event, and which quality-adjusted participant count drives it?
3. What is the direction and sign of every same-side and cross-side effect?
4. What standalone value exists before the network, and what price, friction, or congestion offsets network value?
5. How will you separate causality from selection, and account for interference between users?
6. What density threshold defines a healthy cell, and at what point does the effect saturate?
7. How much does seeding cost per cell, and do incentives decline after the network improves?
8. Does contribution improve after incentives, support, refunds, and trust costs?
9. Can participants multi-home, bypass, port, or interoperate — and is the effect transferable across cells?
10. What evidence would falsify the claim, and what is the next test, owner, and decision rule?

If the team cannot specify a participant outcome and a causal test, describe the mechanism as a **network-effects hypothesis**, not a proven moat.

## Frequently asked questions

**Q:** How do I prove we have network effects rather than just growth?

**A:** Change relevant participation on purpose and measure someone else's outcome. Seed one side in randomized market cells, hold demand promotion constant, and look at completion rate, response probability, or time-to-match against matched controls. If you cannot run the experiment yet, report the cross-sectional relationship and label it a hypothesis — investors distinguish the two more reliably than founders expect.

**Q:** What is "critical mass," and how do I know when we have hit it?

**A:** It is not a universal user count. Define it per atomic network as the density at which the value event happens reliably enough that participants return without incentives. Practically: the incentive per completed interaction falls, post-incentive repeat rate holds, and contribution stays positive. If any of those three fails, you have paid activity rather than critical mass.

**Q:** Is our data advantage a network effect?

**A:** Usually it is a separate mechanism. Participant-to-participant value is a network effect; use generating data that improves your model is a learning effect. Both can be real, and both should be tested separately — including whether the improvement survives data portability and competitor data.

**Q:** Do network effects mean winner-take-all?

**A:** No. Winner-take-most depends on effect strength, differentiation, capacity, switching costs, multi-homing, interoperability, and whether networks are local or global. Differentiated platforms coexist routinely. The Commission's February 2026 decision not to designate Apple Ads and Apple Maps is a useful reminder that scale within a large ecosystem does not automatically confer gateway power.

**Q:** Should we launch in many cities at once?

**A:** Usually not. Dispersed participation can leave every cell illiquid, and a small dense network beats a large sparse one. Prove stable completion, utilization, and post-incentive repeat behavior in one cell, then define the density threshold that triggers the next launch.

## Related concepts

- [Two-Sided Markets](/wiki/economics-for-founders/two-sided-markets): when the important effect crosses distinct participant groups and pricing must balance the sides.
- [Marketplace Business Model](/wiki/business-models/marketplace-model): connect network effects to liquidity, take rate, trust, and transaction economics.
- [Competitive Advantage and Moats](/wiki/strategy/moats): test when a network effect becomes defensible rather than merely beneficial.
- [Data Moats](/wiki/ai-economics/data-moats): separate participant-to-participant value from product improvement created through data.
- [Product-Market Fit](/wiki/go-to-market/product-market-fit): test whether network quality improves activation, retention, and repeat behavior.
- [Positioning](/wiki/go-to-market/positioning): define the initial network wedge, best-fit participant, and relevant alternative.
- [Distribution Channels](/wiki/go-to-market/distribution-channels): distinguish channel-driven growth from value created inside the network.
- [Sales Funnel and Pipeline Metrics](/wiki/go-to-market/sales-funnel-metrics): keep acquisition conversion separate from the network's causal effect on outcomes.
- [TAM, SAM, and SOM](/wiki/go-to-market/tam-sam-som): size the market in serviceable cells rather than global participant counts.
- [Transaction-Based Pricing](/wiki/pricing/models-and-metering/transaction-based-pricing): connect take rate and fees to liquidity and participant incentives.
- [Pricing Metric and Value Metric](/wiki/pricing/models-and-metering/pricing-metric-value-metric): choose a charge that scales with realized value without damaging the loop.
- [Monetization Model](/wiki/pricing/models-and-metering/monetization-model): decide which participant or value event can fund the network sustainably.
- [Customer Segments](/wiki/pricing/value-and-customers/customer-segments): decide which users belong in the same atomic network.
- [Economic Value Estimation](/wiki/pricing/value-and-customers/economic-value-estimation): quantify participant value before deciding how much to capture.
- [Willingness to Pay](/wiki/pricing/value-and-customers/willingness-to-pay): test whether stronger network outcomes change price acceptance or only engagement.
- [Penetration Strategy](/wiki/pricing/foundations/penetration-strategy): use low initial prices only when they seed a measured mechanism with a recovery path.

## Sources

1. [Katz, M. L. and Shapiro, C., "Network Externalities, Competition, and Compatibility," *American Economic Review* 75(3), 1985, 424-440](https://ideas.repec.org/a/aea/aecrev/v75y1985i3p424-40.html)
2. [Rochet, J.-C. and Tirole, J., "Platform Competition in Two-Sided Markets," *Journal of the European Economic Association* 1(4), 2003](https://doi.org/10.1162/154247603322493212)
3. [Brennan, J., Mirrokni, V. and Pouget-Abadie, J., "Cluster Randomized Designs for One-Sided Bipartite Experiments," NeurIPS 2022](https://proceedings.neurips.cc/paper_files/paper/2022/hash/f7f043c3438ba9e385c51bcf50ed007e-Abstract-Conference.html)
4. [U.S. DOJ and FTC, 2023 Merger Guidelines, Guideline 9 (multi-sided platforms)](https://www.justice.gov/atr/merger-guidelines/applying-merger-guidelines/guideline-9)
5. [U.S. DOJ and FTC, 2023 Merger Guidelines, Guideline 6 (entrenching or extending a dominant position)](https://www.justice.gov/atr/merger-guidelines/applying-merger-guidelines/guideline-6)
6. [OECD, *An Introduction to Online Platforms and Their Role in the Digital Transformation*, 2019](https://www.oecd.org/content/dam/oecd/en/publications/reports/2019/05/an-introduction-to-online-platforms-and-their-role-in-the-digital-transformation_970fc377/53e5f593-en.pdf)
7. [Uber Technologies, Inc., 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1543151/000154315126000015/uber-20251231.htm)
8. [Reddit, Inc., 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1713445/000171344526000022/rddt-20251231.htm)
9. [Reddit, Inc., Fourth Quarter and Full Year 2025 Results](https://s203.q4cdn.com/380862485/files/doc_financials/2025/q4/Q4-25-Earnings-Press-Release.pdf)
10. [Airbnb, Inc., 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1559720/000155972026000004/abnb-20251231.htm)
11. [Airbnb, Q4 and Full Year 2025 Financial Results](https://news.airbnb.com/airbnb-q4-2025-financial-results/)
12. [European Commission, DMA Review: "Review highlights Digital Markets Act remains fit for purpose," 28 April 2026](https://digital-markets-act.ec.europa.eu/review-highlights-digital-markets-act-remains-fit-purpose-and-has-positive-impact-2026-04-28_en)
13. [European Commission, "Commission finds that Apple Ads and Apple Maps should not be designated under the Digital Markets Act," 5 February 2026](https://digital-markets-act.ec.europa.eu/commission-finds-apple-ads-and-apple-maps-should-not-be-designated-under-digital-markets-act-2026-02-05_en)

Company filings are primary issuer disclosures, not independent proof that a claimed network effect exists or creates competitive advantage. They are cited here to show how live platforms describe participant dependencies, operating constraints, and measurement limits. The worked example is hypothetical and all figures in it are illustrative.

---

*This page is an educational and operating explanation, not legal or financial advice. Exclusivity and parity clauses, loyalty pricing, worker classification, data access, interoperability duties, and platform-conduct rules vary by jurisdiction — obtain qualified advice before relying on them.*
