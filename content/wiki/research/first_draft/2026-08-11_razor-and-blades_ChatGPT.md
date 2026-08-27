# Editorial handoff

**Scheduled concept:** Razor-and-Blades  
**Calendar date:** 2026-08-11  
**Priority / phase:** 31 / P2  
**Proposed page title:** Razor-and-Blades Business Model: Pricing the Installed Base  
**Recommended URL:** `/wiki/business-models/razor-and-blades`  
**Primary keyword:** razor and blades business model  
**Search intent:** Practical business-model research. The reader wants to understand when subsidizing a durable product to earn recurring complement revenue works, how to calculate installed-base economics, and how lock-in, churn, interoperability, and regulation affect the model.

**Suggested meta title:** Razor-and-Blades Business Model for Founders  
**Suggested meta description:** Model device subsidies, recurring contribution, payback, retention, and lock-in in a practical razor-and-blades business model.

---

# Complete wiki draft

---
title: "Razor-and-Blades Business Model: Pricing the Installed Base"
metaTitle: "Razor-and-Blades Business Model for Founders"
metaDescription: "Model device subsidies, recurring contribution, payback, retention, and lock-in in a practical razor-and-blades business model."
oneLiner: "Sell or subsidize a durable access product, then earn recurring margin from the complements required to keep using it."
prereqs: ["Unit Economics", "Customer Lifetime Value", "Switching Costs"]
tags: ["razor and blades", "business models", "installed base", "recurring revenue", "pricing", "lock-in"]
readingTime: 11
lastUpdated: "2026-08-12"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/business-models/razor-and-blades"
---

## Snapshot

The **razor-and-blades model** links a durable base product to recurring complements. The base—hardware, equipment, a dispenser, a console, or another installed asset—creates access. Consumables, accessories, service, content, or usage then generate recurring contribution.

The model works when the installed base remains active, complement demand is frequent and measurable, recurring contribution repays acquisition and hardware subsidies quickly enough, and customers continue to receive value. It fails when attachment is weak, substitutes are easy, the durable product lasts longer than the relationship, or lock-in produces customer backlash and legal exposure.

