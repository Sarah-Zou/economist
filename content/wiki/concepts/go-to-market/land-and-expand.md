---
title: "Land-and-Expand: Grow Accounts From a Credible Initial Wedge"
metaTitle: "Land-and-Expand Strategy for Founders"
metaDescription: "Design a credible account wedge, measure GRR alongside NRR, calculate expansion CAC and payback, and avoid using upsell to hide churn."
oneLiner: "Land-and-expand wins a bounded initial use case, proves value, and then grows revenue through additional usage, users, products, or business units."
prereqs: ["Product-Market Fit", "Cohort Analysis", "Customer Success"]
tags: ["land and expand", "net revenue retention", "gross revenue retention", "account expansion", "upsell", "expansion CAC", "enterprise growth", "go-to-market", "B2B SaaS"]
readingTime: 13
lastUpdated: "2026-08-13"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/go-to-market/land-and-expand"
status: "published"
publishedAt: "2026-08-13"
---

<!--
Internal links verified against content/wiki/concepts on 2026-08-13.
Forward links to pages that do not exist yet:
/wiki/unit-economics/net-revenue-retention, /wiki/unit-economics/customer-acquisition-cost
Link scheme: pricing pages route under /wiki/pricing/<cluster>/<slug>; fundraising pages under
/fundraising/<slug>; other clusters under /wiki/<cluster>/<slug>.
-->

## Snapshot (TL;DR)

**What it is:** A customer-growth strategy that begins with a narrow, valuable, low-friction deployment and increases revenue only after the customer has evidence of success — through more users, more volume, more locations, more business units, more products, or a higher service tier.

**What it is not:** A small first contract. A token deal with no credible path to durable value and no named expansion trigger is not a "land" — it is a discount with optimism attached.

**Core mechanism:**

`bounded initial use case → verified outcome → named expansion trigger and buyer → incremental revenue → repeat`

**Founder rule:** Report **gross** revenue retention next to **net** revenue retention, always. NRR above 100% proves nothing about health if expansion from a handful of accounts is masking churn everywhere else.

**Core measures:** GRR, NRR, expansion rate, logo retention, expansion CAC, expansion payback on contribution, expansion concentration, and the share of accounts with a credible next use case.

## What is land-and-expand?

Land-and-expand separates two commercial jobs:

- **Land** — earn adoption in a bounded use case with manageable risk, a single budget owner, and a measurable outcome.
- **Expand** — increase the customer's *realised value* and, as a consequence, the company's recurring revenue.

The order matters and is not decorative. Expansion that precedes verified value is upsell, and upsell into an under-adopted account raises contraction risk and burns the champion who approved it.

### What does "expansion" actually mean?

Expansion units differ by business model, and picking the wrong one distorts everything downstream.

| Expansion unit | Typical model | What must be true | Failure signature |
| --- | --- | --- | --- |
| More seats or users | [Seat-based pricing](/wiki/pricing/models-and-metering/seat-based-pricing) | Each added user has a job to do | Provisioned seats that never log in |
| More volume or consumption | [Usage-based pricing](/wiki/pricing/models-and-metering/usage-based-pricing) | Consumption tracks value, not waste | Bill grows, outcome does not |
| More workloads or use cases | Platform / consumption | The second workload reuses the first's trust | Each workload sold like a new logo |
| More teams or business units | Enterprise | Architecture supports separation and governance | A new procurement cycle every time |
| More products | Suite | Adjacent product reuses the same workflow | Cross-sell with no shared job |
| Higher tier | [Good-better-best](/wiki/pricing/packaging-and-bundling/good-better-best) | The tier gates real capability | Upgrade to unlock something artificially withheld |
| Price increase | Any | Value has genuinely grown | Reported as "expansion" in the same number as adoption |

That last row is the one to police. A price increase and a workload addition can appear identically in an NRR figure while telling opposite stories about the product.

Public filings show the range. GitLab describes customers expanding "by adding users, adopting additional capabilities, or upgrading subscription tiers." Snowflake describes customers who "typically expand their usage significantly" as workloads move onto the platform. DocuSign describes "a land-and-expand model, where digital channels capture initial adoption and sales teams orchestrate expansion." Same strategy, three different units.

## Why does land-and-expand matter to founders?

**It lowers the initial proof burden.** A focused deployment can fit one budget owner, one integration, one team, one region. The customer does not have to approve your full vision before observing value — which is fortunate, because early on you cannot yet substantiate it.

**It can improve acquisition economics — but does not do so automatically.** Expansion starts from an existing relationship, product knowledge, and evidence, so it usually costs less than a new logo. It still consumes customer success, solution engineering, product, and sales capacity, and that cost belongs in the model.

