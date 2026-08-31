# SAFE Notes — Practitioner Workup

**Concept:** SAFE Notes (calendar rank 4, P1, Fundraising) · **Slug:** `safe-notes` · **URL:** `/fundraising/safe-notes`
**Workup date:** 2026-08-29 · **Existing draft:** `research/first_draft/2026-07-15_safe-notes_ChatGPT.md`
**Assumption stated:** calendar row for 2026-08-29 is SAFE Notes; status column reads "Draft Complete" for every row, so I treated the date as authoritative and this as a perspective pass over the existing draft, not a first draft.

---

## 1. Practitioner brief — where the real disagreement is

**The instrument is no longer a choice; the terms are.** Q2 2026: 93% of pre-seed rounds on Carta were SAFEs (95% of dollars); 91% of those SAFEs were post-money; in H1 2026, 94% of post-money SAFEs carried a valuation cap, 73% cap-only and 21% cap-plus-discount ([Carta, 25 Aug 2026](https://carta.com/data/safe-valuation-caps-q2-2026/)). Debating "SAFE vs. priced round" at pre-seed is debating a settled question. The live questions are cap-setting discipline, stack size, and side letters.

**Tension 1 — "transparency" vs. one-sided anti-dilution.** Carta's own framing is that post-money "provides more transparency than a pre-money SAFE, when ownership might be diluted by other SAFEs signed in the future" (ibid.). Jose Ancer (Silicon Hills Lawyer) has argued since 2019 that this is precisely the defect: the post-money SAFE gives seed investors full anti-dilution against every subsequent convertible, protection "virtually unheard of in startup finance," and founders absorb 100% of it ([Silicon Hills Lawyer, 1 May 2019](https://siliconhillslawyer.com/2019/05/01/startups-shouldnt-use-yc-post-money-safe/); he later published a redlined "fixed" post-money form, [Dec 2021](https://siliconhillslawyer.com/2021/12/08/fixed-post-money-safe-math-model/)). Both descriptions are correct. Predictability *is* the anti-dilution — the number is knowable because it is locked. That is the sentence the wiki page should carry.

**Tension 2 — stacks are additive, and nobody's intuition is additive.** WilmerHale's worked example: four SAFEs of $400K/$725K/$1.2M/$2.0M at caps of $8M/$11.5M/$16M/$32M sum to **25.05%** given up before the new money dilutes anyone. The $1.2M SAFE gives up more (7.50%) than the $2.0M SAFE (6.25%) — bigger check ≠ bigger stake ([Hanson & Reaves, WilmerHale, 14 Apr 2026](https://www.wilmerhale.com/en/insights/publications/20260414-giving-away-the-farm-with-safes)). Peter Walker (Carta Insights) attributes over-dilution at the first priced round to "an over-reliance or an over-usage of SAFEs at many different valuation caps and an inability to track that dilution."

**Tension 3 — the down-round asymmetry is under-discussed.** If the priced round's pre-money is *below* the cap, the SAFE converts at the lower number and the investor gets *more* than the capped percentage: a $400K SAFE at an $8M cap converting into a $7M pre-money round takes 5.7%, not 5.0% (WilmerHale, ibid.). Founders model the cap as a ceiling on dilution. It is a floor on investor ownership. Not the same object.

**Tension 4 — "simple" ends at the side letter.** MFN, pro-rata, information rights and board-observer seats live outside the SAFE. Pro rata granted broadly at pre-seed consumes Series A allocation a lead wants for itself, which is a fundraising problem disguised as a governance term ([Montague Law, SAFE side letter clauses](https://montague.law/blog/safe-side-letter-clauses-explained-mfn-post-money-pro-rata-information-rights-board-observers-and-why-simple-safes-stop-being-simple/); [1984 Ventures founders handbook](https://1984.vc/docs/founders-handbook/safe-side-letters)).

**Tension 5 — the QSBS clock.** A SAFE is not stock. The Section 1202 holding period generally begins at conversion, not at wire ([Shay CPA](https://shaycpa.com/safe-notes-accounting-tax-rules-and-qsbs-issues-startup-founders-need-to-know/); [QSBS Expert](https://www.qsbsexpert.com/safe-notes-and-qsbs/)). Every month a SAFE sits unconverted is a month not counted. Practitioners disagree on edge cases (see §6). *[UNVERIFIED — do not state the post-2025 tiered QSBS thresholds without pulling the statute or a Big-4 memo; I did not verify the 3/4/5-year tiers or the gain cap here.]*

## 2. What conventional wisdom gets wrong

- **"SAFEs are founder-friendly."** They are *founder-fast*. Speed and legal cost are real; the economics of the post-money form are the most investor-protective of any common early instrument. The advice keeps getting repeated because YC gives the form away free and because founders experience the benefit (cash in weeks) immediately and the cost (dilution) at Series A, 18–30 months later.
- **"You can raise a little more later on a SAFE — it's cheap."** Each incremental post-money SAFE is charged entirely to founders and employees. There is no dilution-sharing with existing SAFE holders. Extending a raise by $500K at a stale cap is one of the highest-cost decisions available at pre-seed.
- **"Keep the total SAFE stack under 20–25%."** Widely repeated heuristic; I found no primary-source basis for the threshold. Treat as folk wisdom, not a benchmark. **[UNVERIFIED]**
- **"Cap and discount together protects the investor cheaply."** YC withdrew the combo form (Feb 2023 user guide) as it never recommended it. **Triangulation conflict:** WilmerHale says ~30% of SAFEs still carry both; Carta's H1 2026 data says 21%. Different populations and periods — cite both, resolve neither.

## 3. Verifiable numbers to anchor the page

| Fact | Value | Source / date |
|---|---|---|
| Pre-seed rounds structured as SAFEs | 93% (95% of $) | Carta, Q2 2026 (pub. 25 Aug 2026) |
| SAFEs that are post-money | 91% | Carta, Q2 2026 |
| Post-money SAFEs with a cap | 94% (73% cap-only, 21% cap+discount) | Carta, H1 2026 |
| Median cap, SAFEs >$2.5M | $35M, +40% YoY; 75th pct ≈ $60M | Carta, Q2 2026 |
| 90th pct cap vs. median | 2.5×–3.5× | Carta, trailing 6 quarters |
| Median founder ownership | 56% post-seed → 36% post-Series A | Carta Founder Ownership Report, 12 Mar 2026 (rounds 2021–25) |
| Series A founder ownership, **physical** vs. digital industries | **30.5%** vs. 37.5% | Same |
| Employee pool overtakes founders | Series C: 16.8% pool vs. 16.1% founders | Same |
| Four-SAFE stack example | 25.05% pre-new-money | WilmerHale, 14 Apr 2026 |

## 4. Rough structure (scaffolding to attack)

1. **Claim:** the post-money SAFE converted early-stage financing from a shared-dilution system to a founder-absorbed one, and the market adopted it in under eight years.
2. **Mechanism:** cap-implied ownership = amount ÷ cap, additive across SAFEs, immune to later converts, charged wholly to common.
3. **Sharpest example:** WilmerHale's 25.05% four-SAFE stack — with the $1.2M-beats-$2.0M inversion.
4. **Counter-case:** priced seeds cost real money and weeks, require a lead and a board, and the counterfactual for most pre-seeds is *no round*, not a cheaper one.
5. **Second counter-case:** a high enough cap makes the anti-dilution academic; the 2026 cap inflation ($35M median on large SAFEs) is founders capturing the AI-cycle surplus.
6. **Asymmetry to name:** the cap is a floor on investor ownership, not a ceiling on founder dilution — down rounds convert at the lower number.
7. **Decision this changes for an infra founder:** whether the raise is one instrument or two, and what the cap step-up is indexed to.

## 5. Attack from five sides

**Skeptical operator.** "You're litigating 9% of a cap table while ignoring the 100% failure case. Nobody died of dilution; they died of running out of money." *Lands, partially.* It reframes the page: dilution discipline is only interesting conditional on survival to a priced round — and infra businesses have a longer, lumpier path to that round. Keep the framing, add the conditional.

**Technical founder.** "Cap-setting advice assumes you can value the company. I can't. That's why the discount SAFE exists — it defers pricing to people with better information." *Lands.* And the page under-serves it: WilmerHale's own tables show the discount SAFE is worse for founders at low pre-money valuations and better at high ones. The honest answer is that cap vs. discount is a bet on your own trajectory, and the wiki should say so instead of defaulting to cap-only.

**VC.** "Missing: the SAFE is a *sorting* instrument, not just a pricing one. Post-money exists because pre-money SAFEs were unmodelable for funds with ownership targets. Kill it and you don't get founder-friendly pre-money SAFEs back — you get priced seeds with liquidation preferences, protective provisions, and a board seat at $2M." *Lands hard.* The relevant comparison is not post-money vs. pre-money SAFE; it is post-money SAFE vs. what actually replaces it.

**CFO buyer.** "None of this is my problem — until it is. Your cap table determines whether you exist in three years and whether I'm re-procuring a sensing platform mid-contract." *Partially lands.* This is the underrated link: for an infrastructure vendor selling multi-year contracts, cap-table durability is a procurement input. Vendor-viability diligence is real in infra procurement.

**Where the advice turns dangerous.** "Always negotiate the highest possible cap" is the most harmful line in the genre. A cap far above defensible value invites a down-round conversion (§Tension 3), can strand the round when a Series A lead reprices, and poisons the reference point for the next raise. The second dangerous line is "raise the extra $500K on the same terms" — stale caps are how 25% stacks get built one reasonable-sounding increment at a time.

**Not engaged with at all:** non-US instruments (ASA, BSA-AIR, CLN) and whether the US pattern generalizes; the *employee* side — option pool refreshes negotiated at Series A alongside SAFE conversion are jointly determined and never modeled together; accounting treatment (liability vs. equity classification) and its effect on covenants and debt raises; and what happens to a large SAFE stack when the next event is an *acquisition* rather than a priced round, where the greater-of provision and priority stack govern.

## 6. The wedge — where Sarah's position should sit

The specific claim only an infrastructure-economics operator makes: **a SAFE prices all capital as if it were fungible venture risk capital, but in an asset-heavy IaaS business a material share of any raise converts into depreciable, contract-backed physical assets that have their own financing market at a fraction of equity's cost of capital.** Selling 6% of enterprise value at a $12M cap to fund fiber deployment you could finance against the asset and its contracted revenue is a cost-of-capital error, not a dilution error — and Carta's 2026 data shows physical-industry founders arriving at Series A with 30.5% versus 37.5% for digital, a 7-point gap that has to be paid for somewhere. The operative recommendation is a **split raise**: SAFE only for the genuinely un-financeable portion (R&D, sensing algorithm work, GTM, proving the unit economics), asset-backed or contract-backed instruments for deployment capex. Second-order: because infra time-to-priced-round is longer, SAFE cap step-ups should be indexed to *contracted* revenue and deployment milestones rather than to elapsed quarters, and the QSBS clock cost of a long unconverted SAFE is larger here than in software.

**Three questions Sarah must answer from operating experience before this is publishable:**

1. In her own raise, what fraction of the use-of-funds was true venture risk versus financeable capex — and was asset-backed capital actually available to a pre-revenue fiber-sensing company on terms that beat equity, or is the split-raise argument correct in theory and unavailable in practice at pre-seed?
2. Did any investor push back on a lower cap on the grounds that the capex portion doesn't create enterprise value at the same multiple — i.e., does the market already price this, or is the mispricing real?
3. What did the SAFE stack actually cost her at conversion versus the pro-forma she modeled at signing — the gap between the two is the only number on this page that no other source can supply.

---

## Sources

- [Carta — In the pre-seed market, valuation caps on new SAFEs keep getting bigger (25 Aug 2026)](https://carta.com/data/safe-valuation-caps-q2-2026/)
- [Carta — Founder Ownership Report 2026 (12 Mar 2026)](https://carta.com/data/founder-ownership-2026/)
- [Carta — State of Pre-Seed Q2 2026](https://carta.com/data/state-of-pre-seed-q2-2026/)
- [WilmerHale — Giving Away the Farm with SAFEs (14 Apr 2026)](https://www.wilmerhale.com/en/insights/publications/20260414-giving-away-the-farm-with-safes)
- [Silicon Hills Lawyer — Why Startups Shouldn't Use YC's Post-Money SAFE (2019)](https://siliconhillslawyer.com/2019/05/01/startups-shouldnt-use-yc-post-money-safe/)
- [Silicon Hills Lawyer — A Fix for Post-Money SAFEs: The Math and a Redline (2021)](https://siliconhillslawyer.com/2021/12/08/fixed-post-money-safe-math-model/)
- [Carta — Pre-money vs. post-money SAFEs: A founder's guide](https://carta.com/learn/startups/fundraising/convertible-securities/pre-money-vs-post-money-safes/)
- [Y Combinator — Safe financing documents](https://www.ycombinator.com/documents)
- [SEC — Investor Bulletin on SAFEs](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-52)
- [Montague Law — SAFE side letter clauses explained](https://montague.law/blog/safe-side-letter-clauses-explained-mfn-post-money-pro-rata-information-rights-board-observers-and-why-simple-safes-stop-being-simple/)
- [1984 Ventures — SAFE side letters](https://1984.vc/docs/founders-handbook/safe-side-letters)
- [Shay CPA — SAFE notes: accounting, tax rules, and QSBS issues](https://shaycpa.com/safe-notes-accounting-tax-rules-and-qsbs-issues-startup-founders-need-to-know/)
- [QSBS Expert — SAFEs and QSBS](https://www.qsbsexpert.com/safe-notes-and-qsbs/)
- [Velawood — Post-Money Safe Does Not Mean Founders' Equity Is Safe](https://velawood.com/post-money-safe-does-not-mean-founders-equity-is-safe/)
- [CRV — SAFE Agreements for Startups (2026 Guide)](https://www.crv.com/content/safe-agreements-for-startups)
