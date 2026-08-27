# Addendum — Pre-Seed Specifics (runway, bar, dilution)

**Parent file:** `pre-seed-seed-series-a_workup.md`
**Run date:** 2026-08-26
**Scope:** three follow-up questions — (1) pre-seed→seed runway and bar, with AI infra / AI data platform specificity; (2) what qualifies you to raise pre-seed; (3) dilution at pre-seed and seed.

**Source-quality warning up front.** This corner of the web is heavily polluted by AI-generated "benchmark" sites that publish precise-sounding figures with no methodology. Two searches returned detailed funding rounds — "NovusCompute, $6.5M from Greylock, $2.1M ARR, 12 enterprise customers" and "PipelineForge, $4.8M from Lightspeed, two Fortune 100 customers" — sourced *only* to `cyberventuresignal.com`, with zero corroboration in TechCrunch, Crunchbase, or the firms' own sites. **Treat as fabricated. Do not cite.** Everything below is tagged by source tier.

---

## 1. Pre-seed → seed: runway and the bar

### The structural fact: pre-seed capital is concentrating, not growing

| Metric | Q2 2026 | Q2 2025 | Source |
|---|---|---|---|
| US pre-seed capital on Carta | $3.19B | $3.22B | Carta, *State of Pre-Seed Q2 2026*, pub. 2026-08-13 |
| Pre-seed instruments (SAFEs + notes) | 11,500+ | 14,825 | Same |
| Average instrument size | $276,000 (record; +27% YoY) | ~$217,000 | Same |
| AI share of pre-seed dollars | 49% (H1 2026) | 50% (FY2025) | Same |

Read that table carefully: **flat dollars, ~22% fewer instruments.** The pre-seed market did not get bigger; it got narrower. And the AI share is *flat year over year* — Carta's own framing is "the AI hype continued, but is perhaps plateauing." The tailwind that made AI-adjacent pre-seed easy in 2024–25 has stopped accelerating.

Also from the same report: **few pre-seed deals exceed $2.5M, and the ones that do typically stack ten or more instruments.** At the 90th percentile, valuation caps on SAFEs above $2.5M reach **$100M**. So a "$3M pre-seed" is usually not one round — it's a rolling accumulation of a dozen small checks at climbing caps, which is exactly the stacking problem flagged in the parent file.

### Runway

- **Pre-seed → seed: 12–18 months** is the figure in circulation. **[UNVERIFIED — secondary aggregators only; no primary Carta/PitchBook cohort study found.]** Sarah should not publish this number without a source.
- **Seed → Series A: >2 years / ~616 days**, converging from two independent reads (Crunchbase, Teare, 2026-05-26; Carta figures cited via SaaStr). This one is solid.
- **Bridge rounds ~16.6% of all Carta capital, 22.5% at Series A** — **[UNVERIFIED, and the figure is from Q2 2025, not current.]** Directionally consistent with the stretch, but stale.