**It constrains product architecture.** Permissions, billing, data separation, deployment options, admin visibility, and interoperability determine whether one successful team can become an organisational platform, or whether every new team is a fresh implementation project.

**It creates a seductive metric risk.** High NRR can coexist with weak GRR, heavy customer concentration, price increases, or loss-making service delivery. Founders must show the bridge, not the percentage.

## Key Facts

- **Best-in-class consumption expansion is roughly 125%, and it is disclosed as a rate, not a promise.** Snowflake reported a **net revenue retention rate of 125% as of January 31, 2026**, alongside **13,328 total customers** (up from 10,996 a year earlier) and **733 customers contributing more than $1 million in trailing 12-month product revenue** (up from 576). ([Snowflake, FY2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/1640147/000164014726000008/snow-20260131.htm))
- **Expansion rates decay, including at companies whose whole strategy is expansion.** GitLab reported a **Dollar-Based Net Retention Rate of 118% for fiscal year 2026, down from 123% for fiscal year 2025** — while continuing to describe driving "increased expansion within our existing customer base" as a core strategy. A falling NRR is not necessarily a failing strategy; it is what maturing cohorts look like. ([GitLab, FY2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/1653482/000162828026018731/gtlb-20260131.htm))
- **The land and the expansion are often run by different routes on purpose.** DocuSign describes "a land-and-expand model, where digital channels capture initial adoption and sales teams orchestrate expansion," which it says has been "particularly effective in transforming departmental users into company-wide" implementations; digital sales were **15% of total revenue** in the fiscal year ended January 31, 2026. ([DocuSign, FY2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/1261333/000126133326000021/docu-20260131.htm))
- **Expansion concentrates.** Snowflake's 733 customers above $1 million in trailing-12-month product revenue represent about **5.5% of its 13,328 customers** — a reminder that a headline NRR is an average over a highly skewed distribution, and that the top of the distribution moves it. ([Snowflake, FY2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/1640147/000164014726000008/snow-20260131.htm))

## How do you design a land-and-expand motion?

### 1. Choose a whole initial use case

The land should solve a *complete* job for a specific user and buyer — small enough to approve without a committee, large enough to demonstrate economic value. A half-job produces a customer who cannot tell whether the product worked.

### 2. Agree the proof before the sale closes

Document the baseline, the success outcome, the data source, the measurement period, and the customer's own responsibilities. Product activity is only useful when it connects to a business or risk outcome the buyer already cares about. See [Customer Success](/wiki/go-to-market/customer-success).

### 3. Map named expansion paths

For every land, write down the specific next step: which unit grows, who the next buyer is, what triggers the conversation, what technical dependency must be cleared, and what the value case will be.

"The entire enterprise" is not an expansion plan. "The EMEA compliance team, once the US team's Q3 audit closes, contingent on SSO and regional data residency" is.

### 4. Measure retention correctly — both numbers, always

`GRR = (starting recurring revenue − churn − contraction) ÷ starting recurring revenue`

`NRR = (starting recurring revenue − churn − contraction + expansion) ÷ starting recurring revenue`

`expansion rate = expansion recurring revenue ÷ starting recurring revenue`

GRR is capped at 100% and measures whether you keep what you had. NRR can exceed 100% and measures whether the cohort grows. **Reporting NRR alone is the single most common way founders mislead themselves.** Report logo retention and cohort maturity alongside both — a young cohort has not had time to churn.

### 5. Attach expansion economics

`expansion CAC = attributable expansion sales, success, solution, and incentive cost ÷ expanded accounts`

`expansion payback (months) = expansion investment ÷ monthly contribution from incremental recurring revenue`

If expansion requires *recurring* custom service, that cost belongs in gross margin, not in acquisition cost. Booking recurring delivery labour as a one-time acquisition expense makes every expansion look profitable and is the reason some "efficient" expansion motions never reach the margin they projected.

### 6. Test concentration and saturation

Report NRR excluding the largest one, three, and five customers. Report expansion by source unit. Report the share of accounts with a credible next use case — because mature accounts saturate, and a motion whose remaining runway is unmeasured is a forecast waiting to miss.

## Worked example: reading a cohort honestly

A fictional cohort begins the year with **100 customers** and **$1,000,000** of ARR. During the year: churn removes **$80,000**, contraction removes **$40,000**, and expansion adds **$260,000**.

### The headline numbers

`GRR = ($1,000,000 − $80,000 − $40,000) ÷ $1,000,000 = 88%`

`NRR = ($1,000,000 − $80,000 − $40,000 + $260,000) ÷ $1,000,000 = 114%`

