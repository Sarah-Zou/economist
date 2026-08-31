# Edit Proposal — `concepts/fundraising/convertible-notes.md`

**Reviewed:** 2026-08-30 | **Draft version:** lastUpdated 2026-07-20, readingTime 14
**Companion workup:** `convertible-notes_workup.md` (same folder, 2026-08-30)
**Brief:** raise information density; answer three questions the page currently doesn't — (1) why the instrument exists and why founders accept it, (2) the full scenario ladder and where repayment is actually cash, (3) consolidated pros/cons and traps. **Length target: hold flat (~3,000 words).**

**Verdict:** the arithmetic is correct — I recomputed every figure in the worked example and the cap/discount indifference point, and all of it holds (interest buys 33,750 shares = 8.26% of note shares ✓; indifference at $10M pre-money ✓; noteholder 6.38% → 5.17% ✓). The problem is not accuracy. **The page teaches the reader to compute a conversion price three times and never tells them what to do.** It is a calculator, not a decision aid.

The single worst moment is L139. Having built one clean example, the page says the realistic case involves multiple notes, different dates, different caps, an option-pool increase — and then declines to show any of it: *"Treat the arithmetic as a teaching model."* The page raises the hard case and refuses it. That refusal is most of what reads as low density; it spends its credibility on the case the reader won't face and skips the one they will.

Three fixes: **explain the demand side, enumerate the states of the world, pay off the stack.**

---

## A. The structural problem: the page frames a choice the founder usually doesn't have

L18 and the FAQ at L185–187 both present the note as an item on a menu — "should we use a note or a SAFE?" — to be selected on the merits. But the page's own data (L153: notes are 7% of pre-seed rounds) tells you that for 93% of US pre-seed founders there is no menu, and for the remaining 7% the instrument was chosen by *someone else*: an accelerator with a standard form, a European investor whose tax relief a SAFE breaks, an existing investor bridging you who wants a maturity date.

The page already contains the proof and doesn't use it. **L154 cites Techstars' standard note** — $3M cap, 2-year term, 5% simple, 20% discount — and files it under "Key Facts" as trivia. That is not trivia. It is the single best evidence on the page that notes persist because *institutions with leverage hand you a form*, not because founders weigh instruments and pick debt.

Fixing this reframes the whole page from "which should I choose" to "this was handed to me — what am I actually holding, and what happens next." Everything in §B follows.

---

## B. New material

### B1. Why the instrument exists, and why founders accept it

Replace the current §"Why do convertible notes matter to founders?" opening (L60–62) with this. It answers your question (1) and costs about the same space it replaces.

> ## Why does this instrument still exist?
>
> Convertible notes were not designed for seed rounds. Investors built them for **bridge financings** — short loans to companies already inside a portfolio, carrying them to a priced round that was already in view. Startups later borrowed the structure for first money because the paperwork was lighter than a priced round. The SAFE then took that borrowed use away, which is why notes fell to 7% of US pre-seed rounds by Q1 2026.
>
> What collapsed is the borrowed use, not the instrument. The original use is intact, and it explains every place notes still appear:
>
> | Who offers a note | Why | What the founder's alternative actually is |
> | --- | --- | --- |
> | **An accelerator** | Standard form, issued at scale, non-negotiable. Techstars' published terms: $3M cap, 2-year, 5%, 20% discount. | Don't join the program. |
> | **An existing investor bridging you** | The maturity date is the point — it's an accountability deadline on a round that is supposed to be close. | A down round now, or run out of cash. |
> | **A European or cross-border investor** | Their legal system has a direct analog for convertible loans and none for SAFEs. In the UK, an Advance Subscription Agreement preserves SEIS/EIS relief and a SAFE does not — a tax reason, not a preference. | Lose the investor. |
> | **An investor who has taken losses** | A note ranks ahead of equity in a liquidation. They are buying seniority, not documentation style. | Lose the investor, or concede the term. |
>
> Notice what is missing from the right-hand column: *"use a SAFE instead."* The realistic counterfactual to a note is usually no money, or a worse round — which is why founders accept terms that look one-sided read cold.
>
> **The deeper reason is that the note's cost is back-loaded and state-contingent.** A SAFE's cost is dilution, which arrives at the priced round in the good state of the world. A note's distinctive costs — maturity pressure, a repricing negotiation, creditor priority — arrive only in the *bad* state, eighteen to twenty-four months out, when the round is late and cash is short. Founders are systematically bad at pricing costs shaped like that. The rest of this page is mostly about that bad state, because it is the part nobody models at signing.

