---
title: "Convertible Notes: Conversion, Interest, and Founder Dilution"
metaTitle: "Convertible Notes: Conversion and Dilution"
metaDescription: "How convertible notes convert, why accrued interest and liquidation preference cost more than founders model, and every outcome from conversion to repayment."
oneLiner: "A convertible note is startup debt that usually converts into equity at a later financing; principal, accrued interest, the cap or discount, and the capitalization definition determine the shares issued — and the conversion price determines a liquidation preference nobody negotiated."
prereqs: ["How Startup Funding Works", "Pre-Seed, Seed, and Series A", "SAFE Notes"]
tags: ["convertible note", "convertible debt", "fundraising", "valuation cap", "discount", "interest", "dilution", "cap table", "liquidation preference", "maturity"]
readingTime: 15
lastUpdated: "2026-08-30"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/fundraising/convertible-notes"
---

## Snapshot (TL;DR)

**What it is:** A convertible note is a loan from an investor to a company that can convert into another security, usually preferred stock in the company's next priced equity financing. The SEC classifies a convertible note as both a security and a loan: it starts as debt and converts when the next round or another agreed condition occurs.

**Why founders use it:** A note can close faster than a priced round because the company does not have to negotiate a full preferred-stock financing immediately. But the speed comes from deferring the share price, not from eliminating financing cost. Convertible notes are one instrument in the broader map of [how startup funding works](/fundraising/how-startup-funding-works), and they still appear in some [pre-seed and seed](/fundraising/pre-seed-seed-series-a) financings even as SAFEs dominate.

**The essential difference from a [SAFE](/fundraising/safe-notes):** A classic convertible note is debt. It has principal, accrues interest, has a maturity date, and may become repayable. A standard SAFE has none of those features. Y Combinator introduced the SAFE specifically to keep future-equity conversion while removing them.

**Core conversion logic:**

`Conversion amount = principal + accrued interest that converts`

`Conversion price = the lowest applicable price under the signed note`

**Founder rule:** Model the note as two obligations at once — a debt claim that can mature, default, or consume exit proceeds, and a variable future-equity claim that dilutes founders, employees, and the next round.

## What is a convertible note?

A convertible note is a promissory note with an equity-conversion feature. The investor wires cash; in return the company owes the **principal**, **interest** under the stated rate and accrual convention, performance of the note's covenants, and repayment or another settlement if the note does not convert first.

The note also defines events that replace the debt claim with stock. The most common is a **qualified financing**: a later preferred-stock round raising at least a specified amount of new money. On that closing, the outstanding conversion amount typically converts automatically at a price more favorable than the one new investors pay. That favorable price comes from one or both of a **discount** (say, 20% below the new investors' per-share price) and a **valuation cap** (a ceiling on the valuation input used to compute the note's conversion price).

**A note is not stock when issued.** Before conversion the holder is a creditor, not a stockholder. Voting, board, information, and pro rata rights exist only if the documents grant them. In a weak outcome this matters: debt generally ranks ahead of equity, so repayment obligations can consume proceeds before common stock receives anything.

**A note is still a security.** Calling the instrument a loan does not remove securities-law obligations. Every offer and sale must be registered or qualify for an exemption. Many U.S. startups rely on Regulation D, where Form D is generally due within 15 days after the first sale and becomes public on EDGAR.

## Why does this instrument still exist?

Convertible notes were not designed for seed rounds. Investors built them for **bridge financings** — short loans to companies already inside a portfolio, carrying them to a priced round that was already in view. Startups later borrowed the structure for first money because the paperwork was lighter than a priced round. The SAFE then took that borrowed use away, which is why notes fell to 7% of U.S. pre-seed rounds by Q1 2026.

What collapsed is the borrowed use, not the instrument. The original use is intact, and it explains every place notes still appear:

