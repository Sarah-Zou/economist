# Edit Proposal — `concepts/fundraising/safe-notes.md`

**Reviewed:** 2026-08-29 | **Draft version:** lastUpdated 2026-07-16, readingTime 13
**Companion workup:** `safe-notes_workup.md` (same folder, 2026-08-29)

**Verdict:** the best mechanical explanation of SAFE conversion I have read on a founder-facing site — and it argues nothing. The worked example (L106–128) derives Company Capitalization and Safe Price with real share counts, which almost no public page does. But the page describes the instrument the way YC's user guide describes it, including YC's framing of who bears the cost. It has no market data, no stack, no disagreement, and a FAQ in which all six questions restate the body. Three fixes: **name the transfer, add the stack, delete the FAQ.**

---

## A. The one structural problem: the page states the key fact and doesn't charge it to anyone

Line 128, mid-paragraph, after the worked example:

> "YC's guide states post-money SAFEs are not diluted by *one another*, but they *are* diluted by the converting financing's new money."

That is the most important sentence on the page and it is written as a mechanical footnote in YC's own voice. It never says what it means: **because post-money SAFEs do not dilute each other, every incremental SAFE is charged entirely to founders, employees, and the option pool.** The page's own "Founder rule" (L28) tells the reader to model the whole stack, but never explains *why the stack behaves differently from intuition* — and then the worked example models exactly one SAFE.

So the page asserts its thesis in the Snapshot, and the only demonstration it offers is a single-instrument case where the thesis doesn't bite.

Everything in §B follows from fixing that.

---

## B. New arguments and numbers to add

### B1. The stack example the page is missing (highest-value addition)

Insert as a second worked example directly after the existing one, before §"How do SAFEs compare":

> ### Worked example: four SAFEs
>
> The single-SAFE case above understates the problem, because a post-money SAFE's ownership is fixed at signing and is **not** reduced by any SAFE that comes after it. Stakes add. A founder raising in increments sees four reasonable-looking decisions; the cap table sees one number.
>
> | SAFE amount | Post-money cap | Ownership sold | Cumulative |
> | ---: | ---: | ---: | ---: |
> | $400,000 | $8,000,000 | 5.00% | 5.00% |
> | $725,000 | $11,500,000 | 6.30% | 11.30% |
> | $1,200,000 | $16,000,000 | 7.50% | 18.80% |
> | $2,000,000 | $32,000,000 | 6.25% | **25.05%** |
>
> *Source: Hanson & Reaves, WilmerHale, 14 Apr 2026.*
>
> **25.05% is sold before the new money in the priced round dilutes anyone.** Two things to notice. First, the raise totals $4.325M — a normal pre-seed-through-bridge sequence, not an aggressive one. Second, **the $1.2M SAFE gives up more of the company (7.50%) than the $2.0M SAFE (6.25%)**, because ownership is set by the ratio, not the check. Check size is not a proxy for dilution, and founders who track "how much have we raised" rather than `sum(amount / cap)` will get this backwards every time.

*Why this matters:* the page currently offers only YC's two-SAFE example totalling 15% (L82), which is YC's number, chosen to be reassuring. A four-instrument stack at 25% is the realistic case — Carta notes pre-seed rounds above $2.5M typically stack ten or more instruments.

### B2. Name the transfer, and stage the disagreement honestly

The page has no controversy in it. There is a live, decade-old, on-the-record dispute here, and a practitioner page that omits it reads as an explainer. Insert after B1:

> ### Who pays for the predictability?
>
> The post-money form replaced the original 2013 pre-money SAFE in September 2018. Y Combinator's stated reason was that founders had begun raising entire standalone rounds on SAFEs rather than small bridges into a priced round, and that under the pre-money form neither side could say what an investor had actually bought. The post-money SAFE fixes ownership at signing, which is a real gain in legibility for both parties.
>
> The mechanism that delivers that legibility is anti-dilution. An investor whose percentage is fixed at signing is, by construction, protected against every SAFE issued afterward — and that protection is paid for entirely by common stock. Jose Ancer (Silicon Hills Lawyer) has argued since 2019 that this is a degree of early-stage anti-dilution protection with no real precedent in venture finance, and published a redlined alternative in 2021; Pillar Legal circulates a similar founder-risk memo. Carta's house framing is the opposite: post-money "provides more transparency than a pre-money SAFE, when ownership might be diluted by other SAFEs signed in the future."
>
> Both descriptions are correct, and they are the same fact. **The number is knowable because it is locked.** Predictability and anti-dilution are not two features; they are one feature seen from two sides of the table.
>
> The practical caution is against the wrong counterfactual. The alternative to a post-money SAFE in 2026 is not a pre-money SAFE — 91% of SAFEs on Carta are post-money, and asking for the pre-money form marks you as difficult for a term most investors will not concede. The realistic alternative is a priced seed, which brings a liquidation preference, protective provisions, and a board seat. Judge the post-money SAFE against that, not against a form the market has abandoned.

