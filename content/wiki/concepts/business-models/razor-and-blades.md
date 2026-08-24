---
title: "Razor-and-Blades Business Model: Pricing the Installed Base"
metaTitle: "Razor-and-Blades Business Model for Founders"
metaDescription: "Model base-unit subsidies, recurring contribution, payback, and attachment rates — plus why the Gillette origin story is mostly a myth."
oneLiner: "Sell or subsidize a durable access product, then earn recurring margin from the complements required to keep using it."
prereqs: ["Unit Economics", "Customer Lifetime Value", "Switching Costs"]
tags: ["razor and blades", "business models", "installed base", "recurring revenue", "two-part tariff", "aftermarket", "lock-in"]
readingTime: 10
lastUpdated: "2026-08-13"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/business-models/razor-and-blades"
status: "published"
publishedAt: "2026-08-13"
---

<!--
Forward links to pages that do not exist yet (verified against content/wiki/concepts on 2026-08-13):
/wiki/unit-economics/contribution-margin, /wiki/unit-economics/customer-lifetime-value,
/wiki/strategy/vertical-integration
Routing rule: pricing pages → /wiki/pricing/<cluster>/<slug>; fundraising → /fundraising/<slug>;
other clusters → /wiki/<cluster>/<slug>.
-->

## Snapshot (TL;DR)

**What it is:** A two-part structure in which a durable **base unit** creates access and a **complement** — consumable, accessory, service, content, or metered usage — generates the recurring contribution that repays the cost of putting that base unit in the field.

**What it is not:** It is not "sell the razor below cost." Below-cost base pricing is one possible parameter setting, not the definition, and the economics rarely require it.

**Why it matters:** The acquisition event is *activating a durable relationship*, not shipping a box. That changes what you measure (active base, attachment, recurring contribution), how you finance growth (inventory and subsidy precede revenue), and how much legal and customer-trust risk you carry in the aftermarket.

