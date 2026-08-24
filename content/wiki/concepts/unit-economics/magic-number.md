---
title: "SaaS Magic Number: A Practical Sales-Efficiency Metric"
metaTitle: "SaaS Magic Number Explained for Founders"
metaDescription: "Calculate the SaaS Magic Number, use the right lag on sales and marketing spend, and avoid errors from expansion, commission accounting and seasonality."
oneLiner: "The Magic Number annualises one quarter's sequential revenue growth and divides it by the previous quarter's sales-and-marketing expense."
prereqs: ["ARR and MRR", "Customer Acquisition Cost", "Revenue Recognition"]
tags: ["SaaS Magic Number", "sales efficiency", "SaaS metrics", "go-to-market", "sales and marketing"]
readingTime: 11
lastUpdated: "2026-08-13"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/unit-economics/magic-number"
status: "published"
publishedAt: "2026-08-13"
---

<!--
Forward links to pages that do not exist yet (verified against content/wiki/concepts on 2026-08-13):
/wiki/unit-economics/cac-payback-period
Links to pages published in this same batch: /wiki/unit-economics/arr-mrr,
/wiki/unit-economics/net-revenue-retention, /wiki/unit-economics/burn-multiple
Routing rule: pricing pages -> /wiki/pricing/<cluster>/<slug>; fundraising -> /fundraising/<slug>; other clusters -> /wiki/<cluster>/<slug>
-->

## Snapshot (TL;DR)

**What it is:** A one-line screen on go-to-market efficiency:

```text
Magic Number = (revenue in quarter X − revenue in quarter X−1) × 4
               ÷ sales-and-marketing expense in quarter X−1
```

**What it is not:** It is not a return on marketing spend, not a payback period, and not causal. The numerator is a revenue *change* annualised by assuming this quarter repeats four times; the denominator is an *accounting* expense that includes amortised commissions from contracts signed years earlier.

**Why it matters:** It is the cheapest available test of whether incremental revenue is keeping pace with the commercial cost base, and it is computable from any public SaaS income statement.

**Key takeaways:**
- The **original** formulation used *quarterly recurring revenue*, not GAAP total revenue. The GAAP-revenue substitution came later, to make public companies comparable.
- The lag is the point: this quarter's revenue change is set against **last** quarter's spend, because go-to-market investment precedes revenue.
- Decompose the numerator. Expansion, price increases and acquired products all inflate it while the denominator is mostly new-logo spend.
- Reported sales-and-marketing expense is not the cash cost of this quarter's selling. Under ASC 340-40 many issuers amortise commissions over a five-year period of benefit.
- The `× 4` is an assumption, not arithmetic. It says the increment repeats.

## Where does the Magic Number actually come from?

This is worth getting right, because the usual one-line attribution is incomplete in both directions. Two accounts exist, and both lead back to the same company: **Omniture**.

| Account | Who | When | What they contributed |
| --- | --- | --- | --- |
| The name | Scale Venture Partners' Rory O'Driscoll, per Scale's own history | c. 2005, while diligencing Omniture | Seeing more than **$2** of first-year revenue for every **$1** of go-to-market investment, he exclaimed "It's Magic!" |
| The published formula | Lars Leckie of Hummer Winblad, guest post on Will Price's blog | 4 March 2008 | Wrote down `MN = (QRev[X] − QRev[X−1]) × 4 ÷ ExpSM[X−1]`, crediting the metric to Omniture CEO **Josh James**, who presented it at the OpSource summit |

So the metric is best described as **Omniture's internal throttle for go-to-market spend**, named by one investor and first published in usable form by another. Scale Venture Partners' later contribution — substituting GAAP revenue for ARR so that public companies can be compared on a standardised top line, and publishing benchmark distributions — is real, but it is a codification rather than an invention. Attributing the formula solely to Scale, or solely to Leckie, both miss half of it.

Two details from the 2008 original are routinely lost in the retelling:

1. **It was recurring revenue, not total revenue.** Leckie's `QRev` is explicitly *quarterly recurring revenue*. The GAAP-revenue version is a comparability workaround, not the definition.
2. **The thresholds were operating instructions, not grades.** Below 0.75, "step back and look at your business." Above 0.75, "start pouring on the gas for growth because your business is primed to leverage spend into growth." Above 1.5, Leckie asked readers to call him. These were signals about whether to *increase* spending, not a scorecard.

## Why does it matter to founders?

Because it converts a growth number into a spend-adjusted one, and it does so early. Before there is enough history for cohort payback or a defensible LTV, the Magic Number is computable from four numbers you already have.