| Who offers a note | Why | What the founder's alternative actually is |
| --- | --- | --- |
| **An existing investor bridging you** | The maturity date is the point — an accountability deadline on a round that is supposed to be close. | A down round now, or run out of cash. |
| **A European or cross-border investor** | Their legal frameworks have direct analogs for convertible loans and none for SAFEs, so a note is the instrument their counsel already knows how to paper. | Lose the investor. |
| **An investor who has taken losses** | A note ranks ahead of equity in a liquidation. They are buying seniority, not documentation style. | Lose the investor, or concede the term. |

Notice what is missing from the right-hand column: *"use a SAFE instead."* Where a note is genuinely on offer, the realistic counterfactual is usually no money, or a worse round — which is why founders accept terms that look one-sided when read cold.

**Accelerators are the exception that proves the point.** It would be convenient to list them as a fourth row, but the leading published terms don't support it. Techstars offers its $100,000 note — $3,000,000 cap (adjustable to $5,000,000), 2-year term, 5% simple interest, 20% discount — as an *optional* add-on to a separate $20,000-for-6%-common arrangement, and states plainly that "companies may choose not to take the convertible note." A founder who doesn't want the debt can decline it and stay in the program. Where a note is a take-it-or-leave-it condition, that is a fact about your specific counterparty, not about accelerators as a class — so read the term sheet rather than assuming.

If you also take grant or other public money, check the interaction early; convertible loans can complicate some public funding programs in ways equity does not.

**The deeper reason is that the note's cost is back-loaded and state-contingent.** A SAFE's cost is dilution, which arrives at the priced round in the good state of the world. A note's distinctive costs — maturity pressure, a repricing negotiation, creditor priority — arrive only in the *bad* state, eighteen to twenty-four months out, when the round is late and cash is short. Founders are systematically bad at pricing costs shaped like that. Much of the rest of this page is about that bad state, because it is the part nobody models at signing.

## How does a note compare to a SAFE and a priced round?

| Feature | Convertible note | Standard post-money SAFE | Priced preferred round |
| --- | --- | --- | --- |
| Legal starting point | Debt security | Future-equity contract, not debt | Equity issued at closing |
| Interest | Usually accrues | None in the standard form | None |
| Maturity date | Yes | None in the standard form | Not applicable |
| Exact shares known at signing | Usually no | Usually no | Yes |
| Creditor claim before conversion | Yes, subject to subordination | No | No |
| Governance negotiated now | Usually limited | Usually limited | Board, voting, protective, information rights |
| Main founder risk | Repayment pressure plus uncertain dilution | Accumulated dilution and long-lived overhang | More cost and immediate governance trade-offs |

A note is not automatically "founder-friendlier" than a SAFE, and a SAFE is not automatically cheaper. Compare the whole package: amount raised, cap, discount, interest, time to conversion, priority, maturity remedy, exit treatment, side rights, and the expected next round.

## Why notes connect runway to the next financing event

A note is usually justified as a bridge to a milestone — a product launch, regulatory clearance, a revenue level, a margin improvement — that makes a priced round more attractive.

`Required note raise = cash needed to reach milestone + execution buffer - cash on hand`

Then test whether the milestone is likely well before maturity. A 24-month note funding 12 months of runway is not automatically safe; fundraising takes months, and a missed milestone leaves the company negotiating an extension while cash is scarce.

**Interest increases dilution even when no cash is paid.** Startup notes often accrue rather than pay interest. If accrued interest converts, it buys shares at the same favorable price.

`Accrued interest = principal x annual rate x time outstanding`

The note may use 365 days, 360 days, actual/actual, or compounding. Do not assume — a small per-note difference becomes material across a large stack or a delayed round.

## What terms should you read before signing?

