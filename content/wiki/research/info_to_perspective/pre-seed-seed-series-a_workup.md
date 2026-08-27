# Pre-Seed, Seed, Series A — Working File

**Concept:** Pre-Seed, Seed, Series A (calendar rank 1, P1, Fundraising)
**Run date:** 2026-08-26
**Status:** working file — scaffolding to attack, not prose
**Assumption made:** the calendar's dated row for today is rank 1, and although Status reads "Draft Complete," the `info_to_perspective` folder was empty, so this is the perspective pass over the existing 2026-07-13 first draft rather than a new topic.

---

## 1. Practitioner brief — where the real disagreements are

**The label has decoupled from the stage.** Three things that used to move together — check size, ownership sold, and the risk being retired — now move independently. A $9M "seed" that buys 20% and funds three years of deployment is a Series A wearing a costume. The costume is worn on purpose: seed pricing is set on narrative, Series A pricing is set on ARR multiples, and the founder who can stay narrative-priced for one more round captures the gap.

**The bimodality is the story, not the medians.** Carta's Q1 2026 seed 90th-percentile valuation was ~4x the median; at Series A, top-decile was ~5x median (Carta, May 29, 2026). Quoting a median seed post-money to a founder (~$24M is the figure in circulation for late 2025 — [UNVERIFIED], sourced from secondary summaries of Carta rather than the Q1 2026 report itself) is close to useless. There are two markets — an AI/narrative market and everything else — and the median sits in the empty space between them. Carta says it plainly: an AI foundational-model Series A at ~$300M median vs. a non-AI Series A at ~$55M "are not comparable markets."

**The graduation collapse is real and probably understated.** Crunchbase: of companies raising a $1M+ seed, ≥55% progressed through 2020; the 2023 cohort is at 24% and the 2024 cohort at 16% (Gené Teare, May 26, 2026). Some of that is right-censoring — 2024 cohorts haven't had time — but the seed→A gap has stretched past two years, so censoring and deterioration compound rather than cancel.

**Genuine expert disagreement:**
- *Andy McLoughlin (Uncork)* argues seed inflation is rational for investors: his average check went from ≤$2.5M to $4.5M while still targeting ≥10% ownership, on the thesis that "the big outcomes will be bigger than they've ever been before." Bigger seeds, higher mortality, fatter tail.
- *The seed-strapping camp* (Blackhorn Ventures and others writing through 2025–26) argues the opposite: if only ~16–24% graduate, the correct response is to treat seed as terminal capital and engineer to cash-flow breakeven, not to a Series A.
- *Carta's own read* cuts a third way for capital-intensive companies: "Hardware is the quiet winner. Non-dilutive debt is letting hardware founders build before they raise, arriving at institutional rounds with sophisticated cap tables and less dilution than prior generations." That is a claim that the stage ladder itself is optional for asset-backed businesses.

**Where conventional wisdom breaks.**
The received advice — *raise 18–24 months of runway, hit $1M ARR, raise your A* — persists because it was true for B2B SaaS between roughly 2012 and 2021 and because it is the only rule simple enough to survive being repeated on podcasts. Three things broke it. (1) The ARR bar moved: McLoughlin now names $2–4M, not $1M. (2) 18–24 months of runway is now shorter than the median seed→A interval of 2+ years, so the standard advice is arithmetically a plan to run out of money. (3) The instrument layer changed underneath: 93% of pre-seed rounds are SAFEs, 91% of SAFEs are post-money, and 94% of post-money SAFEs carry a cap (Carta, Aug 25, 2026). Post-money SAFEs stack additively — each one dilutes founders and *not* prior SAFE holders — so "just raise another SAFE, it's founder-friendly" is advice that was written for pre-money instruments and never updated.

---

## 2. Verified numbers (source + date)

| Fact | Value | Source / date |
|---|---|---|
| Q1 2026 US VC on Carta | $30.4B | Carta SOPM Q1 2026, pub. 2026-05-29 |
| Share of Q1 2026 capital to AI | >60%; foundational models 14.2% of all capital; 83% of SaaS capital | Same |
| Down-round rate Q1 2026 | 11.4% (peak 22% in 2023) | Same |
| Series A median valuation split | ~$300M AI-foundational vs ~$55M non-AI | Same |
| Series B / C pre-money YoY | +17.2% / +12.5% since Q1 2025 | Same |
| Seed 90th pct vs median (Q1 2026) | ~4x; Series A top decile ~5x | Carta, pub. 2026-08-25 |
| Pre-seed instrument mix | 93% SAFEs (95% of capital); 91% post-money; 94% capped | Carta, pub. 2026-08-25 |
| Median cap, SAFEs >$2.5M | $35M in Q2 2026, +40% YoY; 75th pct ≈$60M | Carta, pub. 2026-08-25 |
| Median US seed round | ~$3M (3x 2018); UQ $5.6M, LQ $1M | Crunchbase, Teare, 2026-05-26 |
| Median US Series A | $15M (UQ $25M, LQ $7M) | Same |
| Seed→A graduation | ≥55% through 2020; 24% (2023 cohort); 16% (2024 cohort) | Same |
| Seed→A elapsed time | >2 years since 2023 | Same |
| Series A ARR bar | $2–4M, not $1M | Andy McLoughlin, Uncork, quoted 2026-05-26 |
| Q1 2026 IPOs | 34 priced, $9.9B; Cerebras 20x oversubscribed; SpaceX S-1 filed | Carta SOPM Q1 2026 |

