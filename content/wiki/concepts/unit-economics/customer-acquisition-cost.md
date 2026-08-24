---
title: "Customer Acquisition Cost: A Cohort-Based Guide for Founders"
metaTitle: "Customer Acquisition Cost Explained for Founders"
metaDescription: "Calculate CAC by cohort and channel, choose a defensible cost boundary, handle sales-cycle lag, and stop reporting paid-media CAC as company CAC."
oneLiner: "Customer acquisition cost is the attributable cost of adding one new customer, and it means nothing until you state the cost boundary, the customer unit, and the cohort."
prereqs: ["Gross Margin", "Distribution Channels", "Sales Funnel Metrics"]
tags: ["CAC", "customer acquisition cost", "go-to-market", "unit economics", "cohort", "payback"]
readingTime: 10
lastUpdated: "2026-08-13"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/unit-economics/customer-acquisition-cost"
status: "published"
publishedAt: "2026-08-13"
---

<!--
Forward links to pages that do not exist yet (verified against content/wiki/concepts on 2026-08-13):
/wiki/unit-economics/arr-mrr, /wiki/go-to-market/customer-success
Created in the same batch as this page and therefore live: /wiki/unit-economics/customer-lifetime-value,
/wiki/unit-economics/ltv-cac-ratio, /wiki/unit-economics/cac-payback-period
Routing rule: pricing pages → /wiki/pricing/<cluster>/<slug>; fundraising → /fundraising/<slug>;
other clusters → /wiki/<cluster>/<slug>.
-->

## Snapshot (TL;DR)

**What it is:** The attributable sales and marketing investment required to add one new customer, over a defined cohort: `CAC = attributable acquisition cost / new customers acquired`.

**What it is not:** It is not a GAAP measure, not an audited number, and not one number. It is also not the cost of *keeping* a customer — money spent on the installed base does not belong in a numerator divided by new logos.

**Why it matters:** CAC is the denominator of every growth-efficiency judgement a founder or an investor will make — [payback](/wiki/unit-economics/cac-payback-period), [LTV:CAC](/wiki/unit-economics/ltv-cac-ratio), channel allocation, and whether a sales motion can be supported by the price you charge.

**Key takeaways:**

- **The arithmetic is trivial; the cost boundary is the whole exercise.** The same quarter can honestly produce a $4,000 CAC and a $12,000 CAC. Label which one you are quoting.
- **Separate land from expand.** Similarweb attributes only about 45–50% of sales and marketing spend to new-customer acquisition and 50–55% to retention and expansion. Dividing all of it by new logos triples the number for no reason.
- **Match spend to the cohort it produced.** With a 90-day sales cycle, March spend did not buy March wins.
- **Segment before averaging.** A blended CAC hides the channel that is actually paying for the company.

## What is customer acquisition cost?

```text
CAC = attributable acquisition cost / new customers acquired in the matched cohort
```

Both terms are policy choices. Similarweb, which reports CAC as an operating metric, defines it as "the portion of sales and marketing expenses allocated to acquire new customers," and defines a separate customer retention cost (CRC) as "the portion of sales and marketing expenses allocated to retain existing customers and to increase existing customers' subscriptions." That split is the single most important structural decision in the metric, and it is a decision — not a rule.

Three views are worth maintaining. They answer different questions and are not interchangeable:

| View | Numerator | Answers | Typical misuse |
| --- | --- | --- | --- |
| **Paid-media CAC** | Media and directly variable campaign cost | Is this campaign buying customers efficiently? | Quoted as "our CAC" in a deck |
| **Variable CAC** | Media + variable sales compensation + partner and referral fees | What does one *more* customer cost at the margin? | Used for a long-run plan that requires more headcount |
| **Fully loaded CAC** | All acquisition-oriented sales and marketing cost, including payroll, tools, events, management, and allocated overhead | Can the business fund its own growth? | Compared against a peer's paid-media number |

Do not mix the numerator from one view with the label from another. The gap between them is routinely 3x.

### The metric contract

Before computing anything, write down and freeze six things:

| Decision | Question to answer | Common failure |
| --- | --- | --- |
| **Customer unit** | Account, household, location, merchant, or workspace? | Dividing enterprise spend by seats |
| **Acquisition event** | First paid contract, first collected invoice, or activated account? | Counting signed free pilots |
| **Cost boundary** | Media only, variable, or fully loaded? | Excluding sales payroll silently |
| **Attribution and lag** | Which cohort does this month's spend belong to? | Current spend over current wins |
| **Excluded populations** | Free, self-serve, partner-sourced, acquired customers | Acquired logos diluting the denominator |
| **Basis** | Expense, cash, or normalized cost? | Mixing accrued expense with cash outflow |