A cheap “razor” is not the definition and is not always optimal. Economic research on durable goods and complementary products shows that optimal pricing depends on customer expectations, commitment, competition, and aftermarket behavior. ([Cabral, “Pricing the razor,” 2016](https://www.sciencedirect.com/science/article/pii/S0167718715000715))

## Clear definition

A razor-and-blades offering has four parts:

1. a **base unit** that enables future consumption;
2. a **complement** purchased repeatedly or metered over time;
3. an **attachment mechanism** that links complement demand to the installed base; and
4. a **lifecycle relationship** long enough for recurring contribution to recover the initial investment.

Examples include printers and ink, surgical systems and instruments, game consoles and software, connected equipment and service, water systems and filters, and some hardware-plus-subscription products.

The model differs from an ordinary subscription. The base asset creates a physical or technical installed base and often requires meaningful up-front cost. It also differs from simple bundling: the business depends on repeated complement transactions after initial adoption.

Intuitive Surgical demonstrates the accounting shape. In its 2025 Form 10-K, recurring instruments, accessories, service, and operating-lease revenue represented about 84% of total revenue, while systems create the installed base that drives procedures and recurring use. ([Intuitive Surgical, 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1035267/000103526726000010/isrg-20251231.htm)) This does not mean every installed-base business should copy its pricing; it shows why procedure volume and system utilization matter more than unit shipments alone.

## Why this matters to founders

### It changes what acquisition means

Selling the base unit may create little or negative contribution. The economic acquisition event is activating a durable customer relationship. Hardware gross margin alone can therefore understate or overstate value.

### It creates a financing problem

Inventory and subsidy are paid before recurring revenue arrives. Rapid growth can consume cash even with strong lifetime economics. Founders need a cohort-based payback model, working-capital forecast, warranty reserve, and financing plan—not just LTV divided by CAC.

### It shapes product architecture and pricing

The company must decide whether complements are proprietary, certified, interoperable, or open. Strong attachment can improve predictability, but customers may demand portability and transparent lifecycle pricing. A founder should win through superior reliability, convenience, and outcomes before relying on technical exclusion.

### It affects fundraising metrics

Relevant investor metrics include:

- active installed base, not cumulative shipments;
- activation and utilization by cohort;
- complement units per active base per period;
- recurring contribution per active base;
- base-unit subsidy and payback;
- retention, reactivation, and replacement cycle;
- warranty, service, and failure cost; and
- channel inventory versus end-customer deployment.

## The key framework: installed-base unit economics

For one new customer or deployed base unit:

`initial investment = base COGS + installation + onboarding + CAC − base revenue`

The initial investment is positive when the company subsidizes acquisition.

Recurring contribution per period is:

`RC = complement units × contribution per complement + service contribution − support and warranty cost`

Simple payback is:

`payback periods = initial investment / recurring contribution per period`

Expected lifecycle contribution is:

`lifecycle contribution = base contribution − CAC − onboarding + Σ(retention_t × recurring contribution_t / (1+r)^t) − end-of-life cost`

Use a survival curve rather than one average lifetime when cohorts are available. Retention and usage often correlate: inactive customers may technically remain installed but generate no complement demand.

### Attachment and utilization

Two measures prevent shipment growth from hiding a weak engine:

`active-base rate = active base units / deployed base units`

`attachment rate = complement units sold / active base units`

For transaction-linked complements, also track:

`take rate or complement revenue per use = recurring revenue / completed uses`

If distributor inventory rises faster than end use, recognized base revenue can look healthy before recurring demand exists.

### Price the system, not each item in isolation

Model customer total cost of ownership:

`customer TCO = base price + expected complement spend + service + downtime + switching and disposal cost`

A low base price does not create value if the lifecycle price is unpredictable or punitive. Transparent TCO can be a go-to-market advantage, especially in procurement-led categories.

## Worked example

A connected laboratory device sells for `$250` but costs `$310` to manufacture and deliver, creating a `$60` base subsidy. Onboarding and acquisition cost another `$90`, so the total initial investment is `$150`.

The required cartridge pack sells for `$45` and has `$12` of variable cost, producing `$33` of contribution. An active customer uses 1.5 packs per month. Service adds another `$8` of monthly contribution after support cost.

`monthly recurring contribution = 1.5 × $33 + $8 = $57.50`

`simple payback = $150 / $57.50 = 2.61 months`

If the average active lifetime is 30 months and recurring contribution remains stable:

`lifecycle contribution = −$150 + 30 × $57.50 = $1,575`

The base subsidy alone is recovered after:

`$60 / $33 = 1.82 cartridge packs`

The full acquisition investment requires:

`$150 / $33 = 4.55 cartridge packs`, or about `3.03 months` at 1.5 packs per month before counting service contribution.

Now stress the model. If customers use only 0.6 packs per month and service contribution falls to `$4`, monthly recurring contribution becomes:

`0.6 × $33 + $4 = $23.80`

Payback stretches to `6.30 months`. If average active life is only five months, lifecycle contribution is negative:

`−$150 + 5 × $23.80 = −$31`

The attractive headline margin on cartridges cannot repair weak activation and retention. This is why founders should gate subsidies by observed cohort behavior and design financing around cash payback, not undiscounted theoretical LTV.

## Common mistakes and misinterpretations

- **Assuming the base must lose money.** A valuable, differentiated base product can carry positive margin.

- **Using cumulative shipments as the installed base.** Retired, idle, returned, or channel-held units do not generate recurring demand.

- **Calculating LTV from revenue.** Use contribution after consumables, service, warranty, and support.

- **Ignoring working capital.** Inventory, receivables, installation, and replacement units can create a severe cash trough.

## When this breaks

The model breaks when customers can use third-party complements easily, when usage is episodic, when the base is shared across too many users to predict consumption, or when technological change makes the base obsolete before payback. It also weakens when a powerful channel owns the customer relationship or when the complement can be unbundled digitally.

Aftermarket control can create legal risk. In *Eastman Kodak v. Image Technical Services*, the U.S. Supreme Court allowed claims concerning service and parts aftermarkets to proceed despite competition in equipment markets, emphasizing that information and switching costs can matter. ([U.S. Supreme Court opinion via Cornell LII](https://www.law.cornell.edu/supremecourt/text/504/451)) The case does not make closed ecosystems unlawful by default. It does mean founders should not assume competition for the initial sale eliminates scrutiny of restrictive aftermarket practices.

Safety-critical categories create another limit. Certified complements and service can be justified by reliability, but the policy should be evidence-based, proportionate, and communicated before purchase.

## Related concepts

- [Hardware-as-a-Service](/wiki/business-models/hardware-as-a-service): compare an installed-base model with one bundled recurring contract.
- [Subscription Model](/wiki/pricing/models-and-metering/subscription-model): understand recurring access without a required consumable.
- [Switching Costs](/wiki/economics-for-founders/switching-costs): distinguish operational integration from artificial incompatibility.
- [Unit Economics](/wiki/unit-economics): model retained recurring contribution by cohort.
- [Pricing Metric and Value Metric](/wiki/pricing/models-and-metering/pricing-metric-value-metric): decide whether units, procedures, capacity, or outcomes should drive price.
- [Vertical Integration](/wiki/strategy/vertical-integration): decide which base and complement layers to own.

## Sources

- [Luís Cabral, “Pricing the razor,” 2016](https://www.sciencedirect.com/science/article/pii/S0167718715000715)
- [Intuitive Surgical, 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1035267/000103526726000010/isrg-20251231.htm)
- [HP Inc., 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/47217/000004721725000071/hpq-20251031.htm)
- [Eastman Kodak Co. v. Image Technical Services, U.S. Supreme Court, 1992](https://www.law.cornell.edu/supremecourt/text/504/451)

---

# Recommended internal links

Use links to Hardware-as-a-Service, Subscription Model, Switching Costs, Customer Lifetime Value, Pricing Metric and Value Metric, and Vertical Integration.

# Short source list

Cabral's durable-goods pricing paper; Intuitive Surgical and HP annual filings; the U.S. Supreme Court's Kodak aftermarket opinion.
