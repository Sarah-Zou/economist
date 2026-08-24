---
title: "Vertical SaaS: Building the Operating System for One Industry"
metaTitle: "Vertical SaaS Business Models for Founders"
metaDescription: "Evaluate vertical SaaS markets, workflow depth, embedded payments, per-location economics, and the limits of industry specialization."
oneLiner: "Vertical SaaS sells industry-specific workflow software and then monetizes adjacent transactions, but each adjacent stream carries its own margin and risk profile."
prereqs: ["SaaS", "Subscription Model", "Pricing Metric (Value Metric)"]
tags: ["vertical SaaS", "business model", "embedded payments", "industry software", "gross margin", "unit economics"]
readingTime: 11
lastUpdated: "2026-08-13"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/business-models/vertical-saas"
status: "published"
publishedAt: "2026-08-13"
---

<!--
Internal links verified against content/wiki/concepts on 2026-08-13. All targets exist,
including the three sibling pages published in the same batch (open-source-business-models,
ai-native-business-models, advertising-model).
Routing: pricing clusters under /wiki/pricing/<cluster>/<slug>; other clusters under /wiki/<cluster>/<slug>.
-->

## Snapshot (TL;DR)

**What it is:** Vertical SaaS is software built for the recurring workflows, data, regulation, and commercial relationships of a single industry — restaurants, life sciences, construction, banking — usually starting from one painful workflow and expanding into a system of record plus adjacent services such as payments, payroll, hardware, or lending.

**What it is not:** It is not horizontal software sold to a niche customer list. Industry vocabulary in the marketing copy is not domain depth. Depth lives in the workflows, the data model, the integrations, and the compliance surface.

**Why it matters:** A narrow market can still support a large business because revenue per customer expands through modules and transactions. But adjacent revenue arrives with adjacent cost structures. The [SaaS gross-margin](/wiki/business-models/saas) assumption does not survive contact with a payments or hardware line.

**Key takeaways:**
- **Model revenue by stream, not in aggregate.** Toast's fiscal 2025 subscription revenue carried a **71.8%** gross margin and its financial-technology revenue **22.8%**; blended, the company earned **25.9%**.
- **Hardware is often sold below cost on purpose.** Toast recognised **$180m** of hardware and professional-services revenue against **$400m** of cost in 2025.
- **Workflow coverage beats seat count.** Track the share of the customer's relevant work that happens inside the product.
- **Reusable configuration is the goal; per-customer code is the trap.** If every deployment needs new code, you are a services firm with a software wrapper.
- **Embedded finance converts software risk into balance-sheet and regulatory risk.** Model losses, reserves, licensing, and processor dependency explicitly.

## What is vertical SaaS?

Horizontal SaaS serves a business *function* across industries — CRM, communication, accounting. Vertical SaaS serves an industry's *operating model*: restaurant point of sale, life-sciences quality management, construction project administration, bank loan origination.

A vertical platform typically compounds across four layers:

| Layer | What it is | What it earns | What it costs |
| --- | --- | --- | --- |
| Workflow | A frequent, high-stakes job the industry must do | Subscription, seats, locations | Software delivery, support |
| System of record | Proprietary structured operational data | Retention and price power, not a separate line | Data governance, migration, integrations |
| Adjacent modules | More work done on the same data and identity layer | Incremental subscription or usage | Mostly software; some services |
| Transactions and networks | Payments, payroll, lending, procurement, marketplace | Take rate, spread, interest, fees | Interchange, fraud, credit loss, licensing |

