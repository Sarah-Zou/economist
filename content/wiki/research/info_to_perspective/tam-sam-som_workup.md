# TAM, SAM, SOM — Working File

**Concept:** TAM, SAM, SOM · Rank 2 · P1 · Go-to-Market · `/wiki/go-to-market/tam-sam-som`
**Workup date:** 2026-08-27 · **Status:** scaffolding, not prose

> **Assumption stated:** The Editorial Calendar sheet dates rank 1 (Pre-Seed/Seed/Series A) at 2026-08-26, which was completed yesterday. Rank 2 therefore falls on today. I used the calendar's own dates, not the `first_draft/` filename dates, which run on a different (earlier) sequence.

---

## 1. Practitioner brief — where the real disagreement is

The fight is not top-down vs. bottom-up. Everyone has already conceded that. Ian Taylor (Pear VC) states the settled position plainly: use top-down only to sanity-check the magnitude of a bottom-up estimate ([Pear-sourced summary via Waveup](https://waveup.com/blog/tam-sam-som/)). The live disagreements are three:

**(a) Is TAM a measurement or a forecast of your own behavior?** The 2014 Gurley–Damodaran exchange is still the cleanest statement of this. Damodaran priced Uber against the global taxi and limo market at $100B with a 10% share cap, arriving at a $5.9B valuation against a $17B market price. Gurley's rebuttal argued Uber competed with *car ownership* — 1B cars × ~$6,000/yr all-in cost = a $6T reference market — and put TAM at $450B–$1.3T, i.e. ~25x Damodaran's implied opportunity ([Above the Crowd, 2014-07-11](https://abovethecrowd.com/2014/07/11/how-to-miss-by-a-mile-an-alternative-look-at-ubers-potential-market-size/) — read the primary, the derivative summaries misquote the range).

Gurley's own framing is the part everyone drops: he opens on **precision vs. accuracy**. A DCF outputs two decimal places; its accuracy is "not very high." That distinction, not the TAM number, is the transferable idea. Note also that Gurley was directionally right for partly the wrong reason — much of Uber's eventual value came from food delivery, a market neither man sized. The lesson founders actually extract ("TAM is created, not found") is the one most likely to be abused.

**(b) Has market *structure* replaced market *size*?** David Haber (a16z) argues that in vertical AI, market structure is the new TAM: a $600B nurse-payroll TAM is worth nothing if Epic controls the data, while a $2B niche with fragmented incumbents and heavy BPO spend is the better place to build ([Euclid Ventures interview](https://insights.euclid.vc/p/david-haber-a16z-in-vertical-ai-market-structure-is-the-new-tam)). This sits in direct tension with Don Valentine's Sequoia doctrine — markets so big that management can't get in the way. Both are still repeated, often by the same investor in the same meeting.

**(c) What is TAM *for*, institutionally?** The S-1 answer is: underwriter ammunition. SpaceX's S-1 (filed 2026-05-20) claims "the largest actionable total addressable market in human history," quantified at $28.5T: **$26.5T AI** (of which $22.7T enterprise applications, $2.4T infrastructure, $760B consumer subscriptions, $600B advertising), **$1.6T Connectivity** ($870B Starlink Broadband, $740B Starlink Mobile), and **$370B Space** ([SEC filing](https://www.sec.gov/Archives/edgar/data/1181412/000162828026036936/spaceexplorationtechnologi.htm); [Fortune, 2026-05-20](https://fortune.com/2026/05/20/spacex-ipo-filing-s1-total-addressable-market-make-life-multiplanetary/)). $28.5T is on the order of annual US GDP, and the estimates exclude China and Russia. Against 2025 revenue of $18.7B and a $2.6B operating loss, the rocket company's rocket market is 1.3% of its own TAM slide — 93% of it is AI. The TAM slide is not describing the business; it is describing the story the underwriters need to sell.

## 2. What conventional wisdom gets wrong

**The received advice:** "Do a bottom-up TAM. Never say 1% of a $10B market." Repeated because it is *cheap to teach* and correctly identifies a real tell — a founder who can't decompose price × ICP volume hasn't done the work.

**Where it breaks:** bottom-up is only more honest than top-down when the denominators are observable. For a category-creating infrastructure business, the bottom-up inputs — installed base you can actually reach, attach rate, price per unit per year — are exactly the numbers you don't have yet. Bottom-up then produces a *falsely precise* number that survives diligence better than an honest range, which is worse than a top-down estimate everyone discounts on sight. The discipline is real; the output is not more accurate, only more defensible. Those are different properties and the advice conflates them.

**Second failure:** the advice treats analyst market reports as a neutral backstop. In sensing they are not remotely convergent — see §3.

## 3. Factual triangulation

| Fact | Figure | Source & date |
|---|---|---|
| SpaceX S-1 TAM | $28.5T total: $26.5T AI / $1.6T Connectivity / $370B Space; excl. China & Russia | [SEC S-1](https://www.sec.gov/Archives/edgar/data/1181412/000162828026036936/spaceexplorationtechnologi.htm), filed 2026-05-20 |
| SpaceX actuals for contrast | $18.7B 2025 revenue; –$2.6B operating loss; $6.6B adj. EBITDA; 10.3M Starlink subs @ 2026-03-31 | same S-1 |
| Damodaran Uber valuation (2014) | $5.9B vs. $17B market price; $100B TAM, 10% share cap | [Above the Crowd](https://abovethecrowd.com/2014/07/11/how-to-miss-by-a-mile-an-alternative-look-at-ubers-potential-market-size/) quoting [FiveThirtyEight, 2014-06-18](http://fivethirtyeight.com/features/uber-isnt-worth-17-billion/) |
| Gurley Uber TAM (2014) | $450B–$1.3T (~25x Damodaran); car-ownership reference market $6T = 1B cars × $6k/yr | [Above the Crowd, 2014-07-11](https://abovethecrowd.com/2014/07/11/how-to-miss-by-a-mile-an-alternative-look-at-ubers-potential-market-size/) |
| McKinsey/AT&T cell phone forecast (1980, for 2000) | Predicted 900k US subscribers; actual 109M — off by >100x | cited in Gurley 2014; **[UNVERIFIED]** at source |
| **DAS market, 2026 — same year, four firms** | **$0.67B / $785M / $823M / $2.8B** | [imarc](https://www.imarcgroup.com/distributed-acoustic-sensing-market), [Coherent](https://www.coherentmarketinsights.com/market-insight/distributed-acoustic-sensing-market-3366), [Business Research Insights](https://www.businessresearchinsights.com/market-reports/distributed-acoustic-sensing-das-market-119599), [Market Growth Reports](https://www.marketgrowthreports.com/market-reports/distributed-acoustic-sensing-das-market-106576) — all 2026 |
| DAS CAGR range | 9.3%–13.5% | same set, 2026 |
| Global deployed fiber | >5 billion km | [The Network Installers, 2026](https://thenetworkinstallers.com/blog/fiber-optic-statistics/) — **[UNVERIFIED]**, single secondary source, no methodology |
| Deep tech equity funding, Jan–Jul 2026 | $348B across ~1,380 rounds, +87% YoY | [Tracxn](https://tracxn.com/d/sectors/deep-tech/__fGHuXPykiPXNSK23Om0N3Dmr3SlBCa5i6U3rcbQ_2dA) — vendor data, directional |
| "60% of decks feature inflated TAM" | 60% | Blog-sourced, no underlying study located — **[UNVERIFIED]** |
| "Bottom-up is 2x more credible to investors" | 2x | Content-marketing claim — **[UNVERIFIED]** |

**The headline finding for our purposes:** the highest and lowest published DAS market estimates *for the same calendar year* differ by roughly 4.2x. Not forecast years — the current year. Any SAM built by taking a percentage of "the DAS market" inherits a 4x error bar before a single assumption of the founder's own is applied.

## 4. Rough structure — 6 bullets to attack

1. **Claim.** TAM/SAM/SOM is not an estimate of a market. It is a disclosure of which market you believe you are in — a positioning statement wearing a number's clothes.
2. **Mechanism.** Gurley's precision-vs-accuracy distinction, applied to sizing: all the *accuracy* lives in the boundary choice at the TAM layer, which is unfalsifiable; all the *precision* is added downstream. SAM and SOM look like arithmetic but only rescale an unverified premise, and each decimal place makes the premise harder to see.
3. **Sharpest example.** DAS, 2026: $0.67B to $2.8B across four analyst firms, same year (§3). A fiber-sensing founder's "we're 5% of the DAS SAM" is a number whose error bar exceeds its value.
4. **Counter-case.** The framework still does real work as a *disqualifier*. Gurley's number wasn't right, but Damodaran's boundary was demonstrably wrong, and the exercise surfaced that. Cheap way to catch a category error.
5. **Structural turn.** Haber's market-structure argument: who owns the data, how fragmented the incumbents, what's the current spend line being displaced. For infra: who owns the fiber, who holds the right-of-way, whose budget line does this come out of.
6. **Decision this changes.** For an infrastructure founder, replace SOM with a **deployment-constrained capacity ceiling**: how much revenue can physically be brought online per year given capex, install crews, and fiber access — regardless of demand. That's the binding constraint, and it's knowable.

## 5. Debate — five attacks

**Skeptical operator.** "You're overcorrecting. Nobody funds on the TAM slide; it's a filter, not a thesis. Building a whole page on 'TAM is theater' teaches founders to sneer at an exercise they still must perform competently." — **Lands, partially.** It corrects the tone, not the claim. Fold it in: the page should teach doing it *well and cheaply*, then say plainly what it can and cannot tell you. Don't argue for abandoning it.

**Technical founder.** "Your capacity-ceiling framing assumes deployment is the constraint. For a software-differentiated sensing company the constraint is interrogator cost curve and signal-processing accuracy — capacity is rentable." — **Lands.** Weakens bullet 6 from a universal to a conditional. Reframe: identify *your* binding constraint and let SOM be that number. Capacity is the answer for asset-heavy deployment models specifically.

**VC.** "Missing: TAM growth rate and why now. A $2B market compounding 30% with a regulatory forcing function beats a static $40B one, and your framing never mentions time." — **Lands hard.** The static-snapshot critique is the biggest gap in the structure. Also missing: TAM as a *ceiling on outcome size* — the reason a fund with a power-law return model cares at all, independent of accuracy.

**CFO buyer.** "You've written this from the seller's side. On my side TAM is irrelevant; what matters is which budget line this displaces, whether it's opex or capex, and whether I'm underwriting a vendor who'll exist in five years. Your 'market' is my procurement category — and if there isn't one, my TAM for you is zero regardless of the analyst report." — **Lands, and it's the most useful attack.** Suggests a real addition: *if no procurement category exists, SAM is the count of buyers willing to create one.* That is a smaller, harder, more honest number.

**Where the advice is dangerous.** "Expand your TAM boundary — Gurley was right about Uber." This is survivorship bias handed to founders as method. It licenses redefining the market whenever the honest number is disappointing, and it is unfalsifiable in the moment. The version that actually hurts someone: a hardware/infra founder raises on an expanded TAM, then finds the expanded segment requires a different install base, different certification, and different buyers — and the capital was priced against a market they can't physically reach with the assets they just financed. Downside is asymmetric in capex-heavy businesses in a way it never was for Uber.

**Not engaged with at all:** (i) time — market growth rates, timing, why-now; (ii) the fund-math reason TAM exists, i.e. ceiling on a power-law outcome, which is a portfolio-construction argument rather than a truth claim; (iii) who *pays* for analyst market reports and how vendor sponsorship shapes the published numbers; (iv) non-VC readers — bootstrappers, grant and project-finance contexts, where sizing serves entirely different underwriting; (v) geography and regulation as hard TAM boundaries in infrastructure.

## 6. The wedge — where Sarah's position should sit

Standard advice tells founders that bottom-up sizing is the honest method. In deployed-infrastructure businesses that is backwards: bottom-up produces the *most* dangerous number, because it looks like arithmetic while quietly assuming an install base, an attach rate, and a price you have no operating basis for. The claim only someone running an IaaS/fiber-sensing company can make: **in asset-heavy infrastructure, SOM should be computed as a capacity ceiling, not a demand estimate** — the annual revenue you can physically bring online given capex per route-kilometer, crew throughput, and fiber access, which is bounded by your balance sheet and knowable to within a factor most demand estimates never achieve. Demand-side SOM is a claim about strangers; capacity-side SOM is a claim about your own operations, and it is the one that binds first. The corollary is uncomfortable and worth saying: for a company like hers, a bigger TAM slide does not raise the ceiling on next year's revenue at all — the ceiling is set by installed capacity, and every founder in this category knows it while presenting slides that pretend otherwise.

**Open questions — answer from operating experience before publishing:**

1. What is our actual capex per deployed route-kilometer and annual crew throughput ceiling, and does the capacity-ceiling SOM come out larger or smaller than the demand-side SOM we've been presenting? If it's larger, the wedge is wrong for us and I need to know that first.
2. In our own raise: did any investor pressure-test the SAM denominator, or did they only test bottom-up arithmetic *inside* an unexamined boundary? Concrete recollection needed — this determines whether the "boundary is the whole game" claim is observed or asserted.
3. Does a procurement category exist for fiber sensing at our target buyers, or are we creating one? If creating, the CFO attack in §5 is the real center of the page and the TAM discussion is secondary.

---

*Working file, ~2,000 words incl. tables and citations. Not for publication. 12 sources; 4 figures flagged [UNVERIFIED].*