| Term | What to check |
| --- | --- |
| **Principal** | Face amount funded, tracked per note and in aggregate. |
| **Interest** | Rate, simple or compounded, start date, day-count basis, cash-pay or accrue, and whether accrued interest converts. |
| **Maturity** | Not just the date — is repayment automatic or at the holder's option? Can the holder convert instead? Can a majority extend all notes? Does default interest begin? |
| **Qualified financing** | The new-money threshold that triggers conversion. Too low lets a small insider round force conversion; too high leaves notes outstanding during a legitimate round. |
| **Discount** | The percentage reduction off the new investors' share price. |
| **Valuation cap** | The ceiling on the valuation input. The hard term is *company capitalization* — it may include or exclude options, warrants, promised grants, the unissued pool, the new round's pool increase, and other notes or SAFEs. |
| **Conversion security** | Same preferred as new investors, a shadow series with modified economics, or common at maturity. The name does not reveal the rights, and the choice sets your liquidation preference — see below. |
| **Change of control** | Principal plus interest, a cash multiple, the greater of repayment and an as-converted amount, or holder choice. |
| **Seniority** | Secured or unsecured, senior or junior to other notes, subordinated to bank or venture debt. |
| **Amendment** | Majority-action provisions avoid a holdout problem across many separate notes; certain fundamental terms usually still require individual consent. |

Interest also raises tax questions. The IRS publishes Applicable Federal Rates monthly; below-market loans and original issue discount can create imputed-interest consequences. Do not pick a zero or unusually low rate without tax advice.

## How does conversion actually work, step by step?

1. **Converting amount.** `principal + convertible accrued interest`. Adjust if interest is cash-paid or waived.
2. **Priced-round share price.** `pre-money valuation / priced-round capitalization`. The negotiated option-pool increase changes this denominator and therefore the price.
3. **Conversion price.** Compute the discount price (`round price x (1 - discount)`) and the cap price (`cap / company capitalization`), then take the lowest price the note actually allows. The round's capitalization and the note's capitalization may not be the same number.
4. **Shares.** `converting amount / conversion price`, run separately for every tranche. Never average caps or discounts across notes.

## Worked example: a $500,000 note converting in a seed round

| Input | Amount |
| --- | ---: |
| Note principal | $500,000 |
| Annual interest | 6% simple |
| Time outstanding | 18 months |
| Valuation cap | $8,000,000 |
| Conversion discount | 20% |
| Priced-round pre-money valuation | $12,000,000 |
| Shares in both simplified denominators | 6,000,000 |
| New cash in priced round | $3,000,000 |

| Step | Calculation | Result |
| --- | --- | ---: |
| Accrued interest | $500,000 x 6% x 1.5 | $45,000 |
| Conversion amount | $500,000 + $45,000 | $545,000 |
| Round price | $12,000,000 / 6,000,000 | $2.0000 |
| Discount price | $2.00 x (1 - 20%) | $1.6000 |
| Cap price | $8,000,000 / 6,000,000 | $1.3333 |
| Conversion price | min($1.60, $1.3333) | $1.3333 |
| Note shares | $545,000 / $1.3333 | 408,750 |
| New investor shares | $3,000,000 / $2.00 | 1,500,000 |

The $45,000 of interest alone buys 33,750 shares — **8.3% of the note's conversion shares**. That is not a rounding error.

| Holder group | Shares after closing | Ownership |
| --- | ---: | ---: |
| Existing holders | 6,000,000 | 75.87% |
| Converting note | 408,750 | 5.17% |
| New investors | 1,500,000 | 18.97% |
| **Total** | **7,908,750** | **100.00%** |

The priced round dilutes the noteholder too: immediately before the new money the note owns 6.38%, and after it owns 5.17%.

### The trap the ownership table hides: liquidation preference

The table above tracks *ownership*. It says nothing about *priority*, and priority is where the note gets expensive.

If the note converts into the same Series Seed preferred as the new investors — the most common default — it receives that series' liquidation preference **per share**, which is set by the price the new investors paid, not the price the noteholder paid.

| | Cash in | Shares | Preference per share | Total preference |
| --- | ---: | ---: | ---: | ---: |
| Converting note | $500,000 | 408,750 | $2.00 | **$817,500** |
| New investors | $3,000,000 | 1,500,000 | $2.00 | $3,000,000 |
| **Total** | **$3,500,000** | | | **$3,817,500** |

