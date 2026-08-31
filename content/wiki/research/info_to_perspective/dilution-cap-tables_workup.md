# Dilution & Cap Tables — Practitioner Workup

**Concept:** Dilution & Cap Tables (calendar rank 6, P1, Fundraising) · **Slug:** `dilution-cap-tables` · **URL:** `/fundraising/dilution-cap-tables`
**Workup date:** 2026-08-31
**Assumption stated:** the calendar row dated 2026-08-31 is rank 6, Dilution & Cap Tables; every row reads "Draft Complete," so I treated the date as authoritative and this as a perspective pass, not a first draft. This page is the natural home for the thing `safe-notes` and `convertible-notes` both deferred: **what the instruments actually do to ownership when they land together.**

---

## 1. Practitioner brief — where the real disagreement is

**The 20% is a supply-side constant, not a price.** Median seed dilution has sat near 20% for a decade, and Carta's own framing is that fund ownership targets — not company capital needs — set that equilibrium ([Carta, "20 Percent Please"](https://carta.com/data/linkedin-20-percent-dilution-seed-durable/)). The number is produced by the return math of a fund needing ~15–25% of its winners, so it barely moves when your capital requirement doubles. A company needing $8M to reach its Series A milestone and one needing $3M pay roughly the same *percentage* — so the capital-hungry company raises more rounds or accepts a worse absolute outcome. Dilution is priced off portfolio construction, not off your burn.

**Tension 1 — "fully diluted" is a definition fight, not a calculation.** Does the denominator include the unallocated pool, unexercised warrants, the SAFE stack at converted-share or dollar count, promised-but-unissued grants? Every party uses a different denominator in the same meeting. The arithmetic is downstream of the term sheet's "Fully Diluted Capitalization" clause.

**Tension 2 — the option pool shuffle is the largest single transfer and the least discussed.** A pre-money top-up comes entirely out of existing holders, so the founder's effective valuation is below the headline. Pools cluster at 10–15%, 10% modal ([LTSE](https://ltse.com/insights/funding-your-startup-the-impact-of-the-option-pool-shuffle); [HSBC Innovation Banking](https://www.hsbcinnovationbanking.com/en/resources/understanding-employee-option-pools)). The circulating "71% of term sheets" and "costs founders 5–8 points" figures trace to blog aggregation, not a dataset — **[UNVERIFIED]**; don't put either on the page.

**Tension 3 — post-money SAFEs don't dilute each other; they only dilute you.** 93% of pre-seed rounds are SAFEs (95% of dollars), 91% post-money, 94% of those capped ([Carta, 25 Aug 2026](https://carta.com/data/safe-valuation-caps-q2-2026/)). Post-money fixes each investor's percentage at signing, so a second SAFE cannot dilute the first — the founder absorbs 100% of incremental dilution. That's the mechanism behind "stacking": a structural feature, not a founder error. The circulating "83% of founders miscalculate" stat comes from a vendor blog with no methodology. **[UNVERIFIED — treat as marketing.]**

**Tension 4 — rising caps look founder-friendly and are ambiguous.** Median caps on SAFEs above $2.5M hit **$35M in Q2 2026, +40% YoY**, p75 approaching $60M (Carta, 25 Aug 2026). Higher cap means less conversion dilution *if* the priced round clears it. If not, the cap is moot and the SAFE converts at round price — at a flat or down round the holder gets *more* than the capped percentage. A high cap in an AI-inflated market is a bet you have to win twice.