`expansion rate = $260,000 ÷ $1,000,000 = 26%`

The cohort ends at **$1,140,000**. But **12% of starting ARR disappeared** before expansion did anything. The founder must not present 114% NRR as "14% organic growth with almost no churn" — the correct sentence is "we lost 12% and bought it back with 26% expansion."

### Expansion economics

The company spends **$65,000** on expansion sales, customer success, solution work, and incentives. At 80% contribution margin:

`incremental annual contribution = $260,000 × 80% = $208,000`

`monthly incremental contribution = $208,000 ÷ 12 = $17,333`

`expansion payback = $65,000 ÷ $17,333 = 3.75 months`

**Caveat on this figure.** It divides a full year's expansion investment by the monthly contribution of expansion that accrued *across* that year, not from day one. Treat 3.75 months as an order-of-magnitude comparison against new-logo payback, not as a cash-flow forecast. For a cash view, use the actual monthly bookings curve.

### Now inspect concentration

One customer produced **$130,000** of the expansion — half of it. Excluding that account:

`NRR = ($1,000,000 − $80,000 − $40,000 + $130,000) ÷ $1,000,000 = 101%`

The strategy still works. But the difference between 114% and 101% is one relationship, and capacity planning, forecasting, and the investor narrative should all say so.

### Now add the delivery cost

Suppose the expanded product requires **$4,000** of annual customer-specific service per expanded account, across 20 expanded accounts:

`recurring service cost = 20 × $4,000 = $80,000`

`net incremental annual contribution = $208,000 − $80,000 = $128,000`

`monthly = $128,000 ÷ 12 = $10,667`

`expansion payback = $65,000 ÷ $10,667 = 6.1 months`

Payback nearly doubles, from 3.75 to 6.1 months, and the 80% margin assumption is revealed as the load-bearing wall it always was. **Expansion ARR without delivery cost is not economic expansion.** See [Gross Margin](/wiki/unit-economics/gross-margin).

## What are the common mistakes?

- **Landing too small to prove value.** A token contract creates cost and no evidence. The customer cannot expand from a deployment that never demonstrated anything.
- **Selling the expansion in the first contract.** The customer should buy today's value. Pre-selling the roadmap converts a land into an obligation you have not yet earned.
- **Using NRR without GRR.** Expansion hides churn and contraction. Two companies at 114% NRR — one at 95% GRR, one at 88% — are not comparable businesses.
- **Reporting price increases as adoption.** Separate price, seats, usage, and cross-sell in the expansion bridge. If you cannot separate them, you cannot tell whether customers are getting more value or just paying more.
- **Treating expansion capacity as free.** Expansion competes with new-logo acquisition, onboarding, and escalations for the same customer success and solution engineering hours.

## When does land-and-expand break?

- **The initial use case is disconnected from the economic buyer.** A delighted team whose budget owner never saw the outcome cannot pull the account forward.
- **Architecture cannot support organisation-wide governance.** If permissions, data separation, admin visibility, or deployment options cannot handle a second business unit, expansion becomes a re-implementation.
- **Adjacent products do not reuse the workflow or the trust.** Cross-sell into a different job, a different user, and a different budget is new-logo acquisition with a familiar logo attached — price and staff it accordingly.
- **Procurement blocks incremental purchases, or the first contract locks in a low price.** Some enterprises make every addition a new cycle. Model expansion as a fresh buying process where that is true, and avoid multi-year terms that price the whole account at the wedge's value.
- **Usage-based expansion reflects waste rather than value.** Customers optimise consumption downward, or react badly to unpredictable bills. Pair consumption growth with realised outcomes, budget alignment, and transparent forecasts. See [Usage-Based Pricing](/wiki/pricing/models-and-metering/usage-based-pricing).
- **Expansion is really lock-in.** Revenue that persists because leaving is painful is not the same as revenue that persists because the product is valuable. The two look identical in NRR and behave very differently when a credible alternative appears. See [Switching Costs](/wiki/economics-for-founders/switching-costs).

## Frequently asked questions

**Q:** What is a good NRR?

**A:** There is no universal threshold, and the honest answer depends on the expansion unit. Consumption businesses can post very high rates — Snowflake reported 125% for fiscal 2026 — while seat-based businesses usually run lower because seats are bounded by headcount. Compare against companies with a similar expansion unit, cohort maturity, and segment, and always ask for the GRR beside it. A 130% NRR on 80% GRR describes a leaky bucket with a strong tap.

**Q:** Our NRR is falling. Is the strategy failing?

