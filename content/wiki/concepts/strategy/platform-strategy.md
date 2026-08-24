---
title: "Platform Strategy and Ecosystems: How Founders Design Participation"
metaTitle: "Platform Strategy and Ecosystems: Openness, Governance, Economics"
metaDescription: "You have decided to run a platform. Now design it: which layer to open, how to govern quality, how to split economics with complementors, and what to measure."
oneLiner: "Platform strategy is the set of openness, governance, and pricing decisions that determine whether third parties invest in your ecosystem — and whether that investment is worth more to you than the control you gave up."
prereqs: ["Platform vs. Pipeline", "Two-Sided Markets", "Network Effects", "Competitive Advantage and Moats"]
tags: ["platform strategy", "ecosystems", "complementors", "openness", "platform governance", "APIs", "network effects", "multi-homing"]
readingTime: 12
lastUpdated: "2026-08-13"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/strategy/platform-strategy"
status: "published"
publishedAt: "2026-08-13"
---

<!--
Forward links to pages that do not exist yet (verified against content/wiki/concepts on 2026-08-13):
/wiki/go-to-market/cloud-marketplaces
Sibling strategy pages published in the same batch: /wiki/strategy/first-mover-advantage,
/wiki/strategy/build-buy-partner, /wiki/strategy/vertical-integration.
Scope note: the platform-vs-pipeline architecture decision, gross-vs-net revenue presentation,
and take-rate mechanics live in /wiki/business-models/platform-business-model. This page is
deliberately downstream of that one and does not repeat it.
Routing rule: pricing pages -> /wiki/pricing/<cluster>/<slug>; fundraising -> /fundraising/<slug>;
other clusters -> /wiki/<cluster>/<slug>.
-->

## Snapshot (TL;DR)

**What it is:** The design work that follows the architecture decision. A platform supplies infrastructure, rules, and governance for interactions among distinct participant groups; an **ecosystem** is the wider set of complementors, integrators, distributors, and developers whose own investment makes your core offering more useful. Platform *strategy* is the set of choices about **which layer to open, to whom, on what terms, with what enforcement, and at whose expense**.

**What it is not:** This page is not the decision about whether to be a platform at all. That is an architecture question — who controls price, scope, quality, and delivery — and it lives in [Platform vs. Pipeline](/wiki/business-models/platform-business-model). Nor is it marketplace operations, which live in [Marketplace Model](/wiki/business-models/marketplace-model). Assume here that you have distinct participant groups and are deciding how open to be.

**Why it matters:** Openness is not one lever, it is two, and they have very different effects. Granting complementors *access* to build on your platform is not the same decision as devolving *control* over the platform itself — in the best empirical study of the question, the first accelerated third-party innovation roughly fivefold while the second added about 20%.

**Key takeaways:**
- **Open a layer, not "the platform."** Access is granular: private, design-partner, certified, public, standardised. Different resources belong at different rungs.
- **Governance is product, and it allocates money.** Ranking, eligibility, API deprecation, and fee changes decide who earns what. Participants price that risk.
- **Complementor investment is the metric, not partner logos.** Ask what third parties spent, not how many signed.
- **Subsidise the side with the higher participation sensitivity, and set an expiry.** Permanent two-sided subsidy is paid acquisition wearing a platform costume.
- **An ecosystem is a moat claim and should be tested like one.** Run it through [Competitive Advantage and Moats](/wiki/strategy/moats) before putting it on a slide.

## What decisions actually make up a platform strategy?

Five, and they are separable. Most founder confusion comes from treating them as one switch.

| Decision | The question | Failure if you get it wrong |
| --- | --- | --- |
| **Core interaction** | What single unit of value do participants exchange or produce? | An ecosystem with no atomic transaction to improve — activity without accumulation |
| **Participant roles** | Who are the distinct groups, and what does each bring and take? | Two "sides" that are really one side, so cross-side effects never appear |
| **Openness** | Which layer opens, to whom, at what rung of access? | Opened too early into an empty ecosystem; opened too late and complementors built elsewhere |
| **Governance** | Who enforces quality, safety, and rules — and how are decisions contested? | Unpredictable enforcement drives multi-homing and disintermediation |
| **Economics** | Which side pays, which side is subsidised, and for how long? | Subsidy that never converts, or a take rate that kills complementor investment |

