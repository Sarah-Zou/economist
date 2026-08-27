# Editorial handoff

**Scheduled concept:** CAC  
**Calendar date:** 2026-09-10  
**Priority / phase:** 61 / P3  
**Proposed page title:** Customer Acquisition Cost: A Cohort-Based Guide for Founders  
**Recommended URL:** `/wiki/unit-economics/customer-acquisition-cost`  
**Primary keyword:** customer acquisition cost  
**Search intent:** Practical metric guidance. The reader wants to calculate CAC correctly, choose an attributable cost boundary, align spend with acquired-customer cohorts, compare channels and segments, and use CAC in pricing, fundraising, and growth decisions.

**Suggested meta title:** Customer Acquisition Cost for Founders  
**Suggested meta description:** Calculate CAC by cohort and channel, define acquisition spend correctly, handle sales-cycle lag, and avoid misleading blended averages.

---

# Complete wiki draft

---
title: "Customer Acquisition Cost: A Cohort-Based Guide for Founders"
metaTitle: "Customer Acquisition Cost for Founders"
metaDescription: "Calculate CAC by cohort and channel, define acquisition spend correctly, handle sales-cycle lag, and avoid misleading blended averages."
oneLiner: "Customer acquisition cost is the attributable cost required to add a new customer, measured with a defined cost boundary, cohort, and time lag."
prereqs: ["Unit Economics", "Distribution Channels", "Sales Funnel Metrics"]
tags: ["CAC", "customer acquisition cost", "go-to-market", "unit economics", "payback"]
readingTime: 11
lastUpdated: "2026-08-12"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/unit-economics/customer-acquisition-cost"
---

## Snapshot

**Customer acquisition cost (CAC)** measures how much attributable sales and marketing investment is required to add a new customer. The basic formula is simple:

`CAC = acquisition cost / new customers acquired`

The hard part is defining both terms. CAC changes materially depending on whether the numerator includes only media, all variable acquisition expense, or fully loaded sales and marketing cost; whether the denominator counts contracts, accounts, locations, or users; and whether spend is matched to the cohort it actually produced.

A useful CAC is not one company-wide number. Founders need consistent cohort, channel, segment, and product views plus a reconciliation to total spend.

## Clear definition