**A:** Not necessarily. Cohorts saturate: the early accounts that had the most room to grow have grown. GitLab's Dollar-Based Net Retention Rate fell from 123% to 118% between fiscal 2025 and 2026 while it continued to describe expansion as a core strategy. Decompose the change first — is it fewer expanding accounts, smaller expansions, more contraction, or a mix shift toward mature cohorts? Each has a different remedy.

**Q:** Should expansion be a separate team with a separate quota?

**A:** Separate *measurement*, yes; separate *team*, it depends on scale. Expansion pipeline should be governed distinctly from new-logo pipeline, because mixing them lets a strong expansion quarter conceal a weak acquisition quarter. Whether that requires dedicated headcount is a capacity question, not a principle. See [Sales Funnel and Pipeline Metrics](/wiki/go-to-market/sales-funnel-metrics).

**Q:** How small is too small for a land?

**A:** Too small is any deployment that cannot produce a measurable outcome the economic buyer recognises. That is a test about *evidence*, not price. A $12,000 contract that closes a real workflow and generates a citable result is a better land than a $60,000 pilot that ends with nobody able to say what changed.

**Q:** How do we tell earned expansion from lock-in?

**A:** Ask what would happen if a credible alternative appeared at a 20% discount. Earned expansion shows realised outcomes the customer can quantify, active use across the added unit, and a champion who would defend the choice. Lock-in shows migration cost, contractual friction, and data that is hard to extract. Track outcome achievement per expanded unit, not just billed revenue. See [Switching Costs](/wiki/economics-for-founders/switching-costs).

## Related concepts

- [Customer Success](/wiki/go-to-market/customer-success) — verify the outcome that makes expansion legitimate.
- [Product-Led Growth](/wiki/go-to-market/product-led-growth) — create bottom-up entry and the product signals that identify expansion candidates.
- [Sales-Led vs. Product-Led Growth](/wiki/go-to-market/sales-led-vs-product-led) — decide which route lands the account and which orchestrates the expansion.
- [Sales Funnel and Pipeline Metrics](/wiki/go-to-market/sales-funnel-metrics) — govern expansion pipeline separately from new-logo pipeline.
- [Product-Market Fit](/wiki/go-to-market/product-market-fit) — check that expansion reflects durable pull, not sales pressure.
- [Positioning](/wiki/go-to-market/positioning) — keep the wedge's differentiated value intact as the account grows.
- [Cloud Marketplaces](/wiki/go-to-market/cloud-marketplaces) — a procurement route that can compress the paperwork on an expansion order.
- [Cohort Analysis](/wiki/unit-economics/cohort-analysis) — measure retention and expansion by starting group and maturity.
- [Churn Rate](/wiki/unit-economics/churn-rate) — the gross-retention half of the picture.
- [Gross Margin](/wiki/unit-economics/gross-margin) — where recurring expansion delivery cost belongs.
- [Contribution Margin](/wiki/unit-economics/contribution-margin) — compute expansion payback on contribution, not revenue.
- [Usage-Based Pricing](/wiki/pricing/models-and-metering/usage-based-pricing) — connect consumption growth to price and to outcomes.
- [Seat-Based Pricing](/wiki/pricing/models-and-metering/seat-based-pricing) — the bounded alternative expansion unit.
- [Good, Better, Best](/wiki/pricing/packaging-and-bundling/good-better-best) — design tiers that expand on capability rather than artificial gates.
- [Switching Costs](/wiki/economics-for-founders/switching-costs) — distinguish earned expansion from lock-in.

## Sources

1. Snowflake Inc., [Annual Report on Form 10-K for the fiscal year ended January 31, 2026](https://www.sec.gov/Archives/edgar/data/1640147/000164014726000008/snow-20260131.htm), filed March 2026. Source of the 125% net revenue retention rate as of January 31, 2026, the 13,328 total customers, the 733 customers above $1 million in trailing-12-month product revenue, and the description of customers expanding usage as workloads move to the platform.
2. GitLab Inc., [Annual Report on Form 10-K for the fiscal year ended January 31, 2026](https://www.sec.gov/Archives/edgar/data/1653482/000162828026018731/gtlb-20260131.htm). Source of the Dollar-Based Net Retention Rate of 118% for fiscal 2026 and 123% for fiscal 2025, and of the expansion mechanisms described — adding users, adopting additional capabilities, and upgrading subscription tiers.
3. DocuSign, Inc., [Annual Report on Form 10-K for the fiscal year ended January 31, 2026](https://www.sec.gov/Archives/edgar/data/1261333/000126133326000021/docu-20260131.htm), filed March 2026. Source of the land-and-expand description in which digital channels capture initial adoption and sales teams orchestrate expansion, and of the 15%-of-revenue digital-sales figure.