| What it can tell you | What it cannot tell you |
| --- | --- |
| Whether revenue growth is tracking the commercial cost base | Whether that revenue is profitable — the numerator is revenue, not gross profit |
| Whether the trend is deteriorating as you add capacity | Which channel is responsible, unless you segment |
| Whether there is headroom to spend more | Whether the channels can absorb more spend without CAC rising |
| A quick, reproducible comparison against public peers | Anything causal — spend and revenue are correlated here, not linked |

## Key Facts

- **The published formula, in its original form, used recurring revenue and a one-quarter lag.** Lars Leckie's March 2008 guest post defines `Magic Number = (QRev[X] − QRev[X−1]) × 4 ÷ ExpSM[X−1]` where QRev is quarterly *recurring* revenue, and sets the decision thresholds at **0.75** (below: step back; above: increase spend) and **1.5**. ([Lars Leckie, "Magic Number for SaaS Companies," Will Price blog, 4 March 2008](http://willprice.blogspot.com/2008/03/magic-number-for-saas-companies.html))
- **The metric is Omniture's, relayed by investors.** Leckie credits the metric to Omniture CEO Josh James, who described it at the OpSource summit as the measure Omniture used "to decide how much gas to pour on the fire." ([Leckie, 2008](http://willprice.blogspot.com/2008/03/magic-number-for-saas-companies.html))
- **The name predates the published formula by about three years.** Scale Venture Partners' own history records Rory O'Driscoll analysing Omniture around 2005, observing more than **$2** of first-year revenue per **$1** invested in go-to-market, and exclaiming "It's Magic!" Scale later substituted GAAP revenue for ARR to make public-company comparison possible. ([Dale Chang, "SaaS Metrics: A History of the Magic Number," Scale Venture Partners, 11 September 2020](https://www.scalevp.com/blog/saas-metrics-a-history-of-the-magic-number))
- **Scale's long-run private-company median is 0.7x, and it moves inversely to public multiples.** Across a decade of Scale's private SaaS dataset the median Magic Number "hovered around 0.7x" — meaning $0.70 of revenue after the first year per $1 of S&M — and Scale found a **negative** correlation between public EV/Revenue multiples and private-company sales efficiency: the higher the public multiple, the lower the median private Magic Number. ([Chang, Scale Venture Partners, 2020](https://www.scalevp.com/blog/saas-metrics-a-history-of-the-magic-number))
- **Reported S&M expense is not this quarter's cash selling cost.** Amplitude states that commissions paid on the initial acquisition of a contract are deferred and amortised on a straight-line basis over a period of benefit determined to be **five years**. The denominator therefore blends amortised commissions on contracts signed as far back as five years with current brand and headcount spend. ([Amplitude, Inc. FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1866692/000119312526057847/ampl-20251231.htm))

## How do you calculate it?

### 1. Choose and label the version

| Version | Numerator | Denominator | Use for |
| --- | --- | --- | --- |
| Original (2008) | Δ quarterly **recurring** revenue × 4 | Prior-quarter S&M | Internal tracking with an ARR bridge |
| Public-company proxy | Δ quarterly **GAAP** revenue × 4 | Prior-quarter reported S&M | Peer comparison |
| Net sales efficiency | Net new ARR | Prior-period acquisition S&M | Hiring and capacity decisions |

Never move between them without saying so. Recognised revenue is not [ARR](/wiki/unit-economics/arr-mrr), and reported S&M is not acquisition spend.

### 2. Test the lag rather than assuming it

One quarter is the convention because it fits a mid-market sales cycle. Enterprise motions with nine-month cycles may need a two- or three-quarter lag; product-led conversion may need less than one. Run the ratio at several lags across your own history and use the one that actually tracks.

### 3. Decide what is in the denominator

For the internal version, split reported S&M into new-logo acquisition, expansion and customer marketing, brand and category creation, partner incentives, and commission amortisation. Only the first is causally connected to new-logo output.

### 4. Bridge the numerator

Separate new logos, expansion, price, contraction, churn, currency, acquisitions and services. A numerator driven by installed-base expansion set against a denominator of new-logo spend is not a sales-efficiency measurement — it is two unrelated quantities in a fraction.

### 5. Use rolling and segmented views

Track the quarterly figure and a rolling four-quarter version. Segment by SMB, mid-market and enterprise, by product and by channel wherever the data allows. A blended 0.75 can be one channel at 1.4 and another at 0.2.

### 6. Corroborate before acting

Pair with CAC payback, gross margin, [NRR and GRR](/wiki/unit-economics/net-revenue-retention), quota attainment, win rate and [burn multiple](/wiki/unit-economics/burn-multiple). The Magic Number tells you to look; those tell you what you found.

## Worked example

A SaaS company reports Q1 subscription revenue of **$3.00M**, Q2 subscription revenue of **$3.45M**, and Q1 sales-and-marketing expense of **$2.40M**.

```text
sequential increase = $3.45M − $3.00M = $0.45M
annualised          = $0.45M × 4      = $1.80M
Magic Number        = $1.80M ÷ $2.40M = 0.75
```

By the 2008 thresholds that sits exactly on the line between "step back" and "pour on the gas" — which is a good illustration of why a single reading should not drive a hiring decision.

**Decompose the numerator before believing it.** Of the $450,000 sequential increase, **$250,000** came from existing-customer expansion and a price increase, **$150,000** from new customers, and **$50,000** from a recently acquired product. If the question is whether the new-logo engine is efficient:

```text
new-logo-only Magic Number = ($150,000 × 4) ÷ $2.40M = 0.25
```

The headline is 0.75. The part of it attributable to new customers is **0.25**. Those two numbers support opposite hiring decisions, and only the decomposition distinguishes them.

**The internal version, on the right denominator.** Suppose the ARR bridge shows **$900,000** of net new ARR from new logos, against **$1.50M** of Q1 acquisition-specific S&M:

```text
new-logo sales efficiency = $900,000 ÷ $1.50M = 0.60
```

This is more actionable than the headline and **not comparable to it** — different numerator basis, narrower denominator. Label both; never present them as versions of the same number.

**Sensitivity to the lag.** Suppose Q2 S&M was $2.60M and someone uses the current quarter by mistake:

```text
same-quarter denominator = $1.80M ÷ $2.60M = 0.69
```

A 0.06 swing from a single definitional slip, in a metric whose published decision threshold is 0.75. That is the whole argument for stating the lag every time.

**Checking the arithmetic against the original.** Leckie's 2008 illustration — recurring revenue of $1.0M, $1.2M, $1.5M across three quarters, with S&M of $800K and $900K in Q1 and Q2 — gives `(1.2 − 1.0) × 4 ÷ 0.8 = 1.00` for Q2 and `(1.5 − 1.2) × 4 ÷ 0.9 = 1.33` for Q3. Both reproduce exactly.

**The caveat that matters:** the `× 4` asserts that a single quarter's increment recurs for a year. For a subscription business closing evenly through the quarter that is roughly fair. For a business with a large December or a lumpy enterprise close it is a fiction, and the annualisation multiplies the noise by four along with the signal.

## What are the common mistakes?

- **Using the current quarter's S&M.** The lag is structural, not stylistic — spend precedes revenue. Worth 0.06 in the example above.
- **Treating all revenue growth as new-logo output.** Expansion, price, acquisitions, currency and services all lift the numerator without the new-logo team touching them.
- **Ignoring commission accounting.** With commissions amortised over a five-year period of benefit, reported S&M is a weighted blend of five years of selling, not this quarter's cash cost of sales.
- **Mixing the ARR and GAAP-revenue versions.** They differ by exactly the things ARR excludes: services, non-subscription revenue and recognition timing.
- **Applying 0.75 as a grade.** In the source it is a spending instruction for a company with a working motion, calibrated on 2008 public SaaS. Scale's own decade-long private median is 0.7x, so "below 0.75" describes roughly half the market.

## When does the Magic Number break?

**With seasonality or lumpy enterprise closes.** Sequential quarterly revenue is noisy where implementations are scheduled, consumption is seasonal, or a handful of large contracts dominate. Use matched seasonal comparisons or an ARR bridge instead.

**When prior-quarter S&M is unusually small.** A hiring freeze, a reorganisation of cost classification, or a quarter of deliberate underspend produces a spuriously high multiple in the following period — and a spuriously low one when spend normalises.

**After acquisitions.** Acquired revenue enters the numerator with no corresponding organic spend in the denominator. Recast prior periods or disclose the discontinuity.

**As a measure of returns.** The numerator is revenue, not gross profit or cash. A company with 45% gross margins, heavy onboarding cost or weak retention can post an attractive Magic Number and have poor lifetime economics. Cross-check with [gross margin](/wiki/unit-economics/gross-margin) and [contribution margin](/wiki/unit-economics/contribution-margin).

**When pipeline creation and closing sit in different periods.** A one-quarter lag punishes healthy pipeline building and then flatters the quarter in which it converts. Look at several lags and cohort payback before changing headcount.

## Frequently asked questions

**Q:** Who invented the Magic Number?

**A:** Nobody in a single step. Omniture used it internally as a spending throttle; Scale Venture Partners' Rory O'Driscoll supplied the name around 2005 while analysing Omniture; Lars Leckie published the formula in March 2008 in a guest post crediting Omniture CEO Josh James; Scale later substituted GAAP revenue for recurring revenue so public companies could be compared. Attributing the whole thing to any one of them is the common error.

**Q:** Should we use ARR or GAAP revenue?

**A:** ARR for internal decisions if you have an auditable bridge — it is what the original formulation used. GAAP revenue when you need to compare against public peers, because that is the only top line they all report on the same basis. Label whichever you publish.

**Q:** What is a good Magic Number?

**A:** The 2008 source treats 0.75 as the point above which you can safely increase spend, and Scale's decade-long median across private SaaS companies is about 0.7x. Both are calibration points from scaled, sales-led software businesses. Your sales cycle, gross margin, stage and channel mix determine what your own number means.

**Q:** Why is reported sales-and-marketing expense a poor denominator?

**A:** Because under ASC 340-40 incremental costs of obtaining a contract are capitalised and amortised over a period of benefit — five years at Amplitude, for instance. The line item therefore mixes amortised commissions from old contracts with current brand and headcount spend, and excludes cash commissions paid this quarter on new deals.

**Q:** Does a high Magic Number mean we should hire more reps?

**A:** It is permission to investigate, not permission to hire. Check whether the number is being carried by expansion rather than new logos, whether the channels have capacity at current CAC, whether ramped rep productivity is holding, and what the extra spend does to [runway](/wiki/unit-economics/burn-rate-runway).

## Related concepts

- [Customer Acquisition Cost](/wiki/unit-economics/customer-acquisition-cost) — define acquisition spend and the customers it bought.
- [ARR and MRR](/wiki/unit-economics/arr-mrr) — distinguish recurring run rate from recognised revenue.
- [NRR and GRR](/wiki/unit-economics/net-revenue-retention) — separate new-logo growth from expansion in the numerator.
- [Sales Funnel and Pipeline Metrics](/wiki/go-to-market/sales-funnel-metrics) — connect commercial spend to conversion and cycle time.
- [Gross Margin](/wiki/unit-economics/gross-margin) — test whether the revenue in the numerator is worth buying.
- [Burn Multiple](/wiki/unit-economics/burn-multiple) — widen the lens from S&M to total cash consumption.
- [Rule of 40](/wiki/unit-economics/rule-of-40) — place sales efficiency inside the growth-versus-margin trade-off.

## Sources

1. Lars Leckie (guest post on Will Price's blog), ["Magic Number for SaaS Companies"](http://willprice.blogspot.com/2008/03/magic-number-for-saas-companies.html), 4 March 2008. Earliest published formulation of the metric: the formula on quarterly *recurring* revenue with a one-quarter S&M lag, the 0.75 and 1.5 thresholds, the worked example reproduced above, and the attribution to Omniture CEO Josh James.
2. Dale Chang, ["SaaS Metrics: A History of the Magic Number"](https://www.scalevp.com/blog/saas-metrics-a-history-of-the-magic-number), Scale Venture Partners, 11 September 2020. Source for Scale's own origin account (Rory O'Driscoll, Omniture, more than $2 of first-year revenue per $1 of go-to-market spend), the GAAP-revenue substitution, the ~0.7x long-run private median, and the negative correlation with public revenue multiples.
3. Scale Venture Partners, ["A Primer on SaaS Sales Efficiency"](https://www.scalevp.com/blog/a-primer-on-saas-sales-efficiency). Companion piece setting out Scale's sales-efficiency framework and the 0.7x rule of thumb referenced in the history above.
4. Amplitude, Inc., [Form 10-K for the year ended 31 December 2025](https://www.sec.gov/Archives/edgar/data/1866692/000119312526057847/ampl-20251231.htm). Source for the deferral and straight-line amortisation of initial-contract commissions over a five-year period of benefit.
5. US Securities and Exchange Commission, Division of Corporation Finance, [Non-GAAP Financial Measures Compliance and Disclosure Interpretations](https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/non-gaap-financial-measures), last updated 13 December 2022. Source for the labelling and reconciliation discipline that applies when efficiency ratios are presented alongside GAAP results.

> **Note:** This page is educational and does not constitute accounting, tax, legal, or investment advice. The Magic Number is an unstandardised operating metric, and the presentation of operating and non-GAAP measures in investor materials is subject to rules that vary by jurisdiction and filing status. Consult a qualified accountant or securities counsel before relying on it in fundraising or reporting materials.
