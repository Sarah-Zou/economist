# Startup Valuation Methods — Working File

**Concept:** Startup Valuation Methods · Rank 3 · P1 · Fundraising · `/fundraising/startup-valuation-methods`
**Workup date:** 2026-08-28 · **Status:** scaffolding, not prose

> **Assumption stated:** Editorial Calendar dates rank 1 at 2026-08-26 and rank 2 at 2026-08-27, both of which have workups in this folder. Rank 3 therefore falls today. I used the calendar's own dates, not the `first_draft/` filename sequence, which runs earlier and would have pointed at behavioral economics.

---

## 1. Practitioner brief — where the real disagreement is

Nobody credible argues about the method list anymore (Berkus, Scorecard, Risk Factor Summation, VC Method, First Chicago, comps, DCF). The live fights are elsewhere.

**(a) Damodaran's price/value split, and whether it's a distinction founders can act on.** Damodaran's position is that almost nothing happening in a venture round is *valuation* — it's **pricing**: a number derived from what comparable deals cleared at, not from discounted cash flows. His constructive move is to insist every number carry a narrative, and — notably — to refuse to precision-estimate a discount rate for a young company at all, instead bracketing with the 10th and 90th percentiles of the cross-sectional cost-of-capital distribution ([CFA Institute, 2022-05-24](https://blogs.cfainstitute.org/investor/2022/05/24/tell-me-a-story-aswath-damodaran-on-valuing-young-companies/); [Damodaran, D.E. Shaw 2024](https://pages.stern.nyu.edu/~adamodar/pdfiles/country/narrative&numbersDEShaw2024.pdf)). The counter-position, which most working seed investors hold implicitly, is that pricing *is* the correct mechanism for an asset with no cash flows, and that dressing it in a DCF is worse epistemics, not better.

**(b) Valuation as a residual of ownership math.** The operating reality is that seed investors target 15–25% ownership (20% is the modal number) and back the valuation out of check size: $2M for 20% ⇒ $10M post, $8M pre. Valuation is downstream of two decisions — how much you raise, and how much you'll part with ([SVB](https://www.svb.com/startup-insights/raising-capital/determining-seed-startup-valuation/); [Interplay](https://www.interplay.vc/podcasts/seed-stage-valuation-guide)). If that's true, then every method in the standard list is a *post-hoc rationalization* of a fund-construction constraint. The methods aren't wrong so much as they are theater performed after the decision.

**(c) Price versus structure.** The a16z framing from the expensive-capital era holds: when price can't move, structure absorbs the disagreement — participating preferences, multiples, ratchets, expanded pools ([a16z, "Funding When Capital Isn't Cheap"](https://a16z.com/funding-when-capital-isnt-cheap/)). Right now structure is *unusually* clean — Carta reports liquidation preferences and participation rights at multi-year lows in Q1 2026 — which means, for once, headline price is close to real price. That is a regime, not a law, and it will revert.

**(d) The category question.** Whether "startup valuation" is even one subject in 2026 is contested by the data. Carta split its Q1 2026 tables three ways — non-AI, applied AI, foundational AI — because a foundational-model Series A prices near a $300M median while a non-AI Series A prices near $55M. Same stage, same quarter, ~5.5x apart ([Carta SOPM Q1 2026, 2026-05-29](https://carta.com/data/state-of-private-markets-q1-2026/)). A single "how to value a startup" page that ignores this is describing a market that no longer exists.

## 2. What conventional wisdom gets wrong

**The received advice:** *"Triangulate two or three methods and take the middle."* If Berkus says $4M, Scorecard says $6M, VC Method says $8M, then $6M is defensible ([Waveup, 2026](https://waveup.com/blog/startup-valuation-methods/); [Virtue CPAs](https://virtuecpas.com/pre-revenue-startup-valuation-methods-explained/)).

**Why it persists:** it is teachable, it produces a number, and it gives an advisor something billable to do. It also encodes a genuine truth — that any single method is fragile.

**Where it breaks:** the three methods are not independent estimators. Berkus and Scorecard both anchor on a regional pre-revenue *median* the appraiser already knows; the VC Method anchors on exit comps drawn from the same dataset. Averaging three functions of one prior does not reduce variance; it launders a single anchor into an apparent consensus and hands the founder false confidence in a range. Worse: Berkus caps pre-revenue value near $2M by construction ($500K per milestone across five milestones). Any method with a hard-coded ceiling from a 1990s angel market is not measuring a 2026 company — the median Q2 2026 cap on SAFEs over $2.5M was $35M ([Carta, 2026-08-25](https://carta.com/data/safe-valuation-caps-q2-2026/)).

**Second failure:** the advice implies that a better method produces a better price. In a market where 94% of post-money SAFEs carry a valuation cap and the *distribution* is what matters — 90th-percentile seed valuations ran ~4x the median in Q1 2026, Series A top-decile ~5x — the operative question is not "what is my company worth" but "which distribution am I being sorted into." Methods don't answer that. Category and comp-set selection do.

## 3. Factual triangulation

| Fact | Figure | Source & date |
|---|---|---|
| Total VC on Carta, Q1 2026 | $30.4B; >60% of dollars to AI; foundational models = 14.2% of all capital | [Carta SOPM Q1 2026](https://carta.com/data/state-of-private-markets-q1-2026/), 2026-05-29 |
| Series A price gap, same quarter | AI foundational ~$300M median vs. non-AI ~$55M (~5.5x) | same |
| Down-round rate | 11.4% in Q1 2026, from a 22% peak in 2023 — back to 2019–20 levels | same |
| Structure | Liquidation preferences and participation rights at multi-year lows | same |
| Later-stage momentum | Series B pre-money +17.2%, Series C +12.5% YoY (Q1'25→Q1'26) | same |
| Liquidity reopening | 34 IPOs priced in Q1 2026 raising $9.9B; Cerebras 20x oversubscribed; SpaceX S-1 filed | same |
| Pre-seed instrument mix | 93% of Q2 2026 pre-seed rounds were SAFEs (95% by capital); 91% post-money; 94% of post-money SAFEs carry a cap (73% cap-only, 21% cap+discount) | [Carta, 2026-08-25](https://carta.com/data/safe-valuation-caps-q2-2026/) |
| Median cap, SAFEs >$2.5M | **$35M in Q2 2026, +40% YoY**; 75th pct approaching $60M; 90th pct can reach ~$100M | same + [Carta State of Pre-Seed Q2 2026](https://carta.com/data/state-of-pre-seed-q2-2026/), 2026-08-13 |
| Dispersion | Seed 90th pct ≈ 4x median; Series A top decile ≈ 5x median (Q1 2026) | [Carta, 2026-08-25](https://carta.com/data/safe-valuation-caps-q2-2026/) |
| Pre-seed concentration | $3.19B across 11,500+ instruments in Q2 2026 vs. $3.22B across 14,825 a year earlier; avg instrument $276K, +27% YoY, four-year high | [Carta Pre-Seed Q2 2026](https://carta.com/data/state-of-pre-seed-q2-2026/) |
| AI share of pre-seed dollars | 49% in H1 2026 — flat vs. 50% for full-year 2025 (plateau, not acceleration) | same |
| **Hardware / non-dilutive debt** | Carta's own read: "Hardware is the quiet winner. Non-dilutive debt is letting hardware founders build before they raise, arriving at institutional rounds with sophisticated cap tables and less dilution." | [Carta SOPM Q1 2026](https://carta.com/data/state-of-private-markets-q1-2026/) — editorial claim, no chart shown on the public page; **[PARTIALLY UNVERIFIED]** |
| Deep-tech revenue multiples | ~upper-2x to 3x revenue, roughly flat | [CVA Deep Tech M&A and Capital Report, mid-year 2026](https://www.vision-connected.com/wp-content/uploads/2026/06/CVA-Deep-Tech-MA-and-Capital-Report-Mid-Year-2026.pdf) — **[UNVERIFIED]**, PDF not opened; retrieved via search summary |
| All-startup revenue multiple | 20.5x median (Jun 2025–Jun 2026); AI 24.2x; but 8.4x for companies >$1M revenue | [KingsCrowd](https://newsletter.kingscrowd.com/p/what-startup-revenue-multiples-look-like-in-2026) — secondary, **[UNVERIFIED]** |
| Public infra comps (the other yardstick) | HPC data centers ~29.5x 2026E EV/EBITDA; legacy ISPs 4–8x EBITDA; scaled fiber platforms 14–18x; Verizon/Frontier priced ~8.4x forward EBITDA (Sept 2024) | [Iconic](https://iconic.co/blog/isp-and-fiber-business-valuation-multiples/); [Morgan Lewis 2026 Outlook](https://www.morganlewis.com/pubs/2025/12/data-center-2026-outlook-energy-infrastructure-and-connectivity) — Frontier figure verifiable against the merger proxy; multiple ranges **[UNVERIFIED]** |
| Berkus construction | 5 milestones × $500K = $2M ceiling for pre-revenue | [Allied VC](https://www.allied.vc/guides/berkus-method-vs-other-valuation-models) |

**Headline for our purposes:** the same asset class is priced on two incompatible yardsticks in the same month. A revenue multiple in the high single digits to low 20s if you're a "startup"; an EBITDA multiple of 4–18x if you're "infrastructure." Nothing in the standard method list tells a founder which one they're in — yet that choice moves the number by an order of magnitude and is made, silently, by the comp set on page 14 of the deck.

## 4. Rough structure — 7 bullets to attack

1. **Claim.** Valuation methods do not produce a price. They produce a *justification* for a price that was already determined by fund construction (target ownership × check size) and comp-set membership. The method is the receipt, not the transaction.
2. **Mechanism.** Two forces set the number. (i) Ownership math: a $2M check targeting 20% mechanically implies $10M post. (ii) Sorting: which distribution you're placed in. Seed 90th-percentile ≈ 4x median means comp-set membership is worth ~4x more than any method-level refinement.
3. **Sharpest example.** Q1 2026: AI foundational Series A ~$300M median, non-AI ~$55M. Same stage, same quarter, same investors. No valuation method spans that gap; a category label does.
4. **Counter-case.** Methods do real work in the two places pricing can't reach: **409A** (a legally required, audit-defensible number where DCF and OPM genuinely bind) and **M&A/secondary**, where a buyer with cash flows will underwrite. Founders who dismiss methods entirely get blindsided at exit, when the acquirer's model — not the last round's cap — sets the price.
5. **Regime warning.** Structure is cheap right now (prefs and participation at multi-year lows, down rounds 11.4%). That makes headline price unusually honest. Price literacy without structure literacy works only in this regime, and the regime is roughly three years old.
6. **The two-yardstick problem.** Revenue multiples vs. EBITDA multiples aren't alternative methods; they encode different beliefs about asset life and reinvestment. Software: short asset life, near-zero marginal cost, value in the growth rate. Infrastructure: 20–30 year asset life, heavy reinvestment, value in the contracted cash flow and cost of capital. Picking the wrong one isn't imprecision — it's a category error about what you own.
7. **Decision this changes for an infrastructure founder.** Stop optimizing the multiple; optimize the **capital stack**. Carta's own read is that hardware founders are now using non-dilutive debt to reach institutional rounds with less dilution. For an asset-backed business, choosing *what fraction of the buildout is equity-financed at all* dominates a 30% swing in pre-money.

## 5. Debate — five attacks

**Skeptical operator.** "This is a sophisticated way of telling founders the number doesn't matter, right up until it does. The cap on your SAFE determines whether your Series A is a down round. Founders who internalize 'valuation is theater' sign a $12M cap when the market would've borne $20M, and eat the dilution forever." — **Lands.** Sharpen bullet 1: the number is *determined* elsewhere but *binding* on you. Two different claims, and the page must hold both. The correct posture is fluency without reverence.

**Technical founder.** "Your ownership-math mechanism assumes the founder is a price-taker. In a competitive round the founder sets the price and investors choose whether to clear it. Cerebras was 20x oversubscribed. Demand, not fund construction, set that." — **Lands, conditionally.** True in the top decile, false at the median — which is exactly why the 4x/5x dispersion belongs in the mechanism section, not as a footnote. Rewrite bullet 2 as: fund construction sets the *floor* mechanism; competitive demand is the only thing that overrides it, and it overrides it for roughly 10% of rounds.

**VC.** "Missing: the fund's power-law math and the *entry price* problem. I'm not pricing your company, I'm pricing my ability to return the fund from this position. A $35M cap requires a ~$3.5B outcome for a 10x on a 10% position after dilution. Your framing has no exit distribution in it at all — and the VC Method, which you've written off, is precisely the model that encodes this." — **Lands hardest.** The structure has no exit side. The VC Method deserves rehabilitation as *the investor's actual reasoning made legible*, not as a founder's estimation tool. Also missing: time-to-exit and the reopening IPO window as a valuation input.

**CFO buyer.** "Irrelevant to me until it isn't. I'm underwriting vendor survivability. A high cap with 18 months of runway and a capex-heavy deployment model reads as *risk*, not validation. And if you're asking me to co-fund infrastructure, I want your WACC, your asset life, and your take-or-pay coverage — not your Series A multiple." — **Lands, and it's the most generative.** Suggests the page's most original section: for infrastructure, the customer's finance function performs a *third* valuation — vendor credit risk — and it is the one that gates revenue. Neither the VC's pricing nor the founder's DCF touches it.

**Where the advice is dangerous.** "Maximize your valuation; dilution is forever." This is the most-repeated line in founder media and it is actively harmful in capex-heavy businesses. Mechanism of harm: a high cap raises the bar for the *next* priced round, but an infrastructure company's growth is gated by physical deployment, not by burn. So the founder raises at a $35M cap, cannot deploy fast enough to grow into a $70M+ Series A within 18–24 months — because install crews and fiber access, not headcount, are the constraint — and then faces a down round in a market where down rounds are rare enough (11.4%) to be a genuine signal of distress. Software companies can sprint into a high cap. Asset-heavy ones physically cannot. The advice was written for one and is repeated to the other.

**Not engaged with at all:** (i) the exit side entirely — exit multiples, time-to-liquidity, the reopening IPO window as a live input to today's price; (ii) 409A and the preferred/common spread, which is where valuation *methods* actually have legal teeth and where employee equity value is really set; (iii) secondaries and tender offers, which Carta flags as the real current liquidity mechanism and which price a company independently of its last round; (iv) non-US and non-VC contexts — grant funding, project finance, infrastructure funds, where none of these methods are used; (v) the reflexivity problem: comps are built from prior prices, so the whole system is an autocorrelated series with no external anchor, and nobody in the standard literature treats it as one.

## 6. The wedge — where Sarah's position should sit

The claim only she can make: **a fiber-sensing IaaS company is priced by venture as a deep-tech startup on a revenue multiple, but it is *owned* as an infrastructure asset with a 20–30 year life, and the gap between those two accounting treatments is the single largest determinant of the number — larger than every method in the standard list combined.** The economist's move is to say why: a revenue multiple implicitly assumes a short asset life and a reinvestment rate near the growth rate, while an EBITDA multiple assumes a long-lived asset with a known cost of capital. Those are not two ways to compute one thing; they are two different theories of what the firm is. Her second, sharper claim: fiber sensing is unusual because it monetizes *someone else's already-sunk capex* — the glass is in the ground — which means the business has software-like incremental margins sitting on infrastructure-like asset life. That combination has no comp set, and the absence of a comp set is the real pricing problem, not the absence of a method.

**Open questions she must answer from her own operating experience before this is publishable:**

1. When she has been priced, which comp set did investors actually reach for — deep-tech hardware, industrial IoT, or digital infrastructure — and did naming the comp set explicitly move the number more than any diligence artifact she produced?
2. What fraction of a deployment can she realistically finance non-dilutively today, and what does the *blended* cost of capital look like versus the implied cost of equity at her last cap? (This is the claim that makes the page load-bearing rather than observational.)
3. Has a customer's finance function ever run vendor-credit diligence on ROOBA — and if so, did their conclusion contradict the venture valuation in a way she can describe concretely?

---

## Sources

- Carta, [State of Private Markets: Q1 2026](https://carta.com/data/state-of-private-markets-q1-2026/) — 2026-05-29
- Carta, [State of Pre-Seed: Q2 2026](https://carta.com/data/state-of-pre-seed-q2-2026/) — 2026-08-13
- Carta, [In the pre-seed market, valuation caps on new SAFEs keep getting bigger](https://carta.com/data/safe-valuation-caps-q2-2026/) — 2026-08-25
- Carta, [Liquidation Preferences: Standard & Non-Standard Terms](https://carta.com/learn/equity/liquidity-events/liquidation-preferences/)
- CFA Institute, [Tell Me a Story: Aswath Damodaran on Valuing Young Companies](https://blogs.cfainstitute.org/investor/2022/05/24/tell-me-a-story-aswath-damodaran-on-valuing-young-companies/) — 2022-05-24
- Damodaran, [Numbers and Narrative (D.E. Shaw deck)](https://pages.stern.nyu.edu/~adamodar/pdfiles/country/narrative&numbersDEShaw2024.pdf) — 2024
- a16z, [Funding When Capital Isn't Cheap](https://a16z.com/funding-when-capital-isnt-cheap/)
- SVB, [How to determine your seed-stage startup's valuation](https://www.svb.com/startup-insights/raising-capital/determining-seed-startup-valuation/)
- Interplay, [How to Value a Seed-Stage Startup](https://www.interplay.vc/podcasts/seed-stage-valuation-guide)
- Allied Venture Partners, [Berkus Method vs. Other Valuation Models](https://www.allied.vc/guides/berkus-method-vs-other-valuation-models)
- Waveup, [Startup Valuation Methods: 8 Approaches Compared (2026)](https://waveup.com/blog/startup-valuation-methods/)
- Virtue CPAs, [Pre-Revenue Startup Valuation Methods Explained](https://virtuecpas.com/pre-revenue-startup-valuation-methods-explained/)
- KingsCrowd, [What Startup Revenue Multiples Look Like in 2026](https://newsletter.kingscrowd.com/p/what-startup-revenue-multiples-look-like-in-2026) — secondary
- Iconic, [What Drives ISP Valuation Multiples in 2026?](https://iconic.co/blog/isp-and-fiber-business-valuation-multiples/) — secondary
- Morgan Lewis, [Data Center 2026 Outlook](https://www.morganlewis.com/pubs/2025/12/data-center-2026-outlook-energy-infrastructure-and-connectivity) — 2025-12
- CVA, [Deep Tech M&A and Capital Report, Mid-Year 2026](https://www.vision-connected.com/wp-content/uploads/2026/06/CVA-Deep-Tech-MA-and-Capital-Report-Mid-Year-2026.pdf) — PDF not opened, figures via search summary