The noteholder wired $500,000 and now sits ahead of common for $817,500 — an effective **1.64x liquidation preference**, in a financing where nobody negotiated a preference multiple and the term sheet says "1x."

The general rule is worth memorising, because it needs no spreadsheet:

`Effective preference multiple = priced-round share price / your conversion price`

Here that is $2.0000 / $1.3333 = **1.50x on the converting amount**, rising to 1.64x measured against cash actually wired because accrued interest converts too. **The bigger the gap between your cap and the round's valuation — the outcome you were hoping for — the worse this gets.** A note that converts at a quarter of the round price carries a 4x preference. Success creates the problem.

$317,500 of that preference stack is money nobody put into the company. It sits ahead of every share of common stock, including yours.

**The usual fix is a shadow series:** a parallel class, identical in rights, whose liquidation preference and dividend rate are set to the price the converting holder *actually* paid. It is well established and common in Series A charters, but not universal, and it is not free — it reduces the converting holder's preference, so expect some investors to push back rather than treat it as boilerplate. Raise it while the financing documents are being drafted. Retrofitting is possible with the consent of the affected holders and a charter amendment; it is simply a harder conversation once the preference already exists.

## Worked example: three notes converting at one round

Single-note examples understate the problem, because each note converts on **its own** terms and date. Same $12,000,000 pre-money round, same 6,000,000-share denominator, same 20% discount on each note:

| Note | Cap | Rate | Months out | Interest | Converting amount | Conversion price | Shares |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| $250,000 | $6,000,000 | 6% | 30 | $37,500 | $287,500 | $1.0000 *(cap)* | 287,500 |
| $400,000 | $9,000,000 | 6% | 20 | $40,000 | $440,000 | $1.5000 *(cap)* | 293,333 |
| $750,000 | $14,000,000 | 8% | 10 | $50,000 | $800,000 | $1.6000 *(discount)* | 500,000 |
| **$1,400,000** | | | | **$127,500** | **$1,527,500** | | **1,080,833** |

Four things worth stopping on.

**The third note's cap never binds.** At a $14,000,000 cap the cap price is $2.3333 — above the round price. The 20% discount controls instead, at $1.60. A cap set above your round valuation does nothing; the discount is the whole benefit.

**The oldest, smallest note is the most dilutive per dollar.** $250,000 buys 287,500 shares; $400,000 buys 293,333. A low early cap plus 30 months of accrual beats a check 60% larger.

**Blending the caps gives the wrong answer.** Averaging to a "$9.67M blended cap" predicts 948,103 shares. The real number is 1,080,833 — **132,730 shares understated, a 12% error.** Don't read a direction into that. Averaging understates whenever the tranches are similar in size, but with lopsided tranches — a small note at a low cap beside a large one at a high cap — the unweighted average is dragged down and can *overstate* the shares instead. And here the third note converts on its discount, not its cap, so averaging caps is not merely imprecise for that tranche; it is answering the wrong question. The lesson is not "averaging is conservative." It is that averaging is invalid, and you cannot predict which way it will fail.

**Accrued interest bought $127,500 of stock** at prices between $1.00 and $1.60 — 95,417 shares nobody paid cash for, about 8.8% of the notes' total.

Applying the preference rule from the previous section, these three notes carry **$2,161,667** of liquidation preference on $1,400,000 wired — **1.54x** — before the new round's own preference.

| Holder group | Shares | Ownership |
| --- | ---: | ---: |
| Existing holders | 6,000,000 | 69.92% |
| Converting notes | 1,080,833 | 12.60% |
| New investors | 1,500,000 | 17.48% |
| **Total** | **8,580,833** | **100.00%** |