*Sources to add:* Clerky handbook (notes originated as bridge instruments); Lewis Silkin (ASA/SEIS-EIS); CRV (seniority preference among loss-experienced investors); Orrick Jan 2026 (convertible loans as a problem for grant/public-money recipients — worth one line if you take non-dilutive funding).

---

### B2. The scenario ladder — and where repayment is actually cash

This is the largest gap on the page and the direct answer to your question (2). Right now "repayment" appears at L42, L74, L76, L89, L169 — five scattered mentions, no enumeration, and a reader cannot assemble the picture. Insert as a new section after the worked example.

> ## What actually happens to a note? Every outcome, best to worst
>
> A note has exactly one intended ending and six other ones. The document decides which, so read these against your signed terms rather than against what everyone says usually happens.
>
> | # | State of the world | What happens to the note | Cash out the door? | Who decides |
> | ---: | --- | --- | :---: | --- |
> | 1 | Qualified financing closes above the cap, before maturity | Converts at the cap price; noteholder gets more shares per dollar than new money | **No** | Automatic |
> | 2 | Qualified financing closes below the cap | The **discount** controls, not the cap — often more dilution than a cap-only mental model predicts | **No** | Automatic |
> | 3 | A round closes but is too small to be a "qualified financing" | Note stays outstanding as debt overhang beside new equity; new investors dislike it and usually force a renegotiation | **No** | Threshold definition |
> | 4 | Maturity arrives, no qualifying round | Negotiated extension — typically 6–12 months, repriced with a lower cap, higher interest, or warrants | **No** | Holder's consent |
> | 5 | Company is acquired before conversion | Change-of-control clause governs: repayment plus a premium, a cash multiple, or the greater of repayment and an as-converted payout | **Yes** | The clause you signed |
> | 6 | Maturity arrives and the holder elects repayment | Company owes principal plus accrued interest on demand and almost certainly cannot pay | **Yes** | Holder, unilaterally |
> | 7 | Insolvency or wind-down | Debt claim ranks ahead of all equity; directors' duties begin to run to creditors | **Yes** | Law, not the parties |
>
> **Three things this table is for.**
>
> **Cash repayment is real in three of seven states — and the ordinary "maturity arrived" case is not one of them.** The dangerous states are an acquisition (5), a holder who has written you off and wants a recovery or a tax loss (6), and insolvency (7). A page that tells you "notes almost always convert" is describing state 1 and ignoring the tail.
>
> **State 4 is the modal bad outcome, and it is where the note's real price is set.** The economics of a note are not fixed at signing. They are fixed at the extension, which you enter with weeks of runway and no alternative bidder. A headline cap on a note you may not convert before maturity is a first offer, not a price.
>
> **State 5 is where a good outcome turns bad.** A modest acquisition — the kind that is a fine result for a small team — can fail economically if the note must be repaid at a multiple before common stock sees anything. Model the change-of-control clause against a *realistic* small exit, not against the exit in your deck.
>
> **On frequency:** practitioners agree cash repayment is uncommon and extension is the norm, but no public dataset measures how often notes are actually repaid, extended, or defaulted. Treat "notes almost always convert" as received wisdom rather than a measured fact, and price the tail yourself.

*Flag for you:* the frequency caveat in the last line is deliberate. I looked for a repayment-rate statistic and there isn't one — Carta publishes instrument mix, not outcomes. Better to say so than to repeat the folk claim.

---

### B3. The liquidation overhang — the highest-value trap, currently absent

The page names "shadow series" once, inside a table cell at L88, and never explains it. This is the most expensive thing a founder can miss, and your existing example already contains the numbers to demonstrate it. Insert immediately after the ownership table at L130–137.