**Practical implication:** the honest planning assumption is that pre-seed money has to survive 18 months *and* leave enough margin to run a seed process into a market that may not want you. For a capital-intensive company where the milestone timing is exogenous (permitting, install windows, a customer's fiscal year), 18 months of runway against a 12–18 month median is a coin flip, not a plan.

### The AI-infrastructure bar is bifurcated, and the bimodality is extreme

Verified 2026 rounds show two entirely separate games being played under the same word:

| Company | Round | Terms | Date / source |
|---|---|---|---|
| Inferact (AI inference) | $150M **seed** | $800M valuation, co-led a16z + Lightspeed, months after founding | Jan 2026, TechCrunch coverage |
| Upscale AI (AI infra) | $100M **seed** | co-led Maverick Silicon + Mayfield; StepStone, Stanford, Qualcomm Ventures | reported Sept, TechCrunch coverage |
| ai& (vertically integrated AI platform, Japan) | $50M seed | **plus >$2B committed data-center capital**; 2 of 4 DCs operational, serving design partners on AMD/NVIDIA/Tenstorrent | Mar 2026, press release via natlawreview |
| Infinity (chip-agnostic inference software) | $15M seed | $100M post-money | 2026-07-20, BusinessWire |
| Parasail (compute/tokens) | $32M | — | 2026-04-15, TechCrunch |
| FriendliAI (inference platform) | $20M **seed extension** | — | Crunchbase News |

**Lane A — credentialed team, no commercial proof required.** Inferact raised $150M at $800M "months after founding." The underwriting is the team's provenance and the architecture thesis. There is no ARR bar because there is no product. This lane is essentially closed to anyone without a foundation-lab or hyperscaler pedigree.

**Lane B — commercial proof.** Infinity at $15M/$100M post, FriendliAI's seed *extension*, Parasail. Here the bar is design partners in production and early revenue. The ai& structure is the most instructive for Sarah: **$50M of equity alongside $2B of separately committed infrastructure capital**, with operational assets serving named design partners. That is the split-the-round thesis from the parent file, executed at scale, in public.

**What the AI-infra bar actually is, in Lane B [medium confidence — synthesized from round patterns + secondary investor commentary]:**

- Design partners **using the thing in a real workflow**, not LOIs and not "expressed interest." This distinction shows up repeatedly in investor-facing writeups.
- A defensible **unit-cost story**: for infra-heavy plays, investors underwrite compute cost, cost-per-unit-of-work, and margin at scale — not TAM. Sarah's advantage here is that this is her native language.
- **$2–5M pre-seed checks for infrastructure-heavy plays** to cover compute/hardware — **[UNVERIFIED, secondary]** but consistent with the observed Lane B rounds.

---

## 2. What qualifies you to raise pre-seed now

**The one well-sourced claim:** investor expectations at pre-seed have moved from *idea + team* to **built prototype, demonstrated product usage, and in many cases initial revenue** — before an institutional pre-seed check. Peter Hwang's argument in Forbes (2026-08-11) is that AI collapsed the cost of building and validating, so the "lean founder" can now show real evidence pre-check; investors, facing that, re-priced the bar upward. The mechanism is worth noting because it's self-reinforcing: cheaper building raises the evidence bar, which requires more building.

**Team-shape data (primary — Carta *Founder Ownership Report 2026*, Walker & Dowd, pub. 2026-03-12):**

- **36%** of startups founded on Carta in 2025 were solo-founder led, up from 31% in 2024; the solo share has doubled over ten years.
- But **two-person founding teams are most likely to actually raise** — 36% of startups that closed rounds in 2025 had two founders (40% in SaaS).
- Equal equity splits are rising: 27.3% of three-founder teams (from 21%), 16.7% of four-founder teams (from 10.8%).

The gap between "solo founding is common" and "two-person teams raise" is a real signal, not noise — worth flagging on the page.

**Checklist as it actually reads in 2026** *(synthesized; each item medium confidence)*: technical founder with earned insight into the specific problem; working prototype; at least one design partner with the product in a live workflow; a credible unit-economics model for the infrastructure layer; and — increasingly — first revenue, even small. Community/developer traction (API usage, named practitioner testimonials) substitutes for revenue in dev-tool categories only.

---

## 3. Dilution — pre-seed and seed

### The primary data (Carta *Founder Ownership Report 2026*, rounds 2021–2025)

| Milestone | Median founder ownership (fully diluted) |
|---|---|
| At seed | **~56%** |
| At Series A | **36%** |
| At Series A — *digital* industries | **37.5%** |
| At Series A — *physical* industries | **30.5%** |
| At Series B — AI | 27.3% |
| At Series B — non-AI | 21.8% |
| Employee pool at seed | 12.1% |
| Employee pool at Series C | 16.8% — *exceeds* median founder ownership of 16.1% |

**The number Sarah should build the page around: 30.5% vs 37.5%.** Physical-industry founders reach Series A with **7 percentage points less** of their company than digital founders. That is not a rounding error and it is not explained by round sizes alone — it's the compounding cost of financing capex-adjacent spend with equity, which is precisely the parent file's wedge. Carta has published the evidence for her argument without making the argument.

### Per-round dilution

| Round | Circulating median | Confidence |
|---|---|---|
| Pre-seed | 10–20%; ~19–20% for a typical $1–2.4M SAFE round | **[UNVERIFIED — secondary aggregators]** |
| Seed (priced) | ~19.5–20% (e.g. $4M on $16M pre) | **[UNVERIFIED — secondary]** |

These are plausible and internally consistent with the 56%-at-seed primary figure, but I could not source them to a Carta or PitchBook publication directly. Flag before publishing.

### The mechanism that makes the medians misleading

Rising caps look founder-friendly and partly are — a higher cap means less dilution per dollar. But three things cut the other way:

1. **Post-money SAFEs don't dilute each other.** Ten stacked instruments (Carta's own description of how >$2.5M pre-seeds get assembled) dilute the founders and the option pool, not prior SAFE holders. The dilution is invisible until the priced round.
2. **Caps are escalating fast** — median $35M on SAFEs >$2.5M in Q2 2026, +40% YoY, 75th percentile ≈$60M, 90th percentile reaching $100M (Carta, 2026-08-25 and 2026-08-13). A cap is a promise to grow into a number. At a $100M cap on a build cycle longer than 24 months, that promise is the constraint, not the win.
3. **The option pool refresh at the priced round** comes out of the pre-round cap table. The seed-stage employee pool median is 12.1%; that has to come from somewhere, and it isn't the new investor.