Two public companies bracket the range. **Toast** runs a transaction-heavy model: fiscal 2025 revenue of **$6,153m**, of which **$5,037m** was financial-technology solutions and only **$936m** subscription, across roughly **164,000 locations** and **$195.1bn** of gross payment volume. **Veeva** runs a subscription-heavy model: fiscal 2026 revenue of **$3,195.3m**, of which **$2,684.2m (84.0%)** was subscription. ([Toast Q4/FY2025 results, 12 Feb 2026](https://www.businesswire.com/news/home/20260212058106/en/Toast-Announces-Fourth-Quarter-and-Full-Year-2025-Financial-Results); [Veeva Q4/FY2026 results, 3 Mar 2026](https://www.prnewswire.com/news-releases/veeva-announces-fourth-quarter-and-fiscal-year-2026-results-302704492.html)) Both are called vertical SaaS. They are not the same business.

## Why does vertical SaaS matter to founders?

**A narrow market can support a broad product.** The logo count is smaller than for horizontal software, but revenue per customer expands through modules and transactions. Size the *economic surface area* per customer, not just the [TAM](/wiki/go-to-market/tam-sam-som) of software seats.

**Domain depth lowers commercial friction.** Industry-specific integrations, controls, and reporting shrink the gap between demo and production, and references from near-identical customers carry unusual weight in a small industry.

**Adjacent products change the margin profile, not just the revenue line.** Payments, hardware, lending, and services can raise revenue per customer and deepen [switching costs](/wiki/economics-for-founders/switching-costs) while lowering blended [gross margin](/wiki/unit-economics/gross-margin). "More revenue per customer" is not automatically "better SaaS economics."

**The wedge determines the expansion rights.** A frequent workflow creates habit and data. A regulatory workflow creates trust and lock-in. A transaction creates monetization density. Choose the wedge for what it lets you sell next, not only for how much it hurts today.

## How do you model vertical SaaS economics?

### 1. Score the wedge

Rate a candidate starting workflow on frequency and urgency, economic cost of error, current fragmentation and manual labour, access to both buyer and end user, required integrations, time to first value, budget ownership, and adjacent expansion paths. A severe but annual workflow makes a poor system of engagement. A frequent but trivial task will not fund acquisition cost.

### 2. Measure workflow depth, not seats

Track the share of the customer's relevant work completed in the product: transactions processed, locations live, modules adopted, records governed, integrations active. Seats measure licence purchase; depth measures dependence.

### 3. Model revenue and contribution by stream

`revenue per account = subscription + usage + transaction revenue + hardware + financial products + services`

`account contribution = revenue − software delivery − payment and financial cost − hardware cost − service delivery − attributable support`

Compute contribution **per stream**, then blend. Applying one software gross-margin assumption to the whole bundle is the single most common modelling error in this category.

### 4. Test repeatability

`implementation ratio = implementation cost ÷ first-year recurring revenue`

`configuration share = reusable configuration effort ÷ total implementation effort`

Configuration share should rise as the product matures. **Caveat:** both ratios are only meaningful with a written policy on what counts as implementation cost — the same onboarding hours can sit in cost of revenue or in CAC, and that choice can move [payback](/wiki/unit-economics/cac-payback-period) by months without changing anything real.

### 5. Map the control points

Identify systems of record, mandatory integrations, regulators, payment rails, channel partners, incumbent contracts, and data rights. That map is simultaneously your defensibility and your dependency list — the same integration that makes you sticky can be closed by its owner.

## Worked example: one restaurant location, one month

Assume a location processing **$80,000** of card volume. All rates below are assumptions, chosen to sit near Toast's disclosed 2025 stream margins; replace them with your own realised data.

| Stream | Revenue | Cost of revenue | Gross profit | Margin |
| --- | ---: | ---: | ---: | ---: |
| Subscription (POS + payroll module) | $440 | $125 | $315 | 71.6% |
| Payments (2.85% of GPV gross) | $2,280 | $1,795 | $485 | 21.3% |
| Hardware, amortised | $30 | $75 | −$45 | −150% |
| **Total** | **$2,750** | **$1,995** | **$755** | **27.5%** |

Payments cost is $1,760 of interchange, network, and processor fees (2.20% of GPV) plus $35 of fraud, chargeback, and compliance cost.

`blended gross margin = $755 ÷ $2,750 = 27.5%`

Two things fall out immediately.

**Payments dominate revenue but not profit.** Payments are **82.9%** of revenue and **64.2%** of gross profit. Subscription is **16.0%** of revenue and **41.7%** of gross profit. A revenue-mix chart tells you almost nothing about where the earnings are.

**Software modules move gross profit far more than payment volume does.** Add an inventory module at $120/month costing $30 to deliver:

`revenue = $2,870`  ·  `cost = $2,025`  ·  `gross profit = $845`  ·  `margin = 29.4%`

Revenue rose **4.4%**; gross profit rose **11.9%**. At $2,400 of acquisition and installation cost, simple payback falls from `$2,400 ÷ $755 = 3.2 months` to `$2,400 ÷ $845 = 2.8 months`. **Caveat:** this payback formula assumes no churn during the window and no further sales cost — see [CAC payback](/wiki/unit-economics/cac-payback-period) before quoting it.

**Stress test the spread.** Hold volume constant and cut the gross payment spread by 10%, from 2.85% to 2.565%. Revenue falls $228 — and because the cost side is unchanged, so does gross profit. That is **30.2%** of the location's entire gross profit erased by a repricing you may not control. Interchange changes, processor renegotiation, mix shift toward debit or card-present, or a regulatory cap all produce this move. A vertical SaaS company with a payments-heavy mix is partly a spread business, and should be stress-tested like one.

## Key Facts

- **Stream margins diverge by a factor of three.** Toast's fiscal 2025 subscription revenue of **$936m** carried **71.8%** gross margin; financial-technology revenue of **$5,037m** carried **22.8%**; hardware and professional services produced **$180m** of revenue against **$400m** of cost. Blended GAAP gross margin was **25.9%** on **$6,153m** of revenue. ([Toast Q4/FY2025 results, 12 Feb 2026](https://www.businesswire.com/news/home/20260212058106/en/Toast-Announces-Fourth-Quarter-and-Full-Year-2025-Financial-Results))
- **A subscription-led vertical looks completely different.** Procore reported **$1.3bn** of 2025 revenue (+15%) at **80% GAAP gross margin**, with **2,710** customers above $100,000 of ARR representing **66% of total ARR**. ([Procore Q4/FY2025 results, 24 Feb 2026](https://investors.procore.com/news/news-details/2026/Procore-Announces-Fourth-Quarter-and-Full-Year-2025-Financial-Results/default.aspx))
- **Life-sciences vertical SaaS is nearly all subscription.** Veeva's fiscal 2026 (year ended 31 January 2026) subscription revenue of **$2,684.2m** was **84.0%** of **$3,195.3m** total revenue. ([Veeva Q4/FY2026 results](https://www.prnewswire.com/news-releases/veeva-announces-fourth-quarter-and-fiscal-year-2026-results-302704492.html))
- **Payments-linked "ARR" is a defined operating metric, not revenue.** Toast reported **$2,047m** of ARR at 31 December 2025 (+26%), built from twelve times monthly subscription billings plus four times trailing-three-month payments fees — and states explicitly that ARR "does not reflect Toast's revenue or gross profit determined in accordance with GAAP." ([Toast Q4/FY2025 results](https://www.businesswire.com/news/home/20260212058106/en/Toast-Announces-Fourth-Quarter-and-Full-Year-2025-Financial-Results))

## What are the common mistakes?

- **Calling a niche customer list a vertical product.** Depth must exist in the workflow and the data model, not the pitch deck.
- **Applying a software gross margin to the whole bundle.** Payments, hardware, lending, and services each have their own cost of revenue. Model them separately, then blend.
- **Adding payments because peers did.** Volume, take rate, loss exposure, and licensing differ enormously by vertical. A high-ticket, low-frequency industry may never generate enough volume to matter.
- **Confusing customization with product depth.** Reusable configuration compounds; bespoke code accumulates as maintenance liability and hidden cost of revenue.
- **Sizing the market by industry revenue.** A large industry is not a large software market. Size the budget line you can actually address, plus the transaction pool you have permission to touch.

## When does vertical SaaS break?

**The market is too small or too poor.** Fragmented, low-margin industries may not support a price that covers implementation and support, no matter how acute the pain.

**Workflows vary too much to standardize.** If configuration share never rises, the company is a services business and should be priced and staffed as a [managed service](/wiki/business-models/managed-services).

**The system of record belongs to an incumbent.** A platform that can restrict integration, bundle your feature, or copy the workflow controls your roadmap. Distribution through associations or channel partners can help, but concentrates dependency somewhere else.

**Adjacent monetization is not permitted.** Regulation, procurement rules, or buyer preference can block payments or lending in some verticals entirely. Without the adjacent layer, the model reverts to plain [SaaS](/wiki/business-models/saas) economics in a small market.

**Embedded finance outruns the balance sheet.** Losses, reserves, licensing, processor dependency, and consumer-protection obligations are balance-sheet and regulatory problems, not integrations. A partner-led launch usually tests demand more cheaply than internalising the function.

## Frequently asked questions

**Q:** Is vertical SaaS just SaaS with narrower marketing?

**A:** No. The delivery model is the same, but the economics differ once adjacent transaction revenue is added. A pure vertical subscription business behaves like [SaaS](/wiki/business-models/saas); a payments-heavy one behaves partly like a payments company, with a spread, a fraud loss pool, and regulatory exposure.

**Q:** What gross margin should I expect?

**A:** There is no single answer, and cross-company comparison is usually invalid. Toast reported **25.9%** blended GAAP gross margin for 2025 and Procore **80%** — both are vertical SaaS. Publish your margin by stream and compare each stream against its own peer set.

**Q:** Should I launch payments early or late?

**A:** Late enough that the workflow is genuinely adopted, early enough that a competitor does not become merchant of record first. Before launching, decide who bears fraud, chargebacks, and negative balances — the same allocation questions the [marketplace model](/wiki/business-models/marketplace-model) faces.

**Q:** How do I know whether I have product depth or just customization?

**A:** Track configuration share over time. If the reusable portion of each implementation is not rising as you add customers, you are selling bespoke work with a licence attached.

**Q:** Does embedded lending count as vertical SaaS revenue?

**A:** It is revenue, but not software revenue. Credit products carry loss provisioning, funding cost, and licensing obligations. Report them as a separate stream with their own contribution and risk disclosure, and never blend them into a "SaaS gross margin."

<!-- Educational disclaimer -->
> **Note:** This page is educational and does not constitute legal, tax, accounting, or financial advice. Payments licensing, lending regulation, merchant-of-record status, and revenue-recognition treatment are fact-specific and vary by jurisdiction. Consult qualified counsel and accountants before adding a financial-services layer.

## Related concepts

- [SaaS](/wiki/business-models/saas) — the recurring software economics this model extends.
- [Marketplace Model](/wiki/business-models/marketplace-model) — connecting industry participants once you own the workflow.
- [Hardware-as-a-Service](/wiki/business-models/hardware-as-a-service) — modelling deployed devices, subsidy, and replacement.
- [Managed Services](/wiki/business-models/managed-services) — the model you are actually running if configuration share never rises.
- [AI-Native Business Models](/wiki/business-models/ai-native-business-models) — what changes when the workflow itself is machine-performed.
- [Vertical Integration](/wiki/strategy/vertical-integration) — deciding which adjacent activities to own.
- [Transaction-Based Pricing](/wiki/pricing/models-and-metering/transaction-based-pricing) — pricing the payments and take-rate layer.
- [Switching Costs](/wiki/economics-for-founders/switching-costs) — separating embedded workflow from customer satisfaction.

## Sources

1. Toast, Inc., [Toast Announces Fourth Quarter and Full Year 2025 Financial Results](https://www.businesswire.com/news/home/20260212058106/en/Toast-Announces-Fourth-Quarter-and-Full-Year-2025-Financial-Results), 12 February 2026. Source for FY2025 revenue and cost of revenue by stream, ~164,000 locations, $195.1bn GPV, $2,047m ARR, and Toast's own ARR definition and caveat.
2. Toast, Inc., [fiscal 2025 Form 10-K (year ended 31 December 2025)](https://www.sec.gov/Archives/edgar/data/1650164/000165016426000057/tost-20251231.htm), filed February 2026. Source for the end-to-end restaurant-platform description spanning software, payments, hardware, and financial technology.
3. Veeva Systems Inc., [Veeva Announces Fourth Quarter and Fiscal Year 2026 Results](https://www.prnewswire.com/news-releases/veeva-announces-fourth-quarter-and-fiscal-year-2026-results-302704492.html), March 2026. Source for FY2026 total revenue of $3,195.3m and subscription revenue of $2,684.2m (84.0%).
4. Veeva Systems Inc., [fiscal 2026 Form 10-K (year ended 31 January 2026)](https://www.sec.gov/Archives/edgar/data/1393052/000139305226000014/veev-20260131.htm), filed 2026. Source for the industry-cloud description and segment revenue split.
5. Procore Technologies, Inc., [Procore Announces Fourth Quarter and Full Year 2025 Financial Results](https://investors.procore.com/news/news-details/2026/Procore-Announces-Fourth-Quarter-and-Full-Year-2025-Financial-Results/default.aspx), 24 February 2026. Source for 2025 revenue of $1.3bn (+15%), 80% GAAP gross margin, and 2,710 customers above $100,000 ARR representing 66% of ARR.