This is the section that makes the page hers rather than a restatement of the YC guide. It also satisfies the site's evenhandedness standard: YC's rationale is given in its strongest form before the critique.

### B3. "The cap is a floor on investor ownership, not a ceiling on founder dilution"

The page has the down-round mechanic in three places (L68, L119 fn, L161) and never lands the reframe. Founders read a cap as *the most I can lose*. It is the *least the investor can get*.

Replace the mushy L153 mistake bullet ("Calling the cap a valuation") with:

> - **Reading the cap as a ceiling on your dilution.** It is a floor under the investor's ownership. If the priced round's pre-money comes in *below* the cap, the SAFE converts at the lower number and the investor receives *more* than the cap-implied percentage — a $400,000 SAFE at an $8M cap converting into a $7M pre-money round takes 5.7%, not 5.0% (WilmerHale, Apr 2026). The cap constrains the investor only on the upside. On the downside it does nothing, and the shortfall lands on common.

That single bullet absorbs the "cap is not a valuation" point, the down-round point, and the misreading — three current locations collapsed into one that says more than all three.

### B4. Benchmark box — "is my cap normal?"

The page gives a founder no way to calibrate. Add after the Snapshot, replacing the orphaned "Key Facts" block (L143–148):

> ### What the SAFE market looks like in 2026
>
> | | Q2 2026 |
> |---|---|
> | Pre-seed rounds structured as SAFEs | **93%** (95% of dollars) |
> | Of those, post-money | **91%** |
> | Post-money SAFEs carrying a cap | **94%** (73% cap-only; 21% cap + discount) |
> | Median cap, SAFEs > $2.5M | **$35M**, up 40% YoY (75th pct ≈ $60M) |
> | 90th-percentile cap vs. median | 2.5×–3.5× |
> | Median founder ownership after Series A | **36%** (30.5% in physical industries; 37.5% digital) |
>
> Sources: Carta, *SAFE valuation caps Q2 2026* (2026-08-25); Carta, *Founder Ownership Report 2026* (2026-03-12, rounds 2021–25).
>
> The instrument question is settled — debating "SAFE or priced round" at pre-seed is debating a 7% market. The live questions are the cap, the size of the stack, and the side letter.

*Note the conflict:* WilmerHale (Apr 2026) puts SAFEs carrying both a cap and a discount at "approximately 30%"; Carta's H1 2026 data says 21%. Different populations and windows. If the page cites a figure, cite both and resolve neither — that is more credible than picking one.

### B5. New section — side letters, where "simple" stops

Currently pro rata appears three times as a dilution-offset mechanic (L128, L155, L186) and MFN appears only as a SAFE variant. The page never tells a founder that the negotiation they should worry about is not in the SAFE. Add after the comparison table:

> ### The terms that aren't in the SAFE
>
> The SAFE is four pages because the negotiated rights live in a side letter. Four recur:
>
> - **MFN.** Automatically upgrades the holder to the best terms given to any later SAFE investor before the priced round. One concession to a later investor propagates backward to everyone holding MFN — which means an MFN stack quietly removes your ability to price a bridge cheaply.
> - **Pro rata.** Standard ask above roughly $500K. It is not free: pro rata rights granted broadly at pre-seed consume Series A allocation that an incoming lead expects to take itself. This is a fundraising problem dressed as a governance term.
> - **Information rights.** Reporting obligations that begin before you have a finance function.
> - **Board observer seats.** Granted casually at pre-seed, awkward to remove later.
>
> None of these appear in the cap-table math, and all of them are live at the Series A.

### B6. New section — the QSBS clock (material omission)

For a page whose organizing insight is *a SAFE is not stock*, the largest practical consequence of that fact is absent. Add to §"When does the SAFE framework break down?":