> ### The trap the ownership table hides: liquidation preference
>
> The table above tracks *ownership*. It says nothing about *priority*, and priority is where the note gets expensive.
>
> If the note converts into the same Series Seed preferred as the new investors — the most common default — it receives that series' liquidation preference **per share**, which is set by the price the new investors paid, not the price the noteholder paid.
>
> | | Cash in | Shares | Preference per share | Total preference |
> | --- | ---: | ---: | ---: | ---: |
> | Converting note | $500,000 | 408,750 | $2.00 | **$817,500** |
> | New investors | $3,000,000 | 1,500,000 | $2.00 | $3,000,000 |
> | **Total** | **$3,500,000** | | | **$3,817,500** |
>
> The noteholder wired $500,000 and now sits ahead of common for $817,500 — an effective **1.64× liquidation preference**, on a page of documents where nobody negotiated a liquidation preference multiple and the term sheet says "1×."
>
> The general rule is worth memorising, because it needs no spreadsheet:
>
> `Effective preference multiple = priced-round share price / your conversion price`
>
> Here that is $2.0000 / $1.3333 = **1.50× on the converting amount**, rising to 1.64× measured against cash actually wired because accrued interest converts too. **The bigger the gap between your cap and the round's valuation — the outcome you were hoping for — the worse this gets.** A note that converts at a quarter of the round price carries a 4× preference. Success creates the problem.
>
> $317,500 of that preference stack is money nobody put into the company. It sits ahead of every share of common stock, including yours.
>
> **The fix is a shadow series:** a parallel class, identical in rights, whose liquidation preference and dividend rate are set to the price the converting holder *actually* paid. Ask for it before the Series A documents are drafted; it is standard, uncontroversial, and nearly impossible to retrofit once the charter is filed.

*Verified:* 408,750 × $2.00 = $817,500; ÷ $500,000 = 1.635×; ÷ $545,000 = 1.50× = 2.0000/1.3333 ✓.
*Sources to add:* Morse Law and Partridge Snow & Hahn on shadow preferred / liquidation overhang; Veritas Global Law on shadow series provisions.

---

### B4. Pay off the stack — replace the L139 caveat

Delete the "Caveat on precision" paragraph and put the promised case on the page. Same slot.

> ### Worked example: three notes converting at one round
>
> Single-note examples understate the problem, because each note converts on **its own** terms and date. Same $12M pre-money round, same 6,000,000-share denominator, same 20% discount on each note:
>
> | Note | Cap | Rate | Months out | Interest | Converting amount | Conversion price | Shares |
> | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
> | $250,000 | $6,000,000 | 6% | 30 | $37,500 | $287,500 | $1.0000 *(cap)* | 287,500 |
> | $400,000 | $9,000,000 | 6% | 20 | $40,000 | $440,000 | $1.5000 *(cap)* | 293,333 |
> | $750,000 | $14,000,000 | 8% | 10 | $50,000 | $800,000 | $1.6000 *(discount)* | 500,000 |
> | **$1,400,000** | | | | **$127,500** | **$1,527,500** | | **1,080,833** |
>
> Four things worth stopping on.
>
> **The third note's cap never binds.** At a $14M cap the cap price is $2.3333 — above the round price. The 20% discount controls instead, at $1.60. A cap set above your round valuation does nothing; the discount is the whole benefit.
>
> **The oldest, smallest note is the most dilutive per dollar.** $250,000 buys 287,500 shares; $400,000 buys 293,333. A low early cap plus 30 months of accrual beats a check 60% larger.
>
> **Blending the caps gives the wrong answer.** Averaging to a "$9.67M blended cap" predicts 948,103 shares. The real number is 1,080,833 — **132,730 shares understated, a 12% error**, and it is always an understatement in your favour, which is the worst direction for a founder's mental model.
>
> **Accrued interest bought $127,500 of stock** at prices between $1.00 and $1.60 — roughly 91,000 shares nobody paid cash for.
>
> Applying the preference rule from the previous section, these three notes carry **$2,161,667** of liquidation preference on $1,400,000 wired — **1.54×** — before the new round's own preference.
>
> | Holder group | Shares | Ownership |
> | --- | ---: | ---: |
> | Existing holders | 6,000,000 | 69.92% |
> | Converting notes | 1,080,833 | 12.60% |
> | New investors | 1,500,000 | 17.48% |
> | **Total** | **8,580,833** | **100.00%** |