Real closings add further complications these tables omit: interest accrued to the exact closing date, an option-pool increase in the round denominator, warrants, promised grants, and legal definitions that use different capitalization numbers for different instruments. Build the closing model from the signed documents.

## When does the cap control, and when does the discount?

With 6,000,000 denominator shares and an $8,000,000 cap, the cap price is fixed at $1.3333. With a 20% discount, the two prices are equal when `round price x 80% = $1.3333` — a round price of $1.6667, or a $10,000,000 pre-money valuation under the same denominator.

- **Above a $10M priced-round valuation:** the cap gives the lower price.
- **Below $10M:** the discount gives the lower price.

The cap is not always the controlling benefit, and a higher next round gives the noteholder more advantage relative to new investors.

## What actually happens to a note? Every outcome, best to worst

A note has one intended ending and six other ones. The document decides which, so read these against your signed terms rather than against what everyone says usually happens.

| # | State of the world | What happens to the note | Cash out the door? | Who decides |
| ---: | --- | --- | :---: | --- |
| 1 | Qualified financing closes above the cap, before maturity | Converts at the cap price; noteholder gets more shares per dollar than new money | **No** | Automatic |
| 2 | Qualified financing closes below the cap | The **discount** controls, not the cap — often more dilution than a cap-only mental model predicts | **No** | Automatic |
| 3 | A round closes but is too small to be a "qualified financing" | Note stays outstanding as debt overhang beside new equity; new investors dislike it and usually force a renegotiation | **No** | Threshold definition |
| 4 | Maturity arrives, no qualifying round | Negotiated extension — typically 6–12 months, repriced with a lower cap, higher interest, or warrants | **No** | Holder's consent |
| 5 | Company is acquired before conversion | Change-of-control clause governs: repayment plus a premium, a cash multiple, or the greater of repayment and an as-converted payout | **Yes** | The clause you signed |
| 6 | Maturity arrives and the holder elects repayment | Company owes principal plus accrued interest on demand and almost certainly cannot pay | **Yes** | Holder, unilaterally |
| 7 | Insolvency or wind-down | Debt claim ranks ahead of all equity; creditors gain standing to pursue derivative claims | **Yes** | Law, not the parties |

**Cash repayment is real in three of seven states — and the ordinary "maturity arrived" case is not one of them.** The dangerous states are an acquisition (5), a holder who has written you off and wants a recovery or a tax loss (6), and insolvency (7). A page that tells you "notes almost always convert" is describing state 1 and ignoring the tail.

**State 4 is a common negotiated outcome, and it is where the note's real price gets set.** The economics of a note are not fixed at signing so much as at the extension, which you may enter with weeks of runway and no alternative bidder. Some investors pre-commit: Techstars publishes that "if a Qualified Financing has not occurred prior to the Maturity Date, our practice is to extend the Note for another 1-year term." Most notes carry no such promise, and a headline cap on a note you may not convert before maturity is closer to a first offer than a price.

**State 5 is where a good outcome turns bad.** A modest acquisition — the kind that is a fine result for a small team — can fail economically if the note must be repaid before common stock sees anything. The Techstars form again shows the standard shape: on an acquisition before conversion the company pays "the greater of (i) a cash repayment equal to the unpaid principal and accrued interest, or (ii) the amount [the holder] would have been entitled to receive... if the... Note had been converted." Model your own clause against a *realistic* small exit, not against the exit in your deck.

**On state 7, be precise about the law.** A widely repeated claim holds that directors' fiduciary duties "shift to creditors" at insolvency. In Delaware that is not the rule. Directors continue to owe their duties to the corporation itself; what insolvency changes is *standing* — creditors may then bring derivative claims on the corporation's behalf, which they cannot do while the company is solvent (*North American Catholic Educational Programming Foundation, Inc. v. Gheewalla*, 930 A.2d 92 (Del. 2007); see also *Quadrant Structured Products Co. v. Vertin*). The practical caution survives the correction — near insolvency, decisions about repaying a noteholder versus funding operations stop being ordinary cap-table optimization and acquire litigation risk — but get jurisdiction-specific advice rather than relying on the slogan.

