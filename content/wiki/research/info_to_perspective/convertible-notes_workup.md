# Convertible Notes — Practitioner Workup

**Concept:** Convertible Notes (calendar rank 5, P1, Fundraising) · **Slug:** `convertible-notes` · **URL:** `/fundraising/convertible-notes`
**Workup date:** 2026-08-30 · **Existing draft:** `research/first_draft/2026-07-16_convertible-notes_ChatGPT.md`
**Assumption stated:** the calendar row dated 2026-08-30 is Convertible Notes (rank 5); every row reads "Draft Complete," so I treated the date as authoritative and this as a perspective pass, not a first draft. This page is the natural home for the two things the `safe-notes` workup explicitly left unengaged: **non-US instruments** and **debt classification / covenant interaction**.

---

## 1. Practitioner brief — where the real disagreement is

**The note did not lose; it retreated to the jobs it was designed for.** Convertible notes fell to 7% of pre-seed rounds and 8% of pre-seed dollars on Carta in Q1 2026, a record low ([Carta, State of Pre-Seed Q1 2026](https://carta.com/data/state-of-pre-seed-q1-2026/); Q4 2025 was 7% of deals / 11% of dollars). But the instrument was invented for bridge financing inside existing portfolios and only later borrowed for seed rounds ([Clerky handbook](https://handbooks.clerky.com/legal-concepts/fundraising#convertible-notes)). What collapsed was the borrowed use. The original use — bridges, cross-border, and investors who want seniority — is intact and, per CRV, median post-seed bridge note sizes hit new highs through 2025 ([CRV, 8 May 2026](https://www.crv.com/content/convertible-notes)).

**Tension 1 — maturity is a bug at seed and a feature in a bridge.** Same clause, opposite sign. At pre-seed the maturity date manufactures a default risk against a timeline the founder doesn't control; in a bridge from an existing investor it is the accountability device both sides actually want. Most practitioners treat maturity as uniformly bad. CRV explicitly does not, and they are right: the question is who holds the note and whether the next round is a forecast or a plan.

**Tension 2 — the extension is the real term.** Repayment at maturity is rare; the standard outcome is a negotiated extension of 6–12 months in exchange for a lower cap, higher interest, or warrants ([Allied Venture Partners](https://www.allied.vc/guides/what-happens-when-convertible-notes-mature); [CRV](https://www.crv.com/content/convertible-notes)). So the economics of a note are not set at signing — they are set at the renegotiation, which the founder enters from maximum weakness. A note's headline cap is a first offer, not a price. Nobody writes this on the page.

**Tension 3 — interest is not optional and not free.** A note is debt, so it must bear interest, and setting the rate below the IRS Applicable Federal Rate risks imputed-interest consequences (CRV). Rates run roughly 3–8% in the startup range; 2026 SEC filings from micro-caps show 8%, 8%→15% step-ups, 12%, and 10% OID structures, which is the distressed end of the same instrument ([SEC EDGAR full-text, FY2026 10-Qs](https://efts.sec.gov/LATEST/search-index?q=%22convertible+note%22)). On a $1M note at 6% held 24 months, ~$124K of accrued interest converts alongside principal — small in isolation, meaningful when stacked.

**Tension 4 — seniority is the honest reason investors ask.** The polite version is "we like structure." The real version: a note sits senior to equity in liquidation, so in the downside the noteholder is a creditor and the SAFE holder is not ([Cooley GO](https://www.cooleygo.com/convertible-debt/)). CRV observes this preference clusters among investors who have taken portfolio losses. This is a risk-transfer term dressed as a documentation preference.

**Tension 5 — the instrument is regionally, not globally, obsolete.** SAFEs are a US artifact. European frameworks have direct analogs only for convertible loans, and UK investors have a tax reason to refuse SAFEs: an Advance Subscription Agreement preserves SEIS/EIS relief (long-stop ≤6 months), a SAFE does not ([Lewis Silkin](https://www.lewissilkin.com/en/insights/convertible-loan-notes-and-or-advance-subscription-agreements-as-a-source-of-emergency-funding-faqs); [Carta UK](https://carta.com/uk/en/learn/startups/fundraising/convertible-securities/)). Orrick separately flags convertible loans as a problem for startups taking public/grant money ([Orrick, Jan 2026](https://www.orrick.com/en/Insights/2026/01/Is-Your-Startup-Looking-for-Public-Money-Then-Convertible-Loans-Might-Be-a-Problem)) — directly relevant to any infra company mixing grants with private capital.

**Tension 6 — the covenant problem nobody puts on a wiki page.** Convertible notes are long-term liabilities on the balance sheet until conversion ([Kruze](https://kruzeconsulting.com/convertible-note-balance-sheet/)). Venture lenders almost always require insider convertible notes to be subordinated to the credit facility, and future notes must fit inside "Permitted Indebtedness" or the debt covenant blocks them ([DLA Piper, May 2024](https://www.dlapiper.com/en/insights/publications/2024/05/structuring-for-convertible-notes-in-venture-lending-transactions-key-considerations)). **A note taken today can constrain equipment or asset-backed debt tomorrow.** A SAFE cannot.

## 2. What conventional wisdom gets wrong

- **"Notes are obsolete — just use a SAFE."** Repeated because US pre-seed is 93% SAFE and because YC's form is free. Breaks the moment you have a European investor, a grant-funded balance sheet, or an existing investor bridging you.
- **"The maturity date is the main risk."** The main risk is the *renegotiation* the maturity date schedules. Founders defend the date and give away the cap.
- **"Notes are more investor-protective than SAFEs, so they're worse for founders."** Not uniformly. A post-money SAFE hands investors permanent one-sided anti-dilution against every later convertible; a note with a fixed cap and 24-month maturity may cost less in expectation than a stale post-money SAFE stack. The comparison is instrument-vs-instrument-at-these-terms, not category-vs-category. [UNVERIFIED as a general claim — worth modeling before publishing.]
- **"Target 24 months of maturity."** CRV's advice, and reasonable for software. For an infra company whose next priced round waits on a deployment, 24 months may be structurally too short. No primary benchmark exists for hardware/infra maturity norms. **[UNVERIFIED]**
- **"Falling rates killed the note."** CRV argues the 2022–23 rate environment made note coupons attractive and the easing environment removed that pull. Directionally plausible, causally unproven — the SAFE share was rising through both regimes.

## 3. Numbers to anchor the page

| Fact | Value | Source / date |
|---|---|---|
| Convertible notes, share of pre-seed rounds | 7% (8% of $), record low | Carta, Q1 2026 |
| Prior quarter | 7% of deals / 11% of $ | Carta, Q4 2025 |
| Seed-stage split | ~64% SAFE / 27% priced / ~10% note | Carta via CRV (Q3 2024 base) |
| Rounds >$5M at seed | ~70% priced equity | Carta via CRV |
| Pre-seed market size | $3.19B / 11,500+ instruments | Carta, Q2 2026 (pub. 13 Aug 2026) |
| Avg. instrument size | $276K, +27% YoY, 4-yr high | Carta, Q2 2026 |
| AI share of pre-seed dollars | 49% (H1 2026); 50% (FY2025) | Carta, Q2 2026 |
| Median cap, pre-seed <$250K | $7.5M | Carta, Q2 2025 |
| Typical note interest | 3–8%; distressed micro-cap filings 8–15% + OID | CRV; SEC FY2026 10-Qs |
| Typical discount | 15–25%, 20% modal | CRV / market convention |
| Maturity norm | 18–24 months (36 in bio/medtech) | CRV; practitioner guides |
| QSBS clock | starts at **conversion**, not at wire | [Shay CPA](https://shaycpa.com/safe-notes-accounting-tax-rules-and-qsbs-issues-startup-founders-need-to-know/); [Withum](https://www.withum.com/resources/do-safes-qualify-as-stock-for-purposes-of-section-1202/) |
| §1202 post-OBBBA tiers (stock issued after 4 Jul 2025) | 50% at 3 yrs / 75% at 4 / 100% at 5; cap greater of $15M or 10× basis | [Bernstein, 2026](https://www.bernstein.com/our-insights/insights/2026/articles/when-it-comes-to-qsbs-timing-is-everything.html) — **verify against statute before publishing** |

## 4. Rough structure (scaffolding to attack)

1. **Claim:** the note is not a worse SAFE; it is a different instrument that lost one job (US pre-seed) and kept three (bridge, cross-border, seniority-seeking capital).
2. **Mechanism:** debt classification does the work — it creates maturity, interest, liquidation seniority, and a balance-sheet liability, and each of those is a feature in one context and a defect in another.
3. **Sharpest example:** the maturity renegotiation. A note that hits 24 months unconverted converts the founder from borrower to supplicant; the extension is priced at a lower cap plus warrants, so the true cost of the note is set at month 24, not month 0.
4. **Counter-case:** for 93% of US pre-seed founders this is all academic — the market has one answer and shopping instruments is a waste of the two weeks it costs.
5. **Second counter-case:** the note's "defects" are what make it legible to non-US investors, grant agencies, and lenders. Legibility is worth something when your capital stack has more than one kind of provider.
6. **Asymmetry to name:** a SAFE is invisible to a lender; a note is a liability that must be subordinated or permitted. Instrument choice at pre-seed constrains debt capacity at Series A.
7. **Decision this changes for an infra founder:** whether your first $1M forecloses the asset-backed facility you'll need for deployment capex.

## 5. Attack from five sides

**Skeptical operator.** "You're writing a wiki page about a 7% instrument. Optimizing here is procrastination — the note or the SAFE won't decide anything; closing the round will." *Lands, partly.* It caps the page's ambition: this should be a decision-rule page ("use a note when X"), not a treatise. But the 7% is concentrated exactly where an infra founder sits — bridges, grants, cross-border — so the base rate misleads for this reader. Say that explicitly.

**Technical founder.** "Seniority is theater. If we fail, there's nothing to be senior to — the assets are worth pennies and the note gets zero anyway." *Doesn't fully land, and that's the interesting part.* It's true in software and false in fiber. In an asset-heavy business there IS a recovery pool: installed fiber, interrogators, contracts. Debt seniority over a real asset base is not theater, which means notes are *more* consequential in infra than in SaaS. This inverts the usual advice and is the strongest thing on the page.

**VC.** "Missing: what the note signals. Accepting note terms in a SAFE market tells the next lead either that you couldn't get SAFE money or that your investor demanded protection. Diligence reads structure as information." *Lands.* Add a signaling paragraph. Also missing: conversion mechanics detail — qualified-financing thresholds, most-favored-nation clauses, and what happens on an acquisition before maturity, where notes typically carry a 1–2× repayment multiple that SAFEs handle differently.

**CFO buyer.** "I run vendor financial diligence. A convertible note maturing in nine months on a company asking me to sign a five-year sensing contract is a going-concern question, and my procurement policy may require a parent guarantee or escrow." *Lands hard, and is the page's most under-covered point.* For an infrastructure vendor, capital structure is a sales artifact. A dated liability on the balance sheet is legible to a buyer's finance team in a way a SAFE never is — that cuts both ways, and mostly against you.

**Where the advice turns dangerous.** "Take the bridge note from your existing investor, it's the fastest money" is the harmful line. Insider bridges concentrate negotiating power in the party who will also price your extension and sit across from your Series A lead; a low cap on insider paper can make the Series A unleadable. The second dangerous line is "just extend the maturity" — routine extensions are how a $2M bridge becomes a 30% conversion. The third, specific to infra: taking a note without checking your future lender's Permitted Indebtedness basket, which can cost you the asset-backed facility that was your actual cheapest capital.

**Not engaged with at all:** accounting classification mechanics (ASC 470 vs. 815, bifurcation of embedded derivatives, and what an auditor does at conversion); the *lender's* view of a SAFE — whether venture lenders are starting to treat post-money SAFE stacks as quasi-debt in underwriting; note conversion inside an M&A exit rather than a financing; secondary/transfer restrictions on notes; and revenue-based financing and project finance as the actual competing instruments for an asset-heavy company, which are absent from every SAFE-vs-note comparison written.

## 6. The wedge — where Sarah's position should sit

The claim only an infrastructure-economics operator makes: **the SAFE-vs-note debate is conducted entirely as a dilution argument, when for an asset-heavy company it is primarily a debt-capacity argument.** A SAFE is invisible to a future lender; a convertible note is a subordination negotiation and a line in a Permitted Indebtedness basket, so a $500K insider bridge taken casually at month 14 can price or foreclose the equipment facility that would have funded deployment at a fraction of equity's cost of capital (DLA Piper, 2024). Meanwhile the technical founder's dismissal — "seniority is meaningless because there's nothing to recover" — is a software intuition that fails in fiber, where there *is* a recovery pool, which makes note seniority materially more expensive here than the generic guides assume. The right rule for an IaaS/sensing company is therefore not "SAFE unless European," but: **price every convertible instrument against the asset-backed facility it might displace, and never sign a note whose maturity falls before a contracted deployment milestone converts into revenue you can borrow against.**

**Open questions Sarah must answer from her own operating experience before this is publishable:**

1. What does her actual capital stack look like on a 3-year view — is there a real asset-backed or contract-backed facility in the plan, and has any prospective lender told her what convertible paper they'd tolerate? Without that, the wedge is theory.
2. Has a customer's finance team ever raised her balance sheet or runway in procurement diligence? A single concrete instance turns the CFO-buyer section from plausible to authoritative.
3. Does her deployment timeline actually clear a 24-month maturity? If the honest answer is "no, first revenue-generating deployment is month 30," that number is the page's thesis and should be stated.

## 7. Sources

- [Carta — State of Pre-Seed Q1 2026](https://carta.com/data/state-of-pre-seed-q1-2026/)
- [Carta — State of Pre-Seed Q2 2026](https://carta.com/data/state-of-pre-seed-q2-2026/) (pub. 13 Aug 2026)
- [Carta — State of Pre-Seed Q2 2025](https://carta.com/data/state-of-pre-seed-q2-2025/)
- [Carta UK — Convertible securities: CLNs, ASAs and SAFEs](https://carta.com/uk/en/learn/startups/fundraising/convertible-securities/)
- [CRV — Convertible Notes for Startups (8 May 2026)](https://www.crv.com/content/convertible-notes)
- [Cooley GO — Convertible debt](https://www.cooleygo.com/convertible-debt/)
- [Clerky Handbook — Convertible notes](https://handbooks.clerky.com/legal-concepts/fundraising#convertible-notes)
- [DLA Piper — Structuring for convertible notes in venture lending transactions (May 2024)](https://www.dlapiper.com/en/insights/publications/2024/05/structuring-for-convertible-notes-in-venture-lending-transactions-key-considerations)
- [Kruze — Convertible notes on the balance sheet](https://kruzeconsulting.com/convertible-note-balance-sheet/)
- [Lewis Silkin — CLNs and ASAs FAQs](https://www.lewissilkin.com/en/insights/convertible-loan-notes-and-or-advance-subscription-agreements-as-a-source-of-emergency-funding-faqs)
- [Orrick — Public money and convertible loans (Jan 2026)](https://www.orrick.com/en/Insights/2026/01/Is-Your-Startup-Looking-for-Public-Money-Then-Convertible-Loans-Might-Be-a-Problem)
- [Allied Venture Partners — What happens when convertible notes mature](https://www.allied.vc/guides/what-happens-when-convertible-notes-mature)
- [The Startup Law Blog — Convertible notes complete guide (2026)](https://www.thestartuplawblog.com/convertible-notes-complete-guide/)
- [Withum — Do SAFEs qualify as stock under §1202?](https://www.withum.com/resources/do-safes-qualify-as-stock-for-purposes-of-section-1202/)
- [Shay CPA — SAFE notes: accounting, tax, QSBS](https://shaycpa.com/safe-notes-accounting-tax-rules-and-qsbs-issues-startup-founders-need-to-know/)
- [Bernstein — When it comes to QSBS, timing is everything (2026)](https://www.bernstein.com/our-insights/insights/2026/articles/when-it-comes-to-qsbs-timing-is-everything.html)
- SEC EDGAR full-text search, FY2026 10-Q/S-1 convertible note terms (interest-rate range triangulation)

**Cross-links:** `safe-notes` (§ tension 1, 5), `dilution-cap-tables`, `startup-valuation-methods`, `bootstrapping-vs-vc`, `hardware-as-a-service`, `term-sheets`, `liquidation-preferences`.