*Verified programmatically; all figures reproduce.*

---

### B5. Consolidated pros, cons and traps

Merge the two overlapping list sections — §"Most common mistakes" (L159–166) and §"When does the framework break down" (L167–174) — into one ranked section. They currently repeat each other (stacking appears in both; maturity appears in both) and neither ranks by cost. This answers your question (3).

> ## Pros, cons, and what to watch
>
> | | Convertible note |
> | --- | --- |
> | **Genuine advantages** | Closes faster and cheaper than a priced round. No valuation negotiation today. Legible to non-US investors and compatible with UK/EU tax relief where a SAFE isn't. The maturity date is a real accountability device when the next round is genuinely close. Seniority may be the only term that gets a risk-averse investor to a yes. |
> | **Genuine costs** | Interest accrues and converts, buying stock at the discounted price. Maturity creates a deadline you don't control. Creditor priority binds in exactly the outcomes where you have least room. It is a liability on your balance sheet that a future lender will want subordinated. |
>
> **Traps, ranked by what they cost:**
>
> 1. **Liquidation overhang.** Converting into the new investors' series at their preference per share creates a preference multiple you never negotiated — 1.64× in the example above, worse the better your round. Ask for a shadow series before the charter is drafted.
> 2. **The definition of "company capitalization."** This single defined term sets the cap price and can silently include or exclude the option pool, the pool *increase*, warrants, promised grants, and other notes and SAFEs. Two notes with identical $8M caps and different capitalization definitions convert at different prices. It is the least-read and most expensive term in the document.
> 3. **The extension reprice.** The note's real economics are set at maturity, not at signing (state 4 above). Negotiate the maturity remedy *now* — a founder-side extension right, or automatic conversion at the cap — while you still have leverage.
> 4. **The change-of-control clause.** Test it against a small, realistic acquisition. A repayment multiple can consume a modest exit before common stock receives anything.
> 5. **Subordination and future debt capacity.** A note is debt on your balance sheet until it converts. Venture and equipment lenders routinely require existing convertible notes to be subordinated and cap new ones inside a "permitted indebtedness" basket. **A $500K insider bridge taken casually can price — or foreclose — the asset-backed facility that was your cheapest capital.** A SAFE creates none of this. If your business will ever borrow against hardware, contracts, or receivables, this belongs in the decision, and it is absent from every SAFE-vs-note comparison in circulation.
> 6. **The qualified-financing threshold.** Set too low, a small insider round force-converts your notes; set too high, notes ride through a legitimate round as overhang.
> 7. **Averaging tranches.** Demonstrated above: a 12% understatement of shares issued, always in the flattering direction.
> 8. **Calling the cap a valuation.** An $8M cap is a ceiling in a formula, not a statement of worth — but it will anchor your next negotiation as if it were one.

*Note on trap 5:* this is the argument only you can make credibly, and it doesn't exist anywhere in the founder-education literature. Source: DLA Piper, "Structuring for convertible notes in venture lending transactions" (May 2024). It also sets up cross-links to `hardware-as-a-service` and the unit-economics cluster.

---

## C. Cuts to fund the additions

| Lines | Current content | Action | Why |
| --- | --- | --- | --- |
| 22–32 | "Core conversion logic" — four formulas in the Snapshot | Keep 2 lines (converting amount; "price is the lowest applicable"), cut the rest | Restated in full at L86–87 and again at L95–102. Three statements of one idea. |
| 86–87 | Discount / cap rows restating the same formulas | Keep the *judgment* (the capitalization-definition warning); drop the arithmetic | Now lives in one place |
| 95–102 | Six-step conversion procedure | Compress to 4 steps | The worked examples demonstrate it; the numbered list duplicates them |
| 139 | "Caveat on precision" | **Delete** — replaced by B4 | The page's worst moment: raises the hard case, refuses it |
| 141–149 | Cap vs. discount indifference | Keep, compress ~9 lines → ~5 | Genuinely non-obvious and correct. Keep the $10M crossover; drop the restatement |
| 159–174 | Two overlapping list sections | **Merge into B5** | They repeat each other and neither ranks by cost |
| 175–195 | Five FAQs | Cut to two — keep "note or SAFE?" and the friends-and-family securities question | Q1, Q2 and Q4 restate L161, L68 and L89 verbatim in question form |