**The theory behind the economics decision is settled and worth knowing.** Rochet and Tirole showed that in a two-sided market the *structure* of prices — how the total is split between sides — affects volume and profit independently of the *level*. A platform may rationally charge one side below cost, or nothing, because participation on that side raises value on the other. Parker and Van Alstyne reach the same conclusion from a different direction: demand interdependence can make giving a product away the profit-maximising choice when it increases profitable demand elsewhere. Neither result says "subsidise until you win"; both say the split is a design variable with an optimum you can estimate. Price structure and its measurement live in [Two-Sided Markets](/wiki/economics-for-founders/two-sided-markets).

## Key Facts

- **Access and control are separate levers with very different payoffs.** Across 21 handheld computing systems (1990–2004), granting greater access to independent hardware developers accelerated new device development by up to roughly **fivefold**, while giving up control over the platform itself raised the innovation rate by only about **20%**. Opening a build surface and ceding governance are not the same decision. ([Boudreau, *Management Science* 56(10), 2010](https://doi.org/10.1287/mnsc.1100.1215))
- **Price structure, not price level, is the two-sided design variable.** The foundational result is that a platform's profit and volume depend on how the total charge is *allocated* between sides, not only on the total — which is why below-cost pricing to one side can be optimal rather than merely promotional. ([Rochet & Tirole, *JEEA* 1(4), 2003](https://doi.org/10.1162/154247603322493212); [Parker & Van Alstyne, *Management Science* 51(10), 2005](https://doi.org/10.1287/mnsc.1050.0400))
- **Platform interoperability is now a legal obligation for some operators, and public.** DMA Article 6(7) requires designated gatekeepers to provide effective interoperability with the same hardware and software features they use themselves, **free of charge**; the Commission's developer portal has published a tracker of interoperability requests submitted since **20 May 2025**. ([European Commission, DMA interoperability](https://digital-markets-act.ec.europa.eu/developer-portal/interoperability_en))
- **The rulebook was reviewed and kept.** The Commission's first statutory review of the Digital Markets Act, adopted **28 April 2026** (COM(2026) 178), covered roughly two years of application, concluded the regulation remains fit for purpose without legislative amendment, and identified **AI services and cloud computing** as priority enforcement areas. Platform governance choices made now are being made inside a stable and expanding perimeter. ([European Commission, 2026 DMA review](https://digital-markets-act.ec.europa.eu/review-highlights-digital-markets-act-remains-fit-purpose-and-has-positive-impact-2026-04-28_en))
- **Participant lock-in has an expiry date in the EU.** The Data Act has applied since **12 September 2025**; Article 29 caps switching charges at directly incurred cost until **12 January 2027**, after which providers of data-processing services may charge **nothing** for switching. Portability is becoming a default, so design for it rather than against it. ([Regulation (EU) 2023/2854](https://eur-lex.europa.eu/eli/reg/2023/2854/oj/eng))

## How open should the platform be, and at which layer?

Openness is a ladder, not a switch. Each rung trades control for third-party investment, and different resources within the same company legitimately sit at different rungs.

| Rung | Who can build | What you keep | Use when |
| --- | --- | --- | --- |
| **Private** | Internal teams only | Everything | The interaction is still changing weekly |
| **Design partner** | A named handful, under agreement | Roadmap, terms, the right to break things | You need to learn what complementors actually need |
| **Certified** | Vetted partners meeting a standard | Quality bar, brand association, revenue share | Quality variance would damage customer trust |
| **Public documented** | Anyone, under published terms | Terms, ranking, deprecation policy | The surface is stable and the support cost is understood |
| **Standardised** | Anyone, under a spec you no longer solely control | Almost nothing — you compete on execution | Adoption matters more than control, or a regulator decided for you |

The decision rule is comparative, not aspirational:

```text
open the layer when
  expected value of partner innovation + partner-sourced distribution
> quality variance cost + security exposure + support load
  + coordination cost + value of the control surrendered
```

Two corrections to how founders usually run this. First, **the two openness levers are different sizes.** Boudreau's finding — roughly 5x from granting access versus roughly 20% from devolving control — says the large gain comes from letting others build, not from giving up governance. You can open the build surface and keep the rulebook. Second, **openness is close to irreversible in practice.** Re-closing an interface breaks businesses that were built on it, and the complementors who lose money become the loudest public critics of your platform. Treat each rung as a one-way door and open the narrowest surface that produces the learning you need.

## How do you measure whether the ecosystem is real?

Partner logo counts are the vanity metric of this category. Four measures separate an ecosystem from a directory.

**1. Complementor investment, not complementor count.** The economically meaningful number is what third parties *spent*: engineering months against your API, certifications obtained, headcount dedicated, capital deployed. A partner who spent two weeks integrating has told you the ecosystem is worth two weeks.

**2. Cross-side response, measured on relevant participation.**

```text
cross-side response A←B = % change in active A / % change in relevant active B
```

"Relevant" is doing the work in that formula. Use participants who are available, qualified, and inside the same market boundary — geography, category, certification, time window. A global supplier count is meaningless to a buyer who needs one certified provider in one city tonight. Registered accounts are not participation.

**3. The interaction funnel, segmented.**

```text
eligible → available → discovered → matched → accepted → completed → retained
```

Segment every step by market cell and cohort. The characteristic platform failure is adding participants while completed interactions fall, because discovery quality or trust degraded faster than supply grew.

**4. Contribution per interaction, with subsidy separated out.**

```text
platform contribution = monetisation − payments − incentives − support
                        − trust and safety − variable infrastructure − expected loss

subsidy ROI = incremental cross-side contribution attributable to the subsidy
              / subsidy cost
```

The relevant counterfactual for subsidy ROI is what would have happened without it — which usually requires holding out a market cell, not comparing subsidised periods to unsubsidised ones. See [Contribution Margin](/wiki/unit-economics/contribution-margin) for the cost-boundary discipline and [Cohort Analysis](/wiki/unit-economics/cohort-analysis) for reading the retention side.

## Why is governance part of the product?

Because every governance rule is a decision about who earns money.

Ranking determines which complementor gets demand. Eligibility determines who gets to compete at all. API deprecation policy determines whether a partner's investment has a usable life. Fee changes reallocate margin directly. Data access determines whether a complementor can build a business or only a feature. Enforcement consistency determines whether any of the above can be planned around.

Participants price this risk, whether or not you acknowledge it. The observable symptoms of governance risk are specific: complementors multi-home defensively, they build thin integrations rather than deep ones, they refuse to put your platform on their own roadmap, and they route customers off-platform after the first introduction. If you see those behaviours, the problem is rarely the fee level — it is the predictability of the rules.

Three design commitments are cheap early and expensive later:

- **Publish the deprecation window before you need one.** A committed notice period is the single most valuable thing you can give a complementor deciding whether to invest.
- **Separate the ranking logic from the commercial team.** If you also supply first-party inventory or first-party apps, the self-preferencing conflict is structural, and it is exactly what platform-focused competition analysis looks for. ([DOJ/FTC, Guideline 9](https://www.justice.gov/atr/merger-guidelines/applying-merger-guidelines/guideline-9))
- **Build export before you need to defend it.** Data portability is arriving as a legal default in the EU on a fixed timetable. A platform whose retention depends on export friction is renting its retention from a regulator.

## Worked example: pricing an openness decision

**Fieldpath** (hypothetical) sells field-service software. It currently builds every vertical workflow itself. It is deciding whether to open a certified-partner build surface so third parties can ship vertical modules. Numbers demonstrate the method, not a benchmark.

### Step 1 — What the closed path costs

Fieldpath ships **4 verticals per year** at a fully loaded cost of **$310,000** each.

```text
Annual first-party vertical cost = 4 × $310,000 = $1,240,000
```

Each vertical adds **$180,000** of annual contribution once live.

```text
Annual contribution added, closed path = 4 × $180,000 = $720,000
```

The closed path is currently contribution-negative in-year by **$520,000** and only pays back across multiple years.

### Step 2 — What the open path costs

Opening a certified surface requires **$540,000** of one-off platform work (docs, sandbox, certification tooling, review process) and **$260,000** per year of ongoing cost (partner support, security review, certification maintenance, dispute handling).

Fieldpath expects **11 partner-built verticals in year one**, each adding **$180,000** of annual contribution, of which Fieldpath keeps **65%** after partner revenue share.

```text
Partner-sourced contribution to Fieldpath
  = 11 × $180,000 × 65% = $1,287,000

Year-one open-path cost
  = $540,000 + $260,000 = $800,000

Year-one net (open path only) = $1,287,000 − $800,000 = $487,000
```

Fieldpath also redirects two of its four first-party builds to core product, saving `2 × $310,000 = $620,000` while giving up `2 × $180,000 = $360,000` of wholly owned contribution — a net `$260,000` gain on the redeployment.

```text
Total year-one swing = $487,000 + $260,000 = $747,000
```

### Step 3 — Stress the assumption that actually carries the result

Every dollar above depends on **11 partners shipping**, which is the number nobody can evidence before opening. Solve for the break-even partner count, holding the redeployment gain aside:

```text
n × $180,000 × 65% = $800,000
n × $117,000 = $800,000
n = 6.84 → 7 partners
```

**Below seven shipped verticals in year one, the openness investment loses money.** And "shipped" is the right unit: a signed partner who never ships contributes nothing but support cost.

Now the downside case. Suppose only **5** partners ship, and certification and support cost runs 30% over at `$338,000`:

```text
Contribution = 5 × $180,000 × 65% = $585,000
Cost         = $540,000 + $338,000 = $878,000
Year-one net = −$293,000
```

### Step 4 — Read it correctly

The base case is attractive and the downside is survivable, which is the right shape for a one-way door. But three things the arithmetic hides deserve to be written down next to it:

- **The $540,000 is sunk and the ongoing cost is not.** Partner support and security review scale with partner count, so a successful year one raises year-two fixed cost.
- **Contribution per partner-built vertical is assumed equal to first-party.** It usually is not — partner-built modules often convert worse and support worse, at least initially.
- **The redeployment gain assumes core work is worth more than the two verticals given up.** That is a product judgement, not an arithmetic result, and it is the assumption most likely to be wrong.

The honest framing for an investor or a board: *the openness decision breaks even at seven shipped partner verticals, we have four in design-partner agreements, and here is what we will know by month five.*

## What are the common mistakes?

- **Opening into an empty ecosystem.** Complementors invest where demand already exists. Opening an API before you have customers worth building for produces documentation nobody reads and a support obligation you now own.
- **Counting logos instead of investment and activity.** A partner page is a marketing asset. Engineering months committed, certifications held, and interactions completed are the ecosystem.
- **Assuming every network effect is positive.** More participants can mean congestion, spam, adverse selection, and worse discovery. Measure value per participant as density rises, not just density — see [Network Effects](/wiki/economics-for-founders/network-effects).
- **Subsidising both sides indefinitely.** A subsidy with no expiry and no held-out control group is paid acquisition. Set a decay schedule at launch and hold a market cell out so you can measure what the subsidy bought.
- **Treating governance as legal work.** Ranking, eligibility, deprecation, and enforcement are product decisions with revenue consequences for other people's businesses. They belong to a product owner with a public changelog.

## When does platform strategy break down?

**There are no genuinely distinct participant roles.** If the "two sides" are the same buyers in different clothes, cross-side effects never appear and you have built two-sided infrastructure for a one-sided business.

**Interactions are rare.** Matching improves with participation only if participation is repeated often enough for density to accumulate. Low-frequency, high-value transactions frequently do better as a [managed service](/wiki/business-models/managed-services) or an integrated product.

**Quality cannot be governed at acceptable cost.** Safety-critical, licensed, or highly bespoke delivery may make third-party variance uninsurable. That is a legitimate reason to move toward the pipeline end of the spectrum, or to integrate the stage entirely — see [Vertical Integration](/wiki/strategy/vertical-integration).

**A conventional supplier delivers the same value more simply.** If a customer wants one accountable provider and you can be that provider profitably, the platform surface is cost without benefit.

**The rules stop being yours.** At sufficient scale, interoperability, data access, and business-user treatment become obligations rather than choices. The DMA's first review kept the regime intact and named AI and cloud as the next enforcement frontier, so this perimeter is expanding rather than contracting. Governance choices made early — self-preferencing, exclusivity, data use, ranking control — are the ones that later create conflict with the participants you depend on.

## Frequently asked questions

**Q:** How do I know whether to open access or cede control?

**A:** Almost always access first, and often access only. The empirical gap is large — granting complementors a build surface accelerated third-party innovation by roughly 5x in Boudreau's handheld sample, while devolving platform control added around 20%. Ceding control is a tool for winning a standards race, not for growing a complement market. If your goal is more complements, open the surface and keep the rulebook.

**Q:** Should we take a revenue share from complementors, charge for access, or both?

**A:** Start by asking which side is more participation-sensitive; charge the less sensitive one. Revenue share aligns your incentives with complementor success and scales with value delivered, but suppresses investment when partners cannot forecast the rate — so commit to a rate and a notice period. Access fees are cleaner but tax exactly the small complementors most likely to build something you would not. See [Pricing Metric / Value Metric](/wiki/pricing/models-and-metering/pricing-metric-value-metric).

**Q:** Our complementors multi-home. Is the ecosystem failing?

**A:** Not necessarily — multi-homing is normal and often healthy. What matters is *why*. If partners multi-home to reach different demand, that is market structure. If they multi-home because they do not trust your ranking, fees, or deprecation policy, that is a governance signal and it precedes disintermediation. Ask them; the answers are usually specific and actionable.

**Q:** Can an ecosystem be a moat?

**A:** It can be, and it is over-claimed. The test is the same as any other mechanism: does complementor investment measurably improve customer value, and would a capable rival need real time and coordination — not just money — to reproduce it? Run the claim through [Competitive Advantage and Moats](/wiki/strategy/moats), including the attack scenario. An ecosystem held together by exclusivity rather than by complementor economics fails that test quickly.

**Q:** When is a company big enough to worry about platform regulation?

**A:** Earlier than the designation thresholds, because the expensive part is not compliance but retrofitting. Data export, ranking transparency, and a documented deprecation policy are cheap to build at ten partners and painful to build at ten thousand — and they are good product regardless of whether a regulator ever asks.

## Related concepts

- [Platform vs. Pipeline](/wiki/business-models/platform-business-model) — the prior decision: who controls price, scope, quality, and delivery, and how revenue is presented.
- [Marketplace Model](/wiki/business-models/marketplace-model) — liquidity, take rate, trust, and transaction operations once the interaction is a purchase.
- [Two-Sided Markets](/wiki/economics-for-founders/two-sided-markets) — the price-structure result and how to measure cross-side effects.
- [Network Effects](/wiki/economics-for-founders/network-effects) — testing whether participation causally raises value for other participants.
- [API-as-a-Product](/wiki/business-models/api-as-a-product) — treating the build surface as a product with a contract, a roadmap, and a support model.
- [Switching Costs](/wiki/economics-for-founders/switching-costs) — participant investment, multi-homing, and portability.
- [Competitive Advantage and Moats](/wiki/strategy/moats) — test the ecosystem as a defensibility mechanism, not a slide.
- [Cloud Marketplaces](/wiki/go-to-market/cloud-marketplaces) — using someone else's platform as a procurement channel.
- [Vertical Integration](/wiki/strategy/vertical-integration) — the opposite move, when governing a stage yourself beats coordinating it.

<!-- Educational disclaimer -->
> **Note:** This page is educational and does not constitute legal advice. Platform liability, interoperability and data-access obligations, self-preferencing rules, and competition-law exposure are fact-specific, vary by jurisdiction, and change. Consult qualified counsel before making governance, exclusivity, or data-use commitments to participants.

## Sources

1. Kevin J. Boudreau, ["Open Platform Strategies and Innovation: Granting Access vs. Devolving Control"](https://doi.org/10.1287/mnsc.1100.1215), *Management Science* 56(10), October 2010, 1849–1872. Study of 21 handheld computing systems, 1990–2004; source for the separation of access from control and for the ~5x versus ~20% innovation effects.
2. Jean-Charles Rochet and Jean Tirole, ["Platform Competition in Two-Sided Markets"](https://doi.org/10.1162/154247603322493212), *Journal of the European Economic Association* 1(4), June 2003, 990–1029. Source for the result that price *structure* across sides, not only price level, determines platform volume and profit.
3. Geoffrey G. Parker and Marshall W. Van Alstyne, ["Two-Sided Network Effects: A Theory of Information Product Design"](https://doi.org/10.1287/mnsc.1050.0400), *Management Science* 51(10), October 2005, 1494–1504. Source for the conditions under which giving a product away to one side maximises profit through demand interdependence.
4. European Commission, [Digital Markets Act — Interoperability (developer portal)](https://digital-markets-act.ec.europa.eu/developer-portal/interoperability_en), accessed 13 August 2026. Source for the Article 6(7) free-of-charge effective-interoperability obligation and the public tracker of interoperability requests submitted since 20 May 2025.
5. European Commission, [Review highlights Digital Markets Act remains fit for purpose and has positive impact](https://digital-markets-act.ec.europa.eu/review-highlights-digital-markets-act-remains-fit-purpose-and-has-positive-impact-2026-04-28_en), 28 April 2026 (COM(2026) 178). Source for the first Article 53 review, its conclusion that no legislative amendment is required, and the identification of AI services and cloud computing as priority enforcement areas.
6. European Union, [Regulation (EU) 2023/2854 (Data Act)](https://eur-lex.europa.eu/eli/reg/2023/2854/oj/eng), applicable from 12 September 2025. Article 29 timetable for capping and then withdrawing switching charges for data-processing services.
7. US Department of Justice and Federal Trade Commission, [2023 Merger Guidelines, Guideline 9](https://www.justice.gov/atr/merger-guidelines/applying-merger-guidelines/guideline-9), December 2023. Non-binding official framework for competition between platforms, on a platform, and to displace a platform — including the conflict created when an operator is also a participant.

**Source-use note:** Fieldpath and every figure in the worked example are hypothetical. Boudreau's estimates come from one industry over one period and should be read as evidence that access and control are distinct levers of very different magnitude, not as a transferable multiplier.