**On frequency:** practitioners agree cash repayment is uncommon and extension is the norm, but no public dataset measures how often notes are actually repaid, extended, or defaulted. Treat "notes almost always convert" as received wisdom rather than a measured fact, and price the tail yourself.

## Pros, cons, and what to watch

| | Convertible note |
| --- | --- |
| **Genuine advantages** | Closes faster and cheaper than a priced round. No valuation negotiation today. Legible to non-U.S. investors whose counsel has a direct analog for convertible loans and none for SAFEs. The maturity date is a real accountability device when the next round is genuinely close. Seniority may be the only term that gets a risk-averse investor to a yes. |
| **Genuine costs** | Interest accrues and converts, buying stock at the discounted price. Maturity creates a deadline you don't control. Creditor priority binds in exactly the outcomes where you have least room. It is a liability on your balance sheet that a future lender will want subordinated. |

**Traps, ranked by what they cost:**

1. **Liquidation overhang.** Converting into the new investors' series at their preference per share creates a preference multiple you never negotiated — 1.64x in the example above, worse the better your round prices. Raise a shadow series while the charter is being drafted.
2. **The definition of "company capitalization."** This single defined term sets the cap price and can silently include or exclude the option pool, the pool *increase*, warrants, promised grants, and other notes and SAFEs. Two notes with identical $8,000,000 caps and different capitalization definitions convert at different prices. It is the least-read and most expensive term in the document.
3. **The extension reprice.** The note's real economics are set at maturity, not at signing (state 4 above). Negotiate the maturity remedy *now* — a founder-side extension right, or automatic conversion at the cap — while you still have leverage.
4. **The change-of-control clause.** Test it against a small, realistic acquisition. A repayment multiple can consume a modest exit before common stock receives anything.
5. **Subordination and future debt capacity.** A note is debt on your balance sheet until it converts. Venture and equipment lenders routinely require existing convertible notes to be subordinated and cap new ones inside a "permitted indebtedness" basket. A $500,000 insider bridge taken casually can price — or foreclose — the asset-backed facility that was your cheapest capital. A SAFE creates none of this. If your business will ever borrow against hardware, contracts, or receivables — as in [hardware-as-a-service](/wiki/business-models/hardware-as-a-service) models — this belongs in the decision, and it is absent from most SAFE-versus-note comparisons.
6. **The qualified-financing threshold.** Set too low, a small insider round force-converts your notes; set too high, notes ride through a legitimate round as overhang.
7. **Averaging tranches.** Demonstrated above: a 12% error in the worked example, and the direction is not predictable — averaging can overstate or understate depending on tranche sizes and on which mechanism binds for each note.
8. **Calling the cap a valuation.** An $8,000,000 cap is a ceiling in a formula, not a statement of worth — but it will anchor your next negotiation as if it were one.

## Key Facts