> - **The QSBS clock does not start when the money arrives.** A SAFE is a contractual right, not stock, so the Section 1202 holding period generally begins at **conversion**, not at the wire. Under the One Big Beautiful Bill Act, for stock acquired after 4 July 2025 the exclusion is tiered — 50% at three years, 75% at four, 100% at five — with the per-issuer cap raised from $10M to $15M and the gross-asset ceiling from $50M to $75M. A SAFE that sits unconverted for two years is two years not counted toward any of those tiers. This falls hardest on companies with long paths to a priced round. Confirm treatment with tax counsel; the analysis is fact-specific and the SAFE's own terms matter.

Verified against Perkins Coie, Baker Tilly, Holland & Knight and Grant Thornton client alerts (all Jul 2025) — the OBBBA figures are safe to state. The *SAFE-specific* conclusion (clock starts at conversion) is the consistent practitioner reading but is not a statutory holding; keep the counsel hedge.

### B7. The wedge — cap-setting when the money buys equipment

This is the section only she can write. **It must not duplicate the "Not every cost should be financed with equity" section already proposed for `pre-seed-seed-series-a.md`** — that one argues *which instrument*. This one argues *what number goes in the cap*. Cross-link rather than restate.

> ### Setting a cap when part of the raise becomes equipment
>
> A valuation cap prices a claim on future enterprise value. That is a clean trade when the money buys engineers and the resulting asset *is* the enterprise. It is a worse trade when a material share of the raise converts into physical assets that carry their own, much cheaper financing market and do not create enterprise value at the same multiple.
>
> The consequence is that the standard advice — *take the extra $500K, it's the same terms* — is more expensive for an asset-heavy company than for a software company. Software's marginal raise buys more of the thing being valued. An infrastructure company's marginal raise frequently buys a depreciating asset at a venture cost of capital.
>
> The evidence that this is priced in somewhere: at Series A, founders in physical industries hold a median **30.5%** against **37.5%** in digital industries (Carta, Mar 2026). Seven points, and round sizes alone do not explain it.
>
> Two operating implications:
>
> 1. **Index cap step-ups to contracted revenue and completed deployments, not to elapsed quarters.** Software caps step up on a roughly time-based rhythm because progress is roughly continuous. Infrastructure progress is lumpy and contractual: the events that change what the company is worth are a signed offtake and a working deployment. A cap set on a calendar between those events is set on no information.
> 2. **The stack costs more here because it sits longer.** Longer time-to-priced-round means more instruments accumulate at stale caps *and* more months off the QSBS clock. Both effects compound with the same variable.
>
> See also: [choosing between equity and asset-backed capital in the first place](/fundraising/pre-seed-seed-series-a).

**Before publishing, answer from your own operating experience:** what fraction of your own use-of-funds was uncollateralizable, and did any investor argue the cap down on the grounds that capex-heavy spend doesn't create enterprise value at the same multiple? If none did, the mispricing is real and unpriced — which is a stronger claim than the section currently makes. If one did, say who and what number they used.

---

## C. Density edits, line by line

The FAQ is the headline finding: **six questions, six restatements of the body, zero new information.**

| Line(s) | Action | Words |
|---|---|---|
| L166–190 | **Delete the entire FAQ.** Q1 = L18. Q2 = L119–128. Q3 = L48. Q4 = L160. Q5 = L128. Q6 = L141. Every answer already exists upstream, usually better phrased. | **~330** |
| L143–148 | Dissolve "Key Facts" → replaced by benchmark table (B4). The YC 15% bullet duplicates L82; the "may never convert" bullet duplicates L160. | ~120 |
| L152 | Delete "Calling the SAFE debt" — third statement of the naming correction after L18 and the comparison table rows | ~35 |
| L153 | Replace with the floor/ceiling bullet (B3) | net 0 |
| L155 | Delete "Treating cap-implied ownership as final" — fourth statement of the 6.25%→5.2% result | ~40 |
| L44–52 | §"Why do SAFEs matter to founders?" is four bolded paragraphs; the second and fourth make one point ("dilution is deferred in accounting, not in economics"). Merge. | ~70 |
| L64 | The cap-plus-discount aside is stranded under the form table; move into B4 with the 21%/30% prevalence conflict | net 0 |
| — | **Reclaimed** | **~595** |

Additional notes:

- **The Snapshot is doing two jobs.** L16–30 is 380 words and contains the definition, the naming correction, the rationale, the formula, the founder rule, *and* the legal disclaimer. The disclaimer (L30) duplicates the educational note at L202 — delete L30.
- **Hedge audit.** "usually," "generally," "may," "can," "normally" appear ~30 times. Some are load-bearing (securities law, tax). Most are not: L40, L42, L68, L70 each carry two. An unhedged sentence with a source and a date is stronger than a hedged one without.
- **Every number needs its date inline.** L146 cites Carta Q1 2026 with no date in the sentence; it is now two quarters stale (see D).
- **The comparison table's "Valuation today" row** (L137) is the mushiest line on the page — "Usually deferred; may have cap/discount" says nothing. Either give the row real content or cut it to five rows.

---

## D. Staleness

- **L146 and L200 cite Carta *State of Pre-Seed Q1 2026*.** Q2 2026 published 2026-08-13, and the SAFE-specific cap data published 2026-08-25. Update both. The Q2 numbers are also sharper: 93% of rounds and 95% of dollars, versus the current page's negative framing ("convertible notes fell to ~7%").
- **`lastUpdated: "2026-07-16"`** → `"2026-08-29"`.
- **`readingTime: 13`** → `15` after these edits (net +~400 words: ~1,000 added, ~595 cut).
- **L204–211 forward-links comment is stale.** `convertible-notes.md`, `startup-valuation-methods.md`, `dilution-cap-tables.md`, `term-sheets.md` and `liquidation-preferences.md` all now exist in `concepts/fundraising/`. Convert the comment block to live links and delete it.

---

## E. What I would not add

- **A "SAFE vs. convertible note" expansion.** `/fundraising/convertible-notes` exists; the comparison table (L132–139) is the right depth for this page. Resist growing it.
- **Accounting treatment (liability vs. equity classification).** Real, and it matters for debt covenants — but it is a different reader and would unbalance the page. Candidate for its own future entry.
- **Non-US instruments (ASA, BSA-AIR, CLN).** Out of scope for a page that declares itself US post-money in the Snapshot.
- **The acquisition-before-conversion case.** The greater-of provision and priority stack are covered adequately at L37 and L40. Deepening it serves investors, not the page's stated reader.

---

## Sources for all proposed additions

- [Carta, *In the pre-seed market, valuation caps on new SAFEs keep getting bigger*](https://carta.com/data/safe-valuation-caps-q2-2026/) — 2026-08-25
- [Carta, *Founder Ownership Report 2026*](https://carta.com/data/founder-ownership-2026/) — 2026-03-12
- [Carta, *State of Pre-Seed: Q2 2026*](https://carta.com/data/state-of-pre-seed-q2-2026/) — 2026-08-13
- [WilmerHale (Hanson & Reaves), *Giving Away the Farm with SAFEs*](https://www.wilmerhale.com/en/insights/publications/20260414-giving-away-the-farm-with-safes) — 2026-04-14
- [Silicon Hills Lawyer, *Why Startups Shouldn't Use YC's Post-Money SAFE*](https://siliconhillslawyer.com/2019/05/01/startups-shouldnt-use-yc-post-money-safe/) — 2019-05-01
- [Silicon Hills Lawyer, *A Fix for Post-Money SAFEs: The Math and a Redline*](https://siliconhillslawyer.com/2021/12/08/fixed-post-money-safe-math-model/) — 2021-12-08
- [Wilson Sonsini, *Y Combinator Releases New "Post-Money" Forms of Safes*](https://www.wsgr.com/en/insights/y-combinator-releases-new-post-money-forms-of-safes.html) — 2018
- [Pillar Legal, *Y Combinator's Post-Money SAFE: Risks for Founders*](https://www.pillarlegalpc.com/wp-content/uploads/2024/07/Y-Combinators-Post-Money-SAFE-Risks-for-Founders-Final-2023-11-7-clean-V2.pdf)
- [Perkins Coie, *Significant Changes by the OBBBA to Section 1202*](https://perkinscoie.com/insights/update/significant-changes-one-big-beautiful-bill-act-qualified-small-business-stock) — Jul 2025
- [Holland & Knight, *OBBBA Increases Tax Benefits for QSBS*](https://www.hklaw.com/en/insights/publications/2025/07/one-big-beautiful-bill-act-increases-tax-benefits-for-qualified-small) — Jul 2025
- [Montague Law, *SAFE side letter clauses explained*](https://montague.law/blog/safe-side-letter-clauses-explained-mfn-post-money-pro-rata-information-rights-board-observers-and-why-simple-safes-stop-being-simple/)
- [1984 Ventures, *SAFE side letters*](https://1984.vc/docs/founders-handbook/safe-side-letters)
