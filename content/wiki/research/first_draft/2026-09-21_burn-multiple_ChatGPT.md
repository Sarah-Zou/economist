# Editorial handoff

**Scheduled concept:** Burn Multiple  
**Calendar date:** 2026-09-21  
**Priority / phase:** 72 / P3  
**Proposed page title:** Burn Multiple: Measuring the Cash Cost of ARR Growth  
**Recommended URL:** `/wiki/unit-economics/burn-multiple`  
**Primary keyword:** burn multiple  
**Search intent:** Practical SaaS efficiency analysis. The reader wants to calculate burn multiple, understand the timing and sign conventions, interpret changes, and know when ARR growth is the wrong denominator.

**Suggested meta title:** Burn Multiple Explained for SaaS Founders  
**Suggested meta description:** Calculate burn multiple, connect cash burn to net new ARR, and avoid misleading results caused by timing, acquisitions, or weak revenue quality.

---

# Complete wiki draft

---
title: "Burn Multiple: Measuring the Cash Cost of ARR Growth"
metaTitle: "Burn Multiple Explained for SaaS Founders"
metaDescription: "Calculate burn multiple, connect cash burn to net new ARR, and avoid misleading results caused by timing, acquisitions, or weak revenue quality."
oneLiner: "Burn multiple estimates how much net cash a company consumes to add one dollar of net new annual recurring revenue."
prereqs: ["ARR and MRR", "Burn Rate and Runway", "Free Cash Flow"]
tags: ["burn multiple", "SaaS efficiency", "ARR", "cash burn", "fundraising"]
readingTime: 12
lastUpdated: "2026-08-12"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/unit-economics/burn-multiple"
---

## Snapshot

The **burn multiple** relates cash consumption to recurring-revenue growth:

`burn multiple = net burn during the period / net new ARR during the period`

If a company uses `$2 million` of cash while adding `$1 million` of ARR, its burn multiple is `2.0x`. Lower generally indicates more capital-efficient growth. But a negative denominator, acquisition-driven ARR, annual prepayments, or inconsistent periods can make the number meaningless.

Burn multiple is a diagnostic. It does not prove that ARR is profitable, durable, collectible, or high margin.

## Clear definition