**[UNVERIFIED — check before publishing]**
- CoreWeave's ~$8.5B delayed-draw GPU-backed facility (bankruptcy-remote SPV, ~A3, ~5.9% fixed, 2032 maturity). Seen only in secondary summary; pull the actual filing/press release.
- J.P. Morgan's ~$697B 2026 hyperscaler capex figure — secondary; verify on JPM's own page.
- DAS/fiber-sensing market ~$830–960M (2025), ~11–13% CAGR — vendor market-research reports only. Treat as directional; do not cite as fact.
- "83% of founders who stacked post-money SAFEs exceeded 25% effective seed dilution" — circulating widely, no primary methodology found. Do not use.

---

## 3. Rough structure (to attack)

1. **Claim:** Stage labels no longer describe stages; they describe which *pricing regime* you are asking to be underwritten in — narrative-priced (pre-seed/seed) or multiple-priced (Series A).
2. **Mechanism:** Seed and Series A capital pools grew at different rates against a roughly flat number of Series A slots. Seed supply inflated round sizes; A-round scarcity raised the evidence bar. The result is a widening gap the label arbitrages.
3. **Sharpest example:** the 16% graduation rate for the 2024 seed cohort against $3M median seeds and a $2–4M ARR bar. Money in went up; the odds of the next round went down by more.
4. **Counter-case:** McLoughlin's position — this is efficient, not broken. Bigger seeds fund bigger swings; higher mortality is the price of a fatter tail. Down rounds at 11.4% and Series B/C valuations up double digits say the machine is working for survivors.
5. **Mechanism, second-order:** the instrument does the damage the label conceals. Post-money capped SAFEs at rising caps ($35M median on >$2.5M SAFEs) don't dilute each other — they dilute the founder. Sequential "small" raises produce a Series A cap table nobody modeled.
6. **The infrastructure fork:** for asset-backed businesses, the ladder is optional. Carta's own note that non-dilutive debt lets hardware founders arrive at institutional rounds less diluted is the first time the ladder has been publicly described as skippable.
7. **Decision this changes:** an infrastructure founder should stop asking "what stage am I?" and ask "which of my costs are venture-fundable and which are financeable against contracted cash flows?" — then raise the smallest equity round that covers only the first bucket.

---

## 4. Debate — five attacks

**The skeptical operator.** "You are describing a bull market and calling it a structural change. Graduation rates from 2023–24 cohorts are censored; those companies are sitting on 30-month seed extensions and some will convert. Also, seed→A was never 55% for the median founder — that number is survivorship over companies Crunchbase could see."
*Lands, partially.* Censoring is real and the framing must state it. But it doesn't rescue the advice: even generous re-estimates leave the bar higher and the gap longer. **Change:** state the censoring caveat explicitly; do not present 16% as a settled failure rate.

**The technical founder.** "The 'risk being retired' framing is a finance abstraction. My risk is one physics problem and one procurement cycle, and neither is retired on a fundraising calendar. Telling me to size a round to a milestone assumes I control when the milestone lands."
*Lands.* This is the strongest objection and the page's existing draft is vulnerable to it. **Change:** the round-sizing rule needs a version for milestones with exogenous timing — size to the *distribution* of when the milestone lands, not its mean.

**The VC.** "You've written entirely about the founder's side of the table. Fund math is missing. A $150M seed fund needs 10%+ ownership at entry because reserves and dilution to exit are non-negotiable. The 'stay narrative-priced longer' advice loses you the investors who actually lead Series As. And you say nothing about who leads, which is the only question that matters in a bimodal market."
*Lands hard.* **Change:** add the ownership-math constraint. Higher caps aren't free — they price you out of the funds whose model requires entry ownership.

**The CFO buyer.** "You're modeling how you get funded, not how I procure. If your Series A story depends on my multi-year contract, know that my procurement will not sign an offtake with a company that has 14 months of runway and no audited financials. Your financing structure is my vendor risk. And if you finance the deployment with project debt, I now care who has step-in rights on the asset serving me."
*Lands, and it's the most under-covered.* **Change:** add the loop — financing structure is itself a sales objection for infrastructure companies. Contract terms and capital structure are the same conversation.