- **Convertible notes fell to a record-low 7% of pre-seed rounds** (and 8% of pre-seed dollars) on Carta in Q1 2026; SAFEs accounted for 93% of rounds. [Carta, State of Pre-Seed: Q1 2026](https://carta.com/data/state-of-pre-seed-q1-2026/)
- **Your effective liquidation preference multiple equals the round price divided by your conversion price.** Converting at $1.3333 into a $2.00 round is a 1.50x preference on the converting amount, whatever the term sheet calls it.
- **Cap and discount usually operate "in the alternative,"** not cumulatively: the conversion price is whichever mechanism produces the lower price. [Cooley GO, Primer on Convertible Debt](https://www.cooleygo.com/convertible-debt/)
- **A 20% discount yields 25% more shares, not 20%**, at the same dollars invested: `1 / 0.80 = 1.25`.
- **Form D is generally due within 15 days after the first sale** in a Regulation D offering, and the filing is public on EDGAR. [SEC, What Is Form D?](https://www.sec.gov/resources-small-businesses/capital-raising-building-blocks/what-form-d)

## Frequently asked questions

**Q:** Should we use a note or a SAFE?

**A:** For most U.S. founders raising first money the question is usually settled for them — SAFEs are 93% of pre-seed rounds. A note becomes the live option when an investor specifically wants a debt claim, when an investor's home jurisdiction makes a convertible loan the familiar instrument, or when an existing investor is bridging you to a round already in view. Compare the total economic package, not the label, and read the scenario ladder above before agreeing to a maturity date. Non-U.S. instrument choice also carries tax consequences that vary by jurisdiction and instrument — take local advice rather than generalising from the U.S. pattern.

**Q:** Is a friends-and-family note exempt from securities rules?

**A:** No. A convertible note is a security even when the investor is a relative. Round labels do not create regulatory exemptions, and general solicitation rules still apply to how you market it.

## Sources

1. U.S. Securities and Exchange Commission. [Small Business Glossary](https://www.sec.gov/resources-small-businesses/glossary). Regulatory definition of a convertible note as a loan, security, and future conversion instrument.
2. U.S. Securities and Exchange Commission. [Private Companies and the SEC](https://www.sec.gov/resources-small-businesses/capital-raising-building-blocks/private-companies-sec), [Exempt Offerings](https://www.sec.gov/resources-small-businesses/exempt-offerings), [What Is Form D?](https://www.sec.gov/resources-small-businesses/capital-raising-building-blocks/what-form-d), [General Solicitation](https://www.sec.gov/resources-small-businesses/capital-raising-building-blocks/general-solicitation), and [Early-Stage Investors](https://www.sec.gov/resources-small-businesses/capital-raising-building-blocks/early-stage-investors).
3. Cooley GO. [Primer on Convertible Debt](https://www.cooleygo.com/convertible-debt/), [Frequently Asked Questions: Convertible Debt](https://www.cooleygo.com/frequently-asked-questions-convertible-debt/), and [Series Seed Convertible Note Financing Package](https://www.cooleygo.com/documents/series-seed-notes-financing-package/).
4. Clerky. [Handbook: Fundraising — Convertible Notes](https://handbooks.clerky.com/legal-concepts/fundraising#convertible-notes). Origin of the instrument as a bridge financing tool.
5. Techstars. [Investment Terms](https://www.techstars.com/newsroom/investment-terms-2024). First-party accelerator note terms, including the note's optional status, published extension practice at maturity, and greater-of change-of-control treatment.
6. Y Combinator. [Announcing the Safe, a Replacement for Convertible Notes](https://www.ycombinator.com/blog/announcing-the-safe-a-replacement-for-convertible-notes).
7. Carta. [State of Pre-Seed: Q1 2026](https://carta.com/data/state-of-pre-seed-q1-2026/). Instrument mix across pre-seed rounds and dollars.
8. CRV. [Convertible Notes for Startups: When and Why Investors Use Them (2026)](https://www.crv.com/content/convertible-notes). Current market position, bridge role, and investor motivations.
9. Fenwick & West. [Liquidation Preference Overhang and Shadow Preferred Stock, De-Mystified](https://www.fenwick.com/insights/publications/liquidation-preference-overhang-shadow-preferred-stock-de-mystified). Also Morse Law, [Shadow Preferred Stock](https://www.morse.law/news/shadow-preferred-stock/); Partridge Snow & Hahn, [Beware the Liquidation Overhang](https://www.psh.com/using-convertible-notes-or-safes-beware-of-the-liquidation-overhang/); Veritas Global Law, [Understanding the Shadow Series Provision](https://www.vglawfirm.com/understanding-the-shadow-series-provision-in-convertible-notes/).
10. *North American Catholic Educational Programming Foundation, Inc. v. Gheewalla*, 930 A.2d 92 (Del. 2007), and *Quadrant Structured Products Co. v. Vertin*, 115 A.3d 535 (Del. Ch. 2015). Creditor standing to bring derivative claims on insolvency; directors' duties continue to run to the corporation.
11. DLA Piper. [Structuring for Convertible Notes in Venture Lending Transactions](https://www.dlapiper.com/en/insights/publications/2024/05/structuring-for-convertible-notes-in-venture-lending-transactions-key-considerations) (May 2024). Subordination and permitted-indebtedness treatment of convertible notes in credit facilities.
12. Allied Venture Partners. [What Happens When Convertible Notes Mature](https://www.allied.vc/guides/what-happens-when-convertible-notes-mature). Extension practice at maturity.
13. Kruze Consulting. [Convertible Notes on the Balance Sheet](https://kruzeconsulting.com/convertible-note-balance-sheet/). Liability classification prior to conversion.
14. Internal Revenue Service. [Applicable Federal Rates](https://www.irs.gov/applicable-federal-rates), [Publication 550](https://www.irs.gov/publications/p550), and [Publication 1212](https://www.irs.gov/publications/p1212).
15. Financial Accounting Standards Board. [Accounting Standards Update 2020-06](https://storage.fasb.org/ASU%202020-06.pdf).

> **Educational note:** This page explains financing mechanics for founders. It is not legal, tax, accounting, or investment advice. There is no universal convertible note — the executed documents, jurisdiction, securities exemption, and tax treatment control. Use qualified advisers for an actual transaction.

<!--
FORWARD LINKS — target pages do not exist yet (create then link):
/fundraising/bootstrapping-vs-vc
Links live at time of writing: /wiki/fundraising, /fundraising/pre-seed-seed-series-a,
/fundraising/safe-notes, /fundraising/startup-valuation-methods,
/fundraising/dilution-cap-tables, /fundraising/term-sheets,
/fundraising/liquidation-preferences (all published in this batch)
NEW 2026-08-30: added /wiki/business-models/hardware-as-a-service (trap 5) — verify slug is live.
Frequency of cash repayment vs. extension is UNVERIFIED — no public dataset located; page says so explicitly.
QSBS holding-period treatment deliberately omitted pending statutory verification of post-OBBBA tiers.

REVIEW CORRECTIONS 2026-08-30 (post-review pass):
- Accelerator row REMOVED from the "who offers a note" table. Techstars' published terms state the
  $100k note is OPTIONAL ("Companies may choose not to take the convertible note") — it does not
  support a no-choice framing. Techstars redeployed to state 4 (published 1-yr extension practice)
  and state 5 (greater-of change-of-control language), where it is genuinely first-party evidence.
- SEIS/EIS claim REMOVED. The relief attaches to an ASA, not to a convertible loan note, so the
  evidence did not support the row it was in. Lewis Silkin source dropped (URL returned noindex/empty
  on fetch; claim no longer made). European row now rests on CRV (legal-analog/familiarity) only.
  If the tax angle is wanted later it needs a verifiable UK source and must be ASA-specific.
- Insolvency language corrected to Delaware law: duties continue to run to the corporation; insolvency
  confers creditor STANDING for derivative claims (Gheewalla; Quadrant). "Duties shift to creditors"
  was the common misstatement and is now explicitly flagged as such on the page.
- "Modal bad outcome" (state 4) softened to "a common negotiated outcome" — the page's own frequency
  caveat says no outcome dataset exists, so the stronger claim contradicted it.
- Cap-averaging direction corrected: verified numerically that lopsided tranches make the unweighted
  average OVERSTATE shares (e.g. $10k@$1M + $1M@$20M: actual 60,000 vs naive 96,190), while similar
  tranches understate. Claim is now "direction unpredictable," which is the stronger point anyway.
- Shadow-series wording softened per Fenwick: common but not universal, investors may resist, and
  retrofit is possible with holder consent + charter amendment (was "nearly impossible to retrofit").
- metaDescription cut 235 -> 157 chars.
-->