David Sacks introduced the measure at Craft Ventures as net burn divided by net new ARR. The intent was to put cash use in the numerator so a larger result visibly means worse efficiency. ([Craft Ventures, “The Burn Multiple”](https://www.craftventures.com/articles/the-burn-multiple))

The metric uses **net** burn, not gross operating expense, and **net new** ARR, not bookings or new-logo ARR. Net new ARR already includes expansion, contraction, and churn during the period:

`net new ARR = ending ARR - beginning ARR`

`net burn = operating and investing cash outflows funded by cash reserves, using the company’s stated policy`

There is no accounting standard for either input. ARR is an operating metric, and founders differ on whether net burn includes capital expenditure, interest, debt principal, restructuring, or acquisition costs. That makes definition and reconciliation more important than a benchmark table.

## Why this matters to founders

### It connects growth claims with financing needs

ARR growth on a pitch deck can look attractive while the cash required to create it remains hidden. Burn multiple puts both on the same line and shows how much external capital the current growth engine consumes.

### It detects deteriorating efficiency early

If sales hiring, marketing, or implementation capacity rises before new ARR, the multiple can worsen. A temporary increase may be deliberate, but persistent deterioration calls for a cohort, channel, and capacity review.

### It supports scenario planning

Management can compare plans on the basis of expected net new ARR and cash use. A slower plan may actually destroy more value if fixed overhead remains high; a faster plan may be sensible if payback and retention are strong.

### It creates a bridge to fundraising

Multiplying a planned ARR increment by a realistic burn multiple offers a rough capital requirement. The result must then be converted into a monthly cash forecast with hiring, working capital, and contingency.

## The key framework: define the period, normalize both sides, then diagnose

### 1. Use matched periods

Calculate quarterly burn over the same quarter in which ARR changes, and annual burn over the same year. Because sales expense may precede ARR, also track rolling four-quarter results and lagged diagnostic views.

### 2. Build an ARR bridge

Show beginning ARR, new-logo ARR, expansion, contraction, churn, foreign exchange, acquisitions, and ending ARR. For core operating efficiency, exclude acquired ARR and disclose the reconciliation.

### 3. Build a cash bridge

Start with the change in cash and marketable securities. Remove equity and debt financing, asset purchases or sales unrelated to operations, and other nonoperating movements. State whether capital expenditure is included.

The SEC’s guidance on free cash flow is instructive: the measure has no uniform definition, requires a clear calculation, and should not imply cash is wholly discretionary. Burn should receive the same treatment. ([SEC Non-GAAP Financial Measures C&DIs](https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/non-gaap-financial-measures))

### 4. Calculate and preserve sign conventions

Use a positive number for cash consumed. If the company generates cash, label the numerator as negative net burn or report cash generation separately. Do not force a comforting zero.

### 5. Diagnose the drivers

Pair the result with:

- new-logo and expansion ARR;
- GRR and NRR;
- gross margin;
- CAC payback by channel;
- quota capacity and rep ramp;
- implementation and customer-success load; and
- cash runway.

### 6. Track cohorts and stages

An early product team can have high burn before repeatable revenue exists. Once go-to-market investment is scaling, the multiple becomes more informative. Compare the company with its own prior periods and plan before using external rules of thumb.

Craft Ventures adapts the metric for marketplaces by replacing net new ARR with growth in annualized gross profit. That change is economically important because gross merchandise value or total transaction volume does not belong to the platform. ([Craft Ventures, marketplace adaptation](https://www.craftventures.com/articles/applying-the-burn-multiple-to-marketplace-business-models))

## Worked example

A SaaS company begins the quarter with `$8.0 million` ARR and ends with `$9.2 million`. The ARR bridge shows:

- `$1.4 million` new-logo ARR;
- `$0.4 million` expansion;
- `$0.2 million` contraction; and
- `$0.4 million` churn.

`net new ARR = $1.4m + $0.4m - $0.2m - $0.4m = $1.2m`

Cash falls from `$10.0 million` to `$7.4 million`, but the company also bought servers for `$300,000` and received `$500,000` from an equipment loan. With a policy that includes capex and removes financing:

`net burn = $10.0m + $0.5m - $7.4m = $3.1m`

`burn multiple = $3.1m / $1.2m = 2.58x`

If management instead uses operating cash burn excluding the server purchase, the numerator is `$2.8 million` and the multiple is `2.33x`. Neither definition is automatically wrong. The board packet should show the policy and bridge so readers understand the difference.

Now suppose `$0.5 million` of ending ARR came from an acquisition completed during the quarter. Organic net new ARR is only `$0.7 million`:

`organic burn multiple = $3.1m / $0.7m = 4.43x`

The unadjusted result overstates the efficiency of the internal growth engine. This is why the ARR bridge matters more than the decimal point.

## Common mistakes and misinterpretations

- **Using gross spend as the numerator.** The standard idea relates net cash consumption to growth; gross expense answers a different question.

- **Using bookings or new-logo ARR as the denominator.** Net new ARR must incorporate expansion, contraction, and churn.

- **Ignoring timing and one-offs.** Sales investment, collections, capex, acquisitions, and annual prepayments can distort a single quarter.

- **Assuming a low multiple means good growth.** Low-margin, concentrated, discounted, or rapidly churning ARR can be cheap to add and still destroy value.

## When this breaks

The metric is undefined or misleading when net new ARR is zero or negative. Dividing by a shrinking denominator yields an extreme or negative result that does not mean efficiency improved. Report cash burn and the ARR decline separately.

It is also weak for pre-ARR companies, project businesses, hardware, advertising, and transactional marketplaces. Replace ARR with a stable measure of annualized gross profit only when that measure genuinely represents the recurring economic base.

Fast changes in billing terms can shift cash without changing economics. Annual prepayments reduce near-term burn; monthly billing increases it. Compare cash metrics with collections, deferred revenue, and receivables.

Finally, investment and return can be separated by several quarters. A new sales cohort may consume cash now and produce ARR later. Rolling and lagged views can help, but no ratio removes the need for cohort-level payback and a causal forecast.

## Related concepts

- [ARR and MRR](/wiki/unit-economics/arr-mrr): construct the recurring-revenue denominator.
- [Burn Rate and Runway](/wiki/unit-economics/burn-rate-runway): define cash consumption and financing time.
- [NRR and GRR](/wiki/unit-economics/net-revenue-retention): separate expansion, contraction, and churn.
- [CAC Payback Period](/wiki/unit-economics/cac-payback-period): measure acquisition recovery at the cohort level.
- [Gross Margin](/wiki/unit-economics/gross-margin): test the quality of the added revenue.
- [Rule of 40](/wiki/unit-economics/rule-of-40): compare growth with a defined profitability margin.

## Sources

- [Craft Ventures, “The Burn Multiple”](https://www.craftventures.com/articles/the-burn-multiple)
- [Craft Ventures, “Applying the Burn Multiple to Marketplace Business Models”](https://www.craftventures.com/articles/applying-the-burn-multiple-to-marketplace-business-models)
- [SEC, Non-GAAP Financial Measures Compliance and Disclosure Interpretations](https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/non-gaap-financial-measures)
- [SaaS Metrics Standards Board, ARR standards document](https://www.saasmetricsboard.com/standards)
- [Vertical Aerospace, 2025 Form 20-F cash forecast disclosure](https://www.sec.gov/Archives/edgar/data/1867102/000110465926033487/evtl-20251231x20f.htm)

---

# Recommended internal links

Link to ARR and MRR, Burn Rate and Runway, NRR and GRR, CAC Payback Period, Gross Margin, and Rule of 40.

# Short source list

Craft Ventures’ original burn-multiple definition and marketplace adaptation, SEC non-GAAP guidance, SaaS Metrics Standards Board materials, and a current SEC cash-forecast disclosure.