**Advice that sounds good but is dangerous.** *"Raise the biggest seed you can at the highest cap you can get."* For a software company at high margin, mostly harmless. For a capital-intensive company it is a trap in three ways: (i) a $35–60M cap sets an anchor you must grow into within ~24 months on a build cycle that may take 36; (ii) stacked post-money SAFEs converting at those caps hand a large block to pre-seed holders at exactly the moment you need room for a lead; (iii) large equity raised against capex substitutes the world's most expensive money for assets that could have been debt-financed against contracted revenue. The failure mode isn't a down round; it's arriving at Series A with a cap table too crowded to price and an asset base that a lender would have funded at a single-digit coupon for a fraction of the equity cost. (The ~6% anchor comes from the unverified CoreWeave facility below — replace with a rate she can actually source before publishing.)

**Not engaged with at all:** non-US markets and non-dilutive public capital (EU/UK grant and infrastructure programs, IRA-style credits, DOE/DoD funding), where the "stage" ladder is a different shape entirely. Also absent: secondaries and tender offers as a founder-liquidity mechanism at seed, which Carta flags as the operative liquidity channel right now. Also absent: the LP layer — why seed funds got big — which is the actual cause of the round inflation being described.

---

## 5. The wedge — where Sarah's position should sit

The stage ladder is a *cost-structure* artifact, not a maturity artifact, and almost every founder-facing explanation of it is written by and for people whose marginal cost is near zero. For a fiber-sensing/IaaS company the useful question is not "am I seed or Series A" but "what fraction of my next 24 months of spend is uncollateralizable?" Venture equity is correctly priced only for the uncollateralizable part — the physics, the algorithms, the first reference deployment. Everything downstream of a signed offtake is an asset with a cash-flow profile a lender can underwrite, and paying venture prices for it is a category error dressed up as ambition. The sharper version of the claim: **the "Series A crunch" is partly an artifact of infrastructure companies being forced into a financing ladder designed for software, and the right move is not to climb it faster but to split the round — a small narrative-priced equity raise for the unfinanceable risk, and structured debt or project finance against contracted deployment.** Carta's observation that non-dilutive debt is producing better hardware cap tables is the first mainstream data point supporting this; the argument has not yet been made in the founder-education literature, and that gap is the page.

**Open questions Sarah must answer from her own operating experience before this is publishable:**

1. At what contract size and counterparty credit quality does a fiber-sensing deployment actually become financeable? Where is the real threshold — is it a signed multi-year offtake, a specific counterparty rating, or a completed reference install? Name the line from her own deal experience.
2. What did she actually pay in dilution for capex-adjacent spend in her own raises, and what would the same dollars have cost as debt or as a customer-funded deployment? A concrete before/after is what makes this page unlike every other funding-stages explainer.
3. Does the split-the-round argument survive contact with investor psychology — do the seed investors she's spoken to read a smaller equity round plus debt as disciplined, or as insufficient conviction? If it's the latter, the argument is right and still unusable, and the page has to say so.

---

## Sources

- [State of Private Markets: Q1 2026 — Carta (pub. 2026-05-29)](https://carta.com/data/state-of-private-markets-q1-2026/)
- [In the pre-seed market, valuation caps on new SAFEs keep getting bigger — Kevin Dowd, Carta (pub. 2026-08-25)](https://carta.com/data/safe-valuation-caps-q2-2026/)
- [In Charts: Seed Deals Keep Getting Bigger As Odds Of Reaching Series A Fall Dramatically — Gené Teare, Crunchbase News (2026-05-26)](https://news.crunchbase.com/seed/data-bigger-deals-longer-seriesa-2026/)
- [Why Bootstrapped Businesses Are More Relevant Than Ever — Richard de Silva, Lateral, in Crunchbase News (2026-08-25)](https://news.crunchbase.com/startups/bootstrapped-self-funded-business-ai-relevancy-desilva-lateral/)
- [The Rise of Seed-Strapping — Blackhorn Ventures](https://www.blackhornvc.com/news-and-posts/seed-strapping)
- [Financing AI infrastructure and U.S. data centers — J.P. Morgan](https://www.jpmorgan.com/insights/banking/capital-markets/financing-ai-infrastructure-data-centers) *(unverified figures — check directly)*
- [Carta State of Pre-Seed Q2 2026](https://carta.com/data/state-of-pre-seed-q2-2026/) *(referenced by the SAFE piece; not read directly)*
- Existing first draft for cross-reference: `research/first_draft/2026-07-13_pre-seed-seed-series-a_ChatGPT.md`

---

**See also:** `pre-seed-seed-series-a_addendum-preseed.md` — follow-up pass on pre-seed→seed runway, the AI-infrastructure bar, pre-seed qualifications, and dilution. Contains the primary Carta figure that most directly supports the wedge: physical-industry founders reach Series A with 30.5% median ownership vs 37.5% for digital.