Then reconcile back to the ledger, every period:

```text
total sales & marketing expense
  = acquisition cost + retention/expansion cost + brand and market development + excluded items
```

The bridge is what stops a flattering operating metric from quietly excluding a growing share of spend. It is also the first thing a competent diligence process asks for.

## Why does CAC matter to founders?

**It decides whether growth creates or consumes value.** Revenue can accelerate while cash efficiency deteriorates. The test is not growth; it is growth measured against the [gross profit](/wiki/unit-economics/gross-margin) that recovers the spend.

**It exposes channel quality, not just channel cost.** Two channels with identical lead cost can produce customers with different fit, sales effort, activation, retention, and expansion. Channel decisions belong to cohort economics, never to cost-per-lead.

**It tests whether your price can support your sales motion.** A field-sales motion is very hard to fund at a $6,000 contract value. When CAC looks impossible, the problem is usually the segment or the [packaging](/wiki/pricing/packaging-and-bundling/packaging), not the reps.

**It makes fundraising claims auditable.** Investors will probe whether CAC excludes founder selling time, harvests organic demand created by years of past spend, or benefits from a channel that is about to saturate. A reconciliation from the general ledger to the metric is worth more than a confident single number.

## How do you calculate CAC?

### 1. Freeze the cohort and match the lag

If the median sales cycle is 90 days, dividing March spend by March wins measures timing noise. Use lead-created or opportunity-created cohorts, or a weighted spend-to-cohort schedule that you update as opportunities resolve.

### 2. Classify every dollar of sales and marketing spend

| Spend | Acquisition | Retention/expansion | Neither |
| --- | --- | --- | --- |
| Performance media, events, content production | Yes | — | — |
| New-business sales compensation and commissions | Yes | — | — |
| Partner and referral fees on new logos | Yes | — | — |
| Account management, renewals, upsell compensation | — | Yes | — |
| [Customer success](/wiki/go-to-market/customer-success) required to keep a customer running | — | Yes (or [cost of revenue](/wiki/unit-economics/gross-margin)) | — |
| Brand and category creation with no traceable cohort | — | — | Yes, disclose separately |

### 3. Pick the denominator and hold it

Signed accounts and *activated* accounts give different answers. Both are defensible; switching between them without restating is not.

### 4. Segment, then look at concentration

Compute CAC by channel, segment, product, contract size, and geography — and always show volume alongside it, so a five-account channel does not set the company narrative.

### 5. Distinguish attributed CAC from incremental CAC

A campaign gets attribution for customers who would have arrived anyway. Where the spend is material, use holdouts or geo tests. Where you cannot, say "attributed" and mean it.

## Key Facts