---

## Open questions for Sarah (own-experience only)

1. Which lane is she actually in — credentialed-team (Lane A) or commercial-proof (Lane B)? Her economics background plus a physical-infrastructure product doesn't map cleanly onto either, and the answer determines whether the pre-seed pitch leads with architecture or with a design partner.
2. What is the *right* number of pre-seed instruments for a company whose first deployment takes longer than 18 months — is the ten-instrument stack a trap here, or the only way to bridge to a real milestone?
3. Does the 30.5% physical-industry Series A ownership figure match what she has seen in her own or peer cap tables? If it's worse in fiber sensing specifically, that's the sharpest sentence on the page.

---

## Sources

**Primary**

- [State of Pre-Seed: Q2 2026 — Hamza Shad, Carta (2026-08-13)](https://carta.com/data/state-of-pre-seed-q2-2026/)
- [Founder Ownership Report 2026 — Peter Walker & Kevin Dowd, Carta (2026-03-12)](https://carta.com/data/founder-ownership-2026/)
- [In the pre-seed market, valuation caps on new SAFEs keep getting bigger — Kevin Dowd, Carta (2026-08-25)](https://carta.com/data/safe-valuation-caps-q2-2026/)
- [State of Private Markets: Q1 2026 — Carta (2026-05-29)](https://carta.com/data/state-of-private-markets-q1-2026/)
- [Infinity Raises $15M Seed — BusinessWire (2026-07-20)](https://www.businesswire.com/news/home/20260720324097/en/Infinity-Raises-$15-Million-in-Seed-Funding-to-Build-the-Software-Layer-That-Makes-Any-AI-Chip-Inference-Ready)
- [ai& launches with $50M seed + $2B infrastructure capital — press release (Mar 2026)](https://natlawreview.com/press-releases/ai-launches-50m-seed-round-2b-infrastructure-capital-scale-vertically)

**Secondary / reported**

- [In Charts: Seed Deals Keep Getting Bigger As Odds Of Reaching Series A Fall — Gené Teare, Crunchbase News (2026-05-26)](https://news.crunchbase.com/seed/data-bigger-deals-longer-seriesa-2026/)
- [How AI Is Changing The Pre-Seed Funding Playbook For Founders — Peter Hwang, Forbes (2026-08-11)](https://www.forbes.com/sites/peter-hwang/2026/08/11/how-the-pre-seed-funding-playbook-is-changing-for-founders/) *(page is client-rendered; content obtained via search summary — read directly before quoting)*
- [US AI companies raising $100M+ in 2026 — TechCrunch (2026-02-17)](https://techcrunch.com/2026/02/17/here-are-the-17-us-based-ai-companies-that-have-raised-100m-or-more-in-2026/)
- [Parasail raises $32M — TechCrunch (2026-04-15)](https://techcrunch.com/2026/04/15/parasail-raises-32m-to-feed-tokenmaxxing-ai-developers/)
- [FriendliAI seed extension — Crunchbase News](https://news.crunchbase.com/ai/inference-platform-friendliai-raises-seed-extension-chun/)

**Do not cite**

- `cyberventuresignal.com` "AI Infrastructure Signals Q1 2026" — uncorroborated, almost certainly synthetic.