**Tension 5 — the sector gap is the buried lede.** At Series A, **digital-industry founders retain a median 37.5%; physical-industry founders, 30.5%**. At Series B, AI teams hold 27.3% versus 21.8% non-AI ([Carta Founder Ownership Report 2026](https://carta.com/data/founder-ownership-2026/), 12 Mar 2026, Walker & Dowd; rounds 2021–2025). Seven points at Series A, and it compounds. Nobody writes the page for the 30.5% founder.

**Tension 6 — the cap table stops being the whole capital structure once you own assets.** Venture debt warrant coverage runs ~0.5–1.5% fully diluted, priced around SOFR + 700–950bps plus an end-of-term fee ([re-cap](https://www.re-cap.com/financing-instruments/venture-debt); secondary guides — **[UNVERIFIED on exact spreads]**). Project-financed capex in an SPV is off the parent cap table entirely and ring-fences failure. Both require what software companies rarely have and infra companies sometimes do: contracted, underwritable revenue.

## 2. What conventional wisdom gets wrong

- **"Minimize dilution."** The objective is the value of your retained stake, not its percentage. But the inverse — "don't optimize for ownership, optimize for outcome" — is VC-convenient advice that ignores that the 20% is set by *their* fund math, not by your value creation. Both slogans are self-serving; neither is a decision rule.
- **"Post-money SAFEs are more transparent."** True for the investor, whose percentage is locked. For the founder they are *less* transparent, because the total is only knowable after the last SAFE signs.
- **"Take the highest cap."** A high cap is only valuable if the next round prices above it. Optimizing the cap while the round-clearing probability falls is a bad trade nobody scores.
- **"Keep the cap table clean."** Repeated because messy tables spook Series A leads. But a clean equity-only table on a capex business means every dollar of steel and fiber was bought with the most expensive capital available. For an asset owner, "clean" and "cheap" point in opposite directions.
- **"Standard is 10% pool at seed, 15% at A."** Standard for a company hiring engineers who price options. Field techs, installers, and ops staff systematically discount illiquid options — you dilute the same and buy less retention. No public benchmark exists on option uptake by labor type. **[UNVERIFIED — genuine gap.]**

## 3. Numbers to anchor the page

| Fact | Value | Source / date |
|---|---|---|
| Median founder ownership after seed | ~56% | Carta Founder Ownership Report 2026 (12 Mar 2026) |
| Median founder ownership after Series A | 36% | same |
| Series A, digital vs. physical industries | 37.5% vs. **30.5%** | same |
| Series B, AI vs. non-AI | 27.3% vs. 21.8% | same |
| Median employee pool at seed | 12.1% | same |
| Crossover point | Series C: employee pool 16.8% > founders 16.1% | same |
| Solo founders, 2025 formations | 36% (up from 31% in 2024) | same |
| Pre-seed rounds structured as SAFEs | 93% of deals / 95% of dollars, Q2 2026 | Carta, 25 Aug 2026 |
| SAFEs that are post-money | 91%, Q2 2026 | same |
| Post-money SAFEs with a cap | 94% H1 2026 (73% cap-only, 21% cap+discount) | same |
| Median cap, SAFEs >$2.5M | **$35M, +40% YoY**; p75 ≈ $60M | same |
| Valuation dispersion | Seed p90 ≈ 4× median; Series A p90 ≈ 5× median (Q1 2026) | same |
| Median seed round | $24.3M post on $4.1M raised → ~18% dilution | Carta benchmark via secondary (Jul 2026) — **verify primary** |
| Seed dilution norm | ~20%, driven by fund ownership targets | Carta, "20 Percent Please" |
| Option pool size | 10–15%, 10% modal | LTSE; HSBC Innovation Banking |
| Pay-to-play provisions | 9.9% of deals Q3 2025 → 6.3% Q4 2025 | [Cooley Q4 2025 Venture Financing Report](https://www.cooley.com/news/insight/2026/2026-02-09-q4-2025-venture-financing-report) (9 Feb 2026) |
| Recapitalizations | 3.0% Q3 2025 → 0.9% Q4 2025 | same |
| Venture debt warrant coverage | ~0.5–1.5% fully diluted | secondary guides — **[UNVERIFIED]** |

## 4. Rough structure (scaffolding to attack)

1. **Claim:** dilution percentage is set by investor fund math and is nearly invariant to how much capital your business actually needs. The cap table is where that invariance gets charged to you.
2. **Mechanism:** ownership targets → round size backs into the target → the pool top-up and the SAFE stack are absorbed pre-money → the founder is the residual claimant on every definitional ambiguity in "fully diluted."
3. **Sharpest example:** post-money SAFE stacking. Four SAFEs at four caps dilute the founder four times and each other zero times — with 91% of SAFEs now post-money, this is the market default, not an edge case.
4. **Counter-case:** percentage is the wrong objective function. A founder with 30% of a company that raised enough to build the asset beats 45% of one that didn't.
5. **Second counter-case:** the 20% is *stable* for a reason — it's a coordination equilibrium that keeps rounds fast and cheap. Fighting it costs weeks and signals inexperience.
6. **Asymmetry to name:** physical-industry founders hit Series A at 30.5% versus 37.5% for digital. Same instruments, same norms, seven points worse — because the norms were built around a company that doesn't buy anything.
7. **Decision this changes for an infra founder:** which line items must be funded with equity at all. Every dollar of deployable, contract-backed asset moved into debt or an SPV is a dollar that never touches the cap table.

## 5. Debate — five attacks

**The skeptical operator.** *"You're treating the 20% as exogenous. Round size is negotiable — if you need $8M, raise $8M at a higher valuation instead of $5M and a bridge. You've mistaken an average for a constraint."* **Lands, partially.** It's exogenous *conditional on valuation* — the variable hardest to move for a pre-revenue physical-industry company. Changes: say the percentage is rigid and the *price* is where the fight is.

**The technical founder.** *"Nobody lost their company over the option pool shuffle. They lost it because the product didn't work. This is finance theater for people who'd rather model than build."* **Lands on priority, not correctness.** But cap table mistakes are irreversible and compound silently for four years. Changes: lead with the two genuinely irreversible decisions — pre- vs. post-money pool, and SAFE stack size — and explicitly deprioritize the rest.

**The VC.** *"You're missing pro rata: the ownership target isn't about this round, it's about defending a position over three more. And you're missing the preference stack — percentage ownership tells you nothing about proceeds in a $60M exit."* **Lands hard; biggest gap in the frame.** The cap table shows ownership; the waterfall shows payment. A 30% stake behind $40M of 1× participating preferred is not 30% of anything. Changes: the page needs a preference-stack section or it is actively misleading. Cross-link `liquidation-preferences`.

**The CFO buyer.** *"Why is a supplier's cap table my problem? Actually it is — if your sensing service is contracted for seven years and you're 18 months from a down round, I'm underwriting your survival, not your product. And if you SPV the assets, who owns the sensors when the parent fails?"* **Lands; live commercial risk.** Capital structure is a procurement objection. Changes: the SPV that protects the founder can spook the customer — that tension belongs on the page.

**Advice that sounds good but is dangerous.** *"Raise on SAFEs, defer the priced round, keep it clean."* For a capex business this is the trap. SAFEs are invisible to a future lender until they convert, so a founder can stack $6M post-money, believe ownership is preserved, and arrive at a Series A where conversion consumes the equity cushion the asset-backed lender needed to see. Deferral doesn't avoid dilution; it relocates it to the moment of least leverage and concentrates it entirely on the founder. Also dangerous: "size the pool to 18-month hiring needs" — sound, but it assumes a labor market where options function as compensation.

**Not engaged at all:** secondaries and founder liquidity (a partial sale changes founder incentives and the 409A without changing percentages); non-dilutive capital as a real line item — grants, DOE/DOT programs, tax credit transfer, customer prepayments — which for a fiber-sensing company may exceed a seed round; multi-class structures and founder control decoupled from economics; international cap tables and non-US employee equity; what happens to the pool in an acqui-hire; and the entire question of whether ownership percentage predicts founder outcomes at all, which nobody has published clean data on.

## 6. The wedge — where Sarah's position should sit

The received page treats the cap table as the complete capital structure, which is true for software and false for anyone who owns physical assets. **The specific claim only an economist running a fiber-sensing IaaS can make: dilution for an infrastructure company is not determined in the term sheet — it's determined years earlier, by pricing architecture.** If the offering is sold as multi-year contracted sensing-as-a-service, the receivable is underwritable and the deployment capex can be financed with debt or an SPV at 0.5–1.5% warrant dilution. If it's sold as project-by-project deployments, none of it is bankable and every kilometer of fiber gets bought with equity priced off a VC's ownership target. Same technology, same market, and a founder-ownership difference at Series A larger than the entire option pool. The 30.5% versus 37.5% physical-vs-digital gap in Carta's data is not evidence that hardware investors are greedier — it is the accumulated cost of funding balance-sheet assets with the most expensive capital in the stack. **Contract structure is a dilution decision.**

**Open questions Sarah must answer from her own operating experience before this is publishable:**

1. At what contract length, counterparty credit quality, and deployment scale did a lender or asset financier actually engage on her sensing assets — and what did they require that a VC never asked for? That threshold is the entire argument, and it needs a real number.
2. What did the fiber-sensing option pool actually cost in retention terms versus cash compensation for field and deployment roles? If options underperform cash for that labor pool, the standard 10–15% is a straight transfer from founders to nobody.
3. Where does she personally sit on the pro rata / high-cap trade — has she taken a cap she believed was above the next round's clearing price, and what did that cost when it converted?

## 7. Sources

**Primary / first-party data**

- [Carta, Founder Ownership Report 2026](https://carta.com/data/founder-ownership-2026/) — Walker & Dowd, 12 Mar 2026. Sector splits, ownership by stage. *Full report is gated; figures above are from the public executive summary and highlights.*
- [Carta, "In the pre-seed market, valuation caps on new SAFEs keep getting bigger"](https://carta.com/data/safe-valuation-caps-q2-2026/) — Dowd, 25 Aug 2026. SAFE share, post-money share, cap distribution.
- [Carta, State of Pre-Seed Q2 2026](https://carta.com/data/state-of-pre-seed-q2-2026/) — underlying source for the 93%/95% SAFE share.
- [Cooley, Q4 2025 Venture Financing Report](https://www.cooley.com/news/insight/2026/2026-02-09-q4-2025-venture-financing-report) — 9 Feb 2026. Pay-to-play and recapitalization frequency; Cooley's own deal set.
- [Carta, "Raising a Seed Round That Will Be 20 Percent Please"](https://carta.com/data/linkedin-20-percent-dilution-seed-durable/) — the fund-ownership-target argument. *Not fetched directly; cited via search summary — verify the exact framing before quoting.*

**Practitioner / secondary — usable for mechanism, not for statistics**

- [LTSE, "Funding your startup — the impact of the option pool shuffle"](https://ltse.com/insights/funding-your-startup-the-impact-of-the-option-pool-shuffle)
- [HSBC Innovation Banking, employee option pools](https://www.hsbcinnovationbanking.com/en/resources/understanding-employee-option-pools)
- [Alder VC, "The Option Pool Shuffle: What You're Actually Agreeing To"](https://aldervc.com/blog/startup-option-pool/)
- [re-cap, Venture Debt Guide 2026](https://www.re-cap.com/financing-instruments/venture-debt) — spreads and warrant coverage; vendor content, treat ranges as indicative.
- [Carta, Down Rounds explainer](https://carta.com/learn/startups/fundraising/down-rounds/)
- [J.P. Morgan, Financing AI infrastructure and U.S. data centers](https://www.jpmorgan.com/insights/banking/capital-markets/financing-ai-infrastructure-data-centers) — project-finance/SPV structuring for capex-heavy assets.

**Explicitly rejected sources.** Several high-ranking 2026 posts on SAFE stacking and option pools carry precise-sounding statistics ("83% of founders," "71% of term sheets," "5–8 percentage points") with no methodology, no sample, and no named dataset. They are vendor lead-generation content. Cross-check anything from `capwave.ai`, `valueaddvc.com`, `qubit.capital`, `causo.ai`, or `hub.*` guides against a first-party source before it goes on the page.

**Cross-links to build:** `liquidation-preferences` (the waterfall gap identified in §5), `safe-notes`, `convertible-notes`, `startup-valuation-methods`, `term-sheets`.