**Net effect:** cuts run ~55 lines, additions ~95. That lands around **3,200–3,300 words against the ~3,000 you have now** — close to flat but not exactly. Two optional further cuts if you want strict parity: compress the single-note worked example (L104–137) now that the three-note case carries the teaching load, or drop the §"What terms should you read before signing" rows that B5 now covers (Discount, Valuation cap, Seniority). I'd take the first before the second.

---

## D. Revised page outline

1. Snapshot — trimmed, one formula block
2. What is a convertible note? *(unchanged)*
3. **Why does this instrument still exist?** ← B1, replaces the old "why it matters"
4. How does a note compare to a SAFE and a priced round? *(unchanged — the table at L48–56 is good)*
5. What terms should you read before signing? *(trimmed)*
6. How conversion works *(compressed to 4 steps)*
7. Worked example: one note *(unchanged, possibly compressed)*
8. **The trap the ownership table hides: liquidation preference** ← B3
9. **Worked example: three notes** ← B4, replaces the L139 caveat
10. When does the cap control, and when the discount? *(compressed)*
11. **What actually happens to a note? Every outcome, best to worst** ← B2
12. **Pros, cons, and what to watch** ← B5, replaces two sections
13. Key Facts *(add the preference-multiple rule; promote Techstars into §3)*
14. FAQ *(five → two)*
15. Sources

---

## E. Open items before this goes live

1. **The frequency claim.** I could not find any measurement of how often notes are repaid, extended, or defaulted. B2 says so explicitly. If you'd rather assert the conventional "almost always converts," it needs a source I couldn't locate.
2. **Trap 5 is your differentiated claim and it's currently generic.** DLA Piper supports the mechanism; it doesn't establish the magnitude for a fiber-sensing business. If a lender or lessor has ever told you what convertible paper they'd tolerate, one sentence of first-hand detail turns this from plausible to authoritative.
3. **QSBS.** Deliberately omitted here. The holding period runs from conversion, not from the wire, which is a real cost of a long-dated note — but the post-OBBBA tiers need verifying against the statute before they appear on a page under your name. Flagged the same way in the workup.
4. **`readingTime: 14`** in the frontmatter will need updating; `lastUpdated` too.

---

## F. Sources to add to §Sources

- [Clerky Handbook — Convertible notes](https://handbooks.clerky.com/legal-concepts/fundraising#convertible-notes) — origin as bridge instruments
- [CRV — Convertible Notes for Startups (8 May 2026)](https://www.crv.com/content/convertible-notes) — 2026 market position, investor motivations
- [DLA Piper — Structuring for convertible notes in venture lending transactions (May 2024)](https://www.dlapiper.com/en/insights/publications/2024/05/structuring-for-convertible-notes-in-venture-lending-transactions-key-considerations) — subordination, permitted indebtedness
- [Morse Law — Shadow preferred stock](https://www.morse.law/news/shadow-preferred-stock/) and [Partridge Snow & Hahn — Beware the liquidation overhang](https://www.psh.com/using-convertible-notes-or-safes-beware-of-the-liquidation-overhang/)
- [Veritas Global Law — Shadow series provisions](https://www.vglawfirm.com/understanding-the-shadow-series-provision-in-convertible-notes/)
- [Lewis Silkin — CLNs and ASAs FAQs](https://www.lewissilkin.com/en/insights/convertible-loan-notes-and-or-advance-subscription-agreements-as-a-source-of-emergency-funding-faqs) — SEIS/EIS incompatibility
- [Orrick — Public money and convertible loans (Jan 2026)](https://www.orrick.com/en/Insights/2026/01/Is-Your-Startup-Looking-for-Public-Money-Then-Convertible-Loans-Might-Be-a-Problem)
- [Allied Venture Partners — What happens when convertible notes mature](https://www.allied.vc/guides/what-happens-when-convertible-notes-mature)
- [Kruze — Convertible notes on the balance sheet](https://kruzeconsulting.com/convertible-note-balance-sheet/)