**Key takeaways:**
- Track the **active** installed base, never cumulative shipments.
- Payback is a cash question. Model it on contribution, by cohort, before discounting anything.
- Attachment × active-base rate is the engine. A high complement margin cannot repair weak activation.
- The Gillette founding story that gave the model its name is [substantially inaccurate](#is-the-gillette-origin-story-true) — do not use it as evidence.

## What is the razor-and-blades model?

A razor-and-blades offering has four parts:

| Part | What it does | Failure signal |
| --- | --- | --- |
| **Base unit** | Enables future consumption; often carries real up-front cost | Units ship but are never activated |
| **Complement** | Purchased repeatedly or metered over time | Third-party substitutes are cheap and easy |
| **Attachment mechanism** | Links complement demand to the installed base (technical, contractual, certification, or convenience) | Attachment relies only on incompatibility |
| **Lifecycle** | Long enough for recurring contribution to recover the base investment | Base outlives the customer relationship |

Printers and ink, surgical systems and instruments, consoles and software, coffee machines and pods, connected equipment and service contracts, and many hardware-plus-subscription products all sit here.

It differs from a plain [subscription](/wiki/pricing/models-and-metering/subscription-model): the base asset creates a *physical or technical* installed base with meaningful up-front cost. It differs from [bundling](/wiki/pricing/packaging-and-bundling/bundling): revenue depends on repeated post-adoption transactions rather than one packaged sale. And it differs from [Hardware-as-a-Service](/wiki/business-models/hardware-as-a-service), where the device and the service are wrapped into a single recurring contract instead of split across two prices.

Formally it is a **two-part tariff**: an entry price plus a per-use price. Walter Oi's 1971 "Disneyland dilemma" result showed a monopolist facing non-crossing heterogeneous demand should price the metered good above marginal cost. Richard Schmalensee's 2015 note extends this specifically to the razor price and reaches a conclusion founders should internalise: with a uniform distribution of parallel linear demands, **it is never optimal to sell the razor below cost**; below-cost base pricing is optimal only under narrower conditions, such as two consumer types with non-crossing demands. Subsidy is a parameter, not a rule.

### Is the Gillette origin story true?

Mostly no, and it is worth saying so before repeating it in a pitch.

The received story is that King Gillette gave away razors to lock buyers into patented blades. Randal Picker's archival work found the opposite pattern. During 1904–1921, exactly when Gillette's patents made the strategy easiest to run, the company did **not** price low-razor/high-blade — it sold razors at a premium. Gillette moved to something resembling razors-and-blades only *after* the patents expired, and did so to match competitors who were already playing it.

Two practical implications: the model does not depend on patent protection to work, and "we'll do what Gillette did" is a claim about a thing that did not happen. Use the mechanism, not the myth.

## Key Facts

- **Complements can carry the whole business.** In fiscal 2025 (ended October 31, 2025), HP's Printing segment produced **$16.70 billion of net revenue — 30% of HP's $55.30 billion total — but $3.12 billion of segment operating earnings, 62% of HP's $5.04 billion segment total**. Supplies alone was **$10.92 billion, 65% of Printing revenue**. Printing's operating margin was **18.7%** against Personal Systems' **5.3%**. ([HP Inc. FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/47217/000004721725000071/hpq-20251031.htm); [HP Q4 FY25 results](https://www.hp.com/content/dam/sites/garage-press/press/press-releases/2025/q4-fy25-earnings/HP_Q4_2025_Earnings_Press_Release.pdf))
- **The base unit is the asset that meters revenue.** Intuitive Surgical ended 2025 with an installed base of **11,106 da Vinci systems (up 12% year over year)** and 995 Ion systems. Of **$10.06 billion** of 2025 revenue, instruments and accessories were **$6.02 billion** and services **$1.57 billion**; adding **$874 million** of operating-lease revenue puts recurring revenue at roughly **84% of the total**. ([Intuitive Surgical FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1035267/000103526726000010/isrg-20251231.htm))
- **Complement price per unit of use is disclosed, not guessed.** Intuitive states it earns **$900 to $3,700 of instruments and accessories revenue per procedure**, and that service contracts run **$95,000 to $225,000 per system per year** depending on configuration. That is what a specified complement metric looks like. ([Intuitive Surgical FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1035267/000103526726000010/isrg-20251231.htm))
- **Below-cost base pricing is not theoretically required.** Under a uniform distribution of parallel linear demand curves, the profit-maximising razor price is **never below cost**; it falls below cost only in narrower cases such as two consumer types with non-crossing demands. ([Schmalensee, 2015](https://doi.org/10.1016/j.ijindorg.2015.06.006))
- **Aftermarket control is legally contestable.** In *Eastman Kodak Co. v. Image Technical Services*, 504 U.S. 451 (1992), the Supreme Court let tying and monopolisation claims covering service and parts **aftermarkets** proceed even though the equipment market was competitive, because information and switching costs can make an aftermarket a distinct relevant market. ([Cornell LII](https://www.law.cornell.edu/supremecourt/text/504/451))

## Why does this matter to founders?

**It redefines acquisition.** Selling the base unit may produce little or negative contribution. The economic event is activating a relationship that will meter for years. Hardware gross margin read alone will mislead you in both directions.

**It creates a financing problem before it creates a profit.** Inventory, installation, and subsidy are cash out before recurring revenue arrives. A company with excellent lifetime economics can still run out of money growing quickly. You need a cohort payback model, a working-capital forecast, a warranty reserve, and a financing plan — not LTV divided by CAC.

**It forces an architecture decision.** Proprietary, certified, interoperable, or open complements? Each choice trades predictable attachment against adoption, procurement acceptance, and legal exposure. Win on reliability, convenience, and outcome first; rely on technical exclusion last. See [Switching Costs](/wiki/economics-for-founders/switching-costs) for the distinction between value-based embedding and coercive lock-in.

**It changes which metrics investors trust.** Active installed base (not cumulative shipments), activation and utilisation by cohort, complement units per active base per period, recurring contribution per active base, base subsidy and cash payback, replacement cycle, warranty and service cost, and channel inventory versus end-customer deployment.

## How do you calculate installed-base economics?

For one deployed base unit:

```text
initial investment = base COGS + installation + onboarding + CAC - base revenue
```

Positive when you are subsidising. Recurring contribution per period:

```text
RC = (complement units × contribution per complement)
   + service contribution
   - support and warranty cost
```

```text
simple cash payback (periods) = initial investment / RC
```

```text
lifecycle contribution = -initial investment
                       + Σ_t [ survival_t × RC_t / (1 + r)^t ]
                       - end-of-life cost
```

**Caveat on the lifecycle formula.** It hides three assumptions that usually do the most damage: that `RC_t` is stable (complement prices erode, third-party alternatives appear), that survival is independent of usage (it is not — dormant units survive on paper and generate nothing), and that a single average lifetime stands in for a survival curve. Use cohort survival where you have it, and always show a downside case.

Two ratios stop shipment growth from hiding a weak engine:

```text
active-base rate  = active base units / deployed base units
attachment rate   = complement units sold / active base units
```

If distributor inventory grows faster than end use, recognised base revenue looks healthy before recurring demand exists.

Finally, price the *system*:

```text
customer TCO = base price + expected complement spend + service
             + downtime + switching and disposal cost
```

A low base price creates no customer value if lifecycle cost is unpredictable. In procurement-led categories, a transparent, capped TCO is a go-to-market weapon.

## Worked example

A connected laboratory device sells for **$250** and costs **$310** to make and deliver — a **$60** base subsidy. Onboarding and acquisition add **$90**. Total initial investment: **$150**.

The required cartridge pack sells for **$45** with **$12** of variable cost, so contribution per pack is **$33**. An active customer uses **1.5 packs per month**. Service adds **$8** of monthly contribution after support cost.

```text
monthly RC   = (1.5 × $33) + $8 = $49.50 + $8 = $57.50
cash payback = $150 / $57.50   = 2.61 months
```

At a 30-month average active life with stable contribution:

```text
lifecycle contribution = -$150 + (30 × $57.50) = $1,575
```

The subsidy alone clears after `$60 / $33 = 1.82` packs; the full investment after `$150 / $33 = 4.55` packs, or **3.03 months** of cartridges before counting service.

**Now stress it.** Suppose usage is 0.6 packs per month and service contribution falls to $4:

```text
monthly RC   = (0.6 × $33) + $4 = $19.80 + $4 = $23.80
cash payback = $150 / $23.80    = 6.30 months
```

And if average active life is only five months:

```text
lifecycle contribution = -$150 + (5 × $23.80) = -$31
```

Same 73% cartridge margin, negative business. Cutting usage by 60% and life by 83% turns +$1,575 into −$31. That is the whole lesson: **attachment and survival, not complement margin, decide the outcome.** Gate subsidies on observed cohort behaviour, and finance against cash payback rather than an undiscounted lifetime number.

## What are the common mistakes?

- **Assuming the base must lose money.** Theory says otherwise (Schmalensee). A differentiated base can carry positive margin *and* meter well — that is a better business, not a lesser one.
- **Using cumulative shipments as the installed base.** Retired, idle, returned, and channel-held units generate nothing. Report active base and define "active."
- **Computing lifetime value from revenue.** Use contribution after consumables, service, warranty, support, and channel fees.
- **Ignoring working capital.** Inventory, receivables, installation labour, and replacement units create a cash trough that a profitable-looking P&L will not show.
- **Treating incompatibility as strategy.** Artificial exclusion invites regulation, third-party entry, and procurement resistance. If certification is genuinely required for safety, make the requirement evidence-based, proportionate, and disclosed before purchase.

## When does the razor-and-blades model break?

- **The complement becomes contestable.** Refill and clone markets, third-party service, or a digital substitute detach recurring revenue from your installed base.
- **Usage is episodic or shared.** If the base sits idle, or is shared across an unpredictable pool of users, consumption cannot be forecast per unit and payback becomes unmanageable.
- **The base outlives the relationship.** Durable goods that last a decade against a three-year relationship strand the subsidy.
- **A channel owns the customer.** If a distributor controls the end relationship, you cannot see activation, cannot upsell complements, and cannot detect channel stuffing.
- **The aftermarket attracts scrutiny.** *Kodak* is the standing reminder that competition for the initial sale does not immunise restrictive aftermarket conduct. Right-to-repair rules and procurement policy push the same direction.

## Frequently asked questions

**Q:** Should we price the base unit below cost?

**A:** Only if the arithmetic says so. Subsidy is justified when it materially raises activation among customers who will actually attach, and when you can finance the cash trough. Model both settings against observed cohort attachment before committing; the theory does not default to a subsidy.

**Q:** How do we stop third parties from taking the complement?

**A:** Preferably by being better and easier — verified performance, guaranteed supply, warranty coverage that stays intact, and pricing the buyer can predict. Technical or contractual exclusion may be defensible where safety or validation genuinely requires it, but it is the weakest foundation and the one most likely to draw legal and regulatory attention.

**Q:** What counts as an "active" base unit?

**A:** Define it before you report it: a unit that generated at least one complement transaction or metered use in the period, net of returns and units sitting in channel inventory. Publish the definition and keep it stable across periods.

**Q:** Is Hardware-as-a-Service just razor-and-blades with better packaging?

**A:** No. HaaS collapses the base and the complement into one recurring price, which shifts residual-value and utilisation risk onto you and usually removes the up-front cash inflow entirely. Razor-and-blades keeps two prices and two demand curves. Compare both against your financing capacity, not just your margin target. See [Hardware-as-a-Service](/wiki/business-models/hardware-as-a-service).

**Q:** Can software-only companies use this model?

**A:** Yes, in the two-part-tariff sense — a low platform fee plus metered usage. But the discipline differs: without a physical base there is no inventory, no warranty, and much weaker attachment, so the "razor" is really a [freemium](/wiki/pricing/models-and-metering/freemium-model) or [hybrid pricing](/wiki/pricing/models-and-metering/hybrid-pricing) decision rather than an installed-base one.

> **Note:** This page is educational and does not constitute legal or financial advice. Antitrust treatment of tying and aftermarket restrictions, warranty-conditioning rules, and right-to-repair obligations vary by jurisdiction and change over time. Consult qualified counsel before designing complement exclusivity or certification requirements.

## Related concepts

- [Hardware-as-a-Service](/wiki/business-models/hardware-as-a-service) — compare a split-price installed base with a single bundled recurring contract.
- [Subscription Model](/wiki/pricing/models-and-metering/subscription-model) — price recurring access where no consumable is required.
- [Hybrid Pricing](/wiki/pricing/models-and-metering/hybrid-pricing) — combine a platform fee with metered usage.
- [Transaction-Based Pricing](/wiki/pricing/models-and-metering/transaction-based-pricing) — meter on completed events rather than units shipped.
- [Pricing Metric / Value Metric](/wiki/pricing/models-and-metering/pricing-metric-value-metric) — decide whether units, procedures, capacity, or outcomes should drive price.
- [Switching Costs](/wiki/economics-for-founders/switching-costs) — separate operational embedding from artificial incompatibility.
- [Moats](/wiki/strategy/moats) — test whether attachment survives a capable competitive response.
- [Vertical Integration](/wiki/strategy/vertical-integration) — decide which base and complement layers to own.

## Sources

1. Randal C. Picker, ["The Razors-and-Blades Myth(s)"](https://lawreview.uchicago.edu/print-archive/razors-and-blades-myths), *University of Chicago Law Review* 78(1), 2011. Archival evidence that Gillette did not run a low-razor/high-blade strategy during its 1904–1921 patent period and adopted it only afterwards, to match the market. See also Picker, ["Gillette's Strange History with the Razor and Blade Strategy"](https://hbr.org/2010/09/gillettes-strange-history-with), *Harvard Business Review*, September 2010.
2. Richard Schmalensee, ["Pricing the razor: A note on two-part tariffs"](https://doi.org/10.1016/j.ijindorg.2015.06.006), *International Journal of Industrial Organization* 42, 2015, 19–22. Shows that below-cost base pricing is not generally optimal, and identifies the demand conditions under which it is.
3. Walter Y. Oi, ["A Disneyland Dilemma: Two-Part Tariffs for a Mickey Mouse Monopoly"](https://doi.org/10.2307/1885550), *Quarterly Journal of Economics* 85(1), 1971, 77–96. Foundational two-part-tariff result underlying the model.
4. HP Inc., [Fiscal 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/47217/000004721725000071/hpq-20251031.htm), for the year ended October 31, 2025, filed December 10, 2025; segment figures cross-checked against the [Q4 FY25 earnings release](https://www.hp.com/content/dam/sites/garage-press/press/press-releases/2025/q4-fy25-earnings/HP_Q4_2025_Earnings_Press_Release.pdf). Printing and Supplies revenue, segment earnings, and operating margins.
5. Intuitive Surgical, Inc., [Fiscal 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1035267/000103526726000010/isrg-20251231.htm), for the year ended December 31, 2025. Installed base, revenue by category, operating-lease revenue, per-procedure instrument revenue, and service-contract pricing ranges.
6. *Eastman Kodak Co. v. Image Technical Services, Inc.*, [504 U.S. 451 (1992)](https://www.law.cornell.edu/supremecourt/text/504/451), via Cornell Legal Information Institute. Aftermarket tying and monopolisation claims may proceed despite equipment-market competition.

**Source-use note:** SEC filings are primary statements by the reporting companies and describe their own economics; they do not establish that any particular model will work for a startup. The connected-laboratory-device example is hypothetical and the figures are illustrative.