Similarweb defines CAC as the portion of sales and marketing expenses allocated to acquiring new customers, while separating retention and expansion cost. That separation matters because spending on the installed base should not be divided by new logos. ([Similarweb fiscal 2025 results](https://www.sec.gov/Archives/edgar/data/1842731/000184273126000009/a6-kxexhibit991xq431122025.htm))

CAC is an operating metric, not a standardized GAAP measure. Companies may define it differently. The founder therefore needs a metric contract that states:

- the acquisition event;
- the customer unit;
- included and excluded costs;
- attribution and lag rules;
- treatment of free, self-serve, partner, and acquired customers; and
- whether the result is cash, expense, or normalized cost.

Three views are commonly useful:

1. **Paid-media CAC:** media and directly variable campaign cost divided by attributed new customers.
2. **Variable CAC:** paid media, variable sales compensation, partner fees, and other incremental acquisition cost divided by new customers.
3. **Fully loaded CAC:** all acquisition-oriented sales and marketing cost, including relevant payroll, tools, events, management, and allocated overhead, divided by new customers.

Do not mix the numerator from one view with the label from another.

## Why this matters to founders

### It determines whether growth creates or consumes value

Revenue growth can accelerate while cash efficiency deteriorates. CAC must be compared with gross-profit payback and risk-adjusted lifetime value, not revenue alone.

### It exposes channel quality

Two channels with the same lead volume can have different customer fit, sales effort, activation, retention, and expansion. Channel decisions should use cohort economics, not click or lead cost.

### It shapes pricing and packaging

A high-touch sales motion is difficult to support with low contract value unless expansion, margin, or retention is exceptional. CAC can reveal that the problem is packaging or target segment rather than salesperson productivity.

### It makes fundraising claims auditable

Investors will test whether CAC excludes founder labor, counts organic demand created by past spending, or benefits from a temporary channel. A clear bridge from the ledger to the metric is more credible than a single ratio.

## The key framework: a CAC metric contract

### 1. Define the acquired unit

Choose the economic buyer: account, household, location, merchant, employer, or paying workspace. Do not divide enterprise spend by individual seats if the account is the buying unit.

### 2. Define the acquisition event

Use a reproducible event such as first paid contract, first successfully collected invoice, activated account, or first completed transaction. A signed free pilot is not necessarily an acquired customer.

### 3. Define the cost boundary

Start with costs that would not exist without the acquisition program. Then create a fully loaded view that allocates shared acquisition resources consistently.

`fully loaded acquisition cost = media + sales compensation + marketing payroll + partner fees + tools + events + acquisition operations + allocated overhead`

Separate retention, customer success, and expansion spending when possible. Lesaka describes a land-and-expand model in which additional products can raise LTV with little incremental CAC; that claim is meaningful only if acquisition and expansion costs are tracked separately. ([Lesaka 2025 annual report](https://www.sec.gov/Archives/edgar/data/1041514/000106299325016372/lesaka_formars.pdf))

### 4. Match spend to outcomes

If the median sales cycle is 90 days, dividing March spend by March wins creates timing noise. Use lead-created, opportunity-created, or weighted-lag cohorts. For long cycles, maintain a spend-to-cohort schedule and update it as opportunities resolve.

### 5. Segment before averaging

Calculate CAC by channel, geography, product, contract size, and customer type. Also show volume, conversion, and retention so a small, unusually efficient cohort does not dominate the narrative.

### 6. Reconcile to the ledger

`total sales and marketing expense = acquisition cost + retention/expansion cost + brand/market development + excluded items`

The bridge prevents a favorable operating metric from silently excluding a growing share of spend.

## Worked example

A B2B startup spends the following on a quarterly acquisition cohort:

- paid media: `$45,000`;
- sales commissions on new business: `$30,000`;
- partner referral fees: `$15,000`;
- acquisition-focused payroll and tools: `$45,000`; and
- allocated acquisition management and overhead: `$15,000`.

The program produces 30 new paying accounts after the normal sales-cycle lag.

`paid-media CAC = $45,000 / 30 = $1,500`

`variable CAC = ($45,000 + $30,000 + $15,000) / 30 = $3,000`

`fully loaded CAC = $150,000 / 30 = $5,000`

The company should not present `$1,500` as company CAC if sales labor and partner fees are required to close the accounts.

Now segment the cohort:

- inbound content produced 18 accounts from `$54,000` of attributable cost: `$3,000` CAC;
- outbound produced 12 accounts from `$96,000`: `$8,000` CAC.

Outbound is not automatically bad. Suppose its accounts generate `$1,600` of monthly gross profit versus `$500` for inbound. Simple payback is five months for outbound and six months for inbound. CAC must be interpreted with margin, retention, and capacity.

If five of the 30 accounts never activate and the company defines acquisition as activated paying account, fully loaded CAC is:

`$150,000 / 25 = $6,000`

That denominator decision should be explicit and stable.

## Common mistakes and misinterpretations

- **Counting leads, trials, or signed pilots as customers.** The denominator must represent the economic acquisition event.

- **Using current-period spend against current-period wins despite a long sales cycle.** Match spend to the cohort it generated.

- **Reporting paid-media CAC as fully loaded CAC.** Include the labor and channel costs required to close, or label the narrower metric accurately.

- **Using one blended CAC.** Segment and channel mix can change faster than the blended average reveals.

## When this breaks

CAC is unstable when cohort volume is small, sales cycles are long, attribution is multi-touch, organic demand reflects years of brand investment, or a founder personally closes early customers without market compensation. It can also mislead in marketplace and product-led models where one side is subsidized, free users create value, or acquisition occurs gradually through team adoption.

Acquisitions, resellers, and bundled contracts require separate treatment. MediaAlpha describes a platform through which insurers target customer acquisition based on expected value; platform transaction value is not the buyer's own CAC unless the buyer's full conversion and sales cost is included. ([MediaAlpha 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1818383/000181838326000090/a10k_ars2025.pdf))

Finally, CAC is not a substitute for incrementality. A campaign can receive attribution for customers who would have arrived anyway. Use holdouts, geographic tests, or credible causal designs where material. At minimum, distinguish attributed CAC from incremental CAC.

## Related concepts

- [CAC Payback Period](/wiki/unit-economics/cac-payback-period): measure how quickly gross profit recovers acquisition investment.
- [Customer Lifetime Value](/wiki/unit-economics/customer-lifetime-value): estimate risk-adjusted future customer contribution.
- [LTV:CAC Ratio](/wiki/unit-economics/ltv-cac-ratio): compare matched lifetime value and acquisition cost.
- [Distribution Channels](/wiki/go-to-market/distribution-channels): identify the mechanism that creates and converts demand.
- [Sales Funnel Metrics](/wiki/go-to-market/sales-funnel-metrics): connect stage conversion and sales-cycle lag to acquisition.
- [Cohort Analysis](/wiki/unit-economics/cohort-analysis): keep customer groups and measurement windows reproducible.

## Sources

- [Similarweb, fiscal 2025 results and operating metric definitions](https://www.sec.gov/Archives/edgar/data/1842731/000184273126000009/a6-kxexhibit991xq431122025.htm)
- [Lesaka Technologies, 2025 annual report](https://www.sec.gov/Archives/edgar/data/1041514/000106299325016372/lesaka_formars.pdf)
- [MediaAlpha, 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1818383/000181838326000090/a10k_ars2025.pdf)
- [WEX, 2025 annual report](https://www.sec.gov/Archives/edgar/data/1309108/000130910825000074/wex2025ars.pdf)
- [SEC, Non-GAAP Financial Measures interpretations](https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/non-gaap-financial-measures)

---

# Recommended internal links

Link to CAC Payback Period, Customer Lifetime Value, LTV:CAC Ratio, Distribution Channels, Sales Funnel Metrics, and Cohort Analysis.

# Short source list

Similarweb's current metric definitions; Lesaka, MediaAlpha, and WEX annual filings; SEC guidance on clearly defined supplemental metrics.