- **Roughly half of sales and marketing spend is not acquisition at all.** Similarweb states as an operating tenet that "approximately 45% to 50%" of its sales and marketing costs are attributable to new customer acquisition (land) and "the remaining 50% to 55%" to retention, upselling and cross-selling (expand). ([Similarweb Q2 2025 shareholder letter](https://www.sec.gov/Archives/edgar/data/1842731/000184273125000028/q22025smwbshareholderlet.htm))
- **Real B2B acquisition payback is measured in years, not the quarters founders assume.** Similarweb reported an average CAC payback of **21 to 22 months** as of Q2 2025, attributing it primarily to long sales cycles. ([Similarweb Q2 2025 shareholder letter](https://www.sec.gov/Archives/edgar/data/1842731/000184273125000028/q22025smwbshareholderlet.htm))
- **Reducing CAC is the weakest of the three levers on customer value.** Across five firms, Gupta, Lehmann and Stuart estimated acquisition-cost elasticity of customer value at **0.02 to 0.32**, against a margin elasticity of about **1** and a retention elasticity of **3 to 7**. Cutting CAC by 1% is roughly a hundredth as valuable as improving retention by 1%. ([Gupta, Lehmann & Stuart, *Valuing Customers*, JMR 2004](https://business.columbia.edu/sites/default/files-efs/pubfiles/534/Valuing_Customers--JMR_2003.pdf))
- **The same product can have a 3x CAC spread across channels.** HubSpot found an LTV:CAC of **1.5 selling direct into the very-small-business market and 5.0 selling the same segment through value-added resellers**, and moved from 12 direct reps and 4 channel reps to 2 direct and 25 channel within twelve months. ([Skok, *SaaS Metrics 2.0*, For Entrepreneurs](https://www.forentrepreneurs.com/saas-metrics-2/))
- **CAC is a supplemental metric, and the SEC treats supplemental metrics as requiring a stated definition.** Staff guidance on non-GAAP and supplemental measures makes clear that a company must define the measure, apply it consistently, and disclose changes. ([SEC, Non-GAAP Financial Measures C&DIs](https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/non-gaap-financial-measures))

## Worked example: three honest CAC numbers from one ledger

A B2B company runs a quarterly acquisition cohort. Attributable spend, after stripping out retention and expansion cost:

| Cost line | Amount | Paid-media | Variable | Fully loaded |
| --- | ---: | :---: | :---: | :---: |
| Performance media and events | $120,000 | ✓ | ✓ | ✓ |
| New-business sales commissions | $84,000 | | ✓ | ✓ |
| Partner referral fees | $36,000 | | ✓ | ✓ |
| Acquisition payroll and tools | $84,000 | | | ✓ |
| Allocated acquisition management and overhead | $36,000 | | | ✓ |
| **Total** | **$360,000** | **$120,000** | **$240,000** | **$360,000** |

The cohort produces **30 new paying accounts** after the normal sales-cycle lag.

```text
paid-media CAC   = $120,000 / 30 = $4,000
variable CAC     = $240,000 / 30 = $8,000
fully loaded CAC = $360,000 / 30 = $12,000
```

Three defensible numbers, a 3x spread, no arithmetic error anywhere. Presenting $4,000 as "our CAC" when sales labour and partner fees are required to close the account is not a rounding difference; it is a different claim.

**Now segment the same $360,000.**

| Channel | Accounts | Attributable cost | Fully loaded CAC | ARPA (MRR) | Gross profit @75% | Gross-profit payback |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Inbound content | 18 | $144,000 | $8,000 | $600 | $450 | 17.8 months |
| Outbound | 12 | $216,000 | $18,000 | $1,600 | $1,200 | 15.0 months |
| **Blended** | **30** | **$360,000** | **$12,000** | **$1,000** | **$750** | **16.0 months** |

The expensive channel is the better one. Outbound costs 2.25x more per account and still recovers its cost faster, because the accounts it lands are 2.7x larger. A founder who capped CAC at $10,000 would have killed the healthier motion — which is the practical reason CAC must never be evaluated on its own.

**And the denominator moves it again.** If 5 of the 30 accounts never activate, and the company defines acquisition as an activated paying account:

```text
fully loaded CAC per activated account = $360,000 / 25 = $14,400
```

The five failures consumed acquisition spend and produced nothing. That is the honest number for planning; the $12,000 is the honest number for measuring the sales team. Pick one, state it, and do not switch without restating.

## What are the common mistakes?

- **Dividing all of sales and marketing by new logos.** Retention and expansion spend belongs in a separate bucket. Similarweb puts half its S&M there.
- **Reporting paid-media CAC as company CAC.** Include the labour and channel fees required to close, or label the narrow metric narrowly.
- **Current spend over current wins with a long sales cycle.** This mostly measures how spend moved between months.
- **Counting leads, trials, or signed pilots as customers.** The denominator must be the economic acquisition event.
- **Excluding founder selling time.** Early CAC that relies on unpaid founder hours is not a number you can scale from. Impute a market salary or flag the omission.

## When does CAC break?

**Small cohorts.** With 12 accounts in a channel, one unusual deal moves CAC by double digits. Report volume with every CAC, and resist acting on a single quarter.

**Product-led and self-serve motions.** Acquisition happens gradually through team adoption, and free users create value that never appears in a conversion event. Use activation and expansion cohorts rather than forcing a single acquisition date.

**Marketplaces and two-sided models.** Acquiring one side creates value on the other. Side-specific CAC and cross-side contribution have to be modelled together or the number is meaningless. See [two-sided markets](/wiki/economics-for-founders/two-sided-markets).

**Brand-fed organic demand.** Inbound that arrives "free" today was paid for by years of prior spend. Attributed CAC in a strong brand systematically flatters the current period.

**Acquisitions and resellers.** Logos acquired through M&A or bundled into a reseller contract did not cost you a sales motion. Exclude them from the denominator and disclose that you did.

## Frequently asked questions

**Q:** What is a "good" CAC?

**A:** There is no such number in the abstract. CAC is only interpretable against gross profit and time — a $18,000 CAC that pays back in 15 months beats an $8,000 CAC that pays back in 18. Judge it with [payback](/wiki/unit-economics/cac-payback-period) and [LTV:CAC](/wiki/unit-economics/ltv-cac-ratio), never on its own.

**Q:** Should customer success be in CAC?

**A:** No, and usually not in cost of revenue either without a split. Success work that keeps an existing customer running is retention cost or [cost of revenue](/wiki/unit-economics/gross-margin); success work that lands the initial deal is acquisition. Split the role, disclose the split, apply it consistently.

**Q:** Do I use blended CAC or paid CAC?

**A:** Both, labelled. Blended fully loaded CAC tells you whether the company's growth engine funds itself; paid-media CAC tells you whether a specific campaign is working. Reporting only the second is the most common way founders overstate efficiency.

**Q:** How do I handle a 9-month enterprise sales cycle?

**A:** Maintain a spend-to-cohort schedule keyed on opportunity-created date, and accept that the current quarter's CAC is provisional until the cohort resolves. Publish the cohort's maturity alongside its CAC so nobody reads a half-resolved number as final.

**Q:** Is CAC audited?

**A:** No. It sits outside the financial statements as an operating metric, and companies retain genuine discretion over the land/expand split, the acquisition event, and what gets allocated. Read any peer's definition before benchmarking against it.

## Related concepts

- [CAC Payback Period](/wiki/unit-economics/cac-payback-period) — how long gross profit takes to recover the acquisition investment.
- [Customer Lifetime Value](/wiki/unit-economics/customer-lifetime-value) — the survival-weighted gross profit CAC is spent against.
- [LTV:CAC Ratio](/wiki/unit-economics/ltv-cac-ratio) — compare matched value and acquisition cost.
- [Gross Margin](/wiki/unit-economics/gross-margin) — the margin that actually recovers CAC.
- [Churn Rate](/wiki/unit-economics/churn-rate) — how long the acquired customer stays to pay it back.
- [Cohort Analysis](/wiki/unit-economics/cohort-analysis) — keep spend and outcomes in reproducible groups.
- [Sales Funnel Metrics](/wiki/go-to-market/sales-funnel-metrics) — connect stage conversion and cycle lag to acquisition.
- [Distribution Channels](/wiki/go-to-market/distribution-channels) — the mechanism that creates and converts demand.

## Sources

1. Similarweb Ltd., [Q2 2025 Shareholder Letter (Form 6-K, Exhibit 99.2)](https://www.sec.gov/Archives/edgar/data/1842731/000184273125000028/q22025smwbshareholderlet.htm), August 12, 2025. The 45–50% land / 50–55% expand split of sales and marketing cost, the 21–22 month average CAC payback, and the definitions of CAC and customer retention cost.
2. Similarweb Ltd., [First Quarter 2026 Results (Form 6-K, Exhibit 99.1)](https://www.sec.gov/Archives/edgar/data/1842731/000184273126000031/a6-kxexhibit991xq131032026.htm), May 13, 2026. Current published definitions of CAC, CRC, and CAC payback period as supplemental operating metrics.
3. Gupta, S., Lehmann, D. R., & Stuart, J. A., [Valuing Customers](https://business.columbia.edu/sites/default/files-efs/pubfiles/534/Valuing_Customers--JMR_2003.pdf), *Journal of Marketing Research* 41(1), 7–18, 2004. Acquisition-cost elasticity of 0.02–0.32 versus margin elasticity of ~1 and retention elasticity of 3–7.
4. Skok, D., [SaaS Metrics 2.0 — A Guide to Measuring and Improving What Matters](https://www.forentrepreneurs.com/saas-metrics-2/), For Entrepreneurs. The HubSpot direct-versus-channel LTV:CAC comparison (1.5 versus 5.0) and the origin of the LTV:CAC and months-to-recover-CAC guidelines.
5. US Securities and Exchange Commission, [Non-GAAP Financial Measures — Compliance and Disclosure Interpretations](https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/non-gaap-financial-measures), Division of Corporation Finance. Staff position on defining, reconciling, and consistently applying supplemental measures.

**Source-use note:** The worked example is illustrative and constructed for this page; it is not drawn from any company's filings. Similarweb's figures are the company's own disclosures about its own business and are not a benchmark for any other company.

> **Note:** This page is educational and does not constitute accounting, financial, or investment advice. CAC is an unaudited operating metric outside GAAP and IFRS, and companies exercise real discretion over its cost boundary, denominator, and cohort. Consult a qualified accountant before relying on it in investor reporting or a financing document.
