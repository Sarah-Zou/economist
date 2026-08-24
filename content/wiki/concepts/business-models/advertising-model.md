---
title: "Advertising Business Model: Monetizing Attention Without Losing the Product"
metaTitle: "Advertising Business Model for Founders"
metaDescription: "Model advertising revenue from audience, fill rate, and net CPM — plus auction mechanics, measurement risk, privacy signal loss, and when ads start eating the product."
oneLiner: "An advertising model subsidizes a user product by selling advertisers access to eligible attention, outcomes, or audience segments."
prereqs: ["Two-Sided Markets", "Customer Acquisition Cost", "Contribution Margin"]
tags: ["advertising model", "ad-supported", "CPM", "CPC", "two-sided market", "ad load", "incrementality", "business models"]
readingTime: 11
lastUpdated: "2026-08-22"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/business-models/advertising-model"
status: "published"
publishedAt: "2026-08-22"
---

<!--
Internal links verified against content/wiki/concepts on 2026-08-22. All targets exist.
Routing convention: pricing clusters (foundations, models-and-metering, packaging-and-bundling,
value-and-customers) route under /wiki/pricing/<cluster>/<slug>; all other clusters under /wiki/<cluster>/<slug>.
-->

## Snapshot (TL;DR)

**What it is:** An advertising business model gives users content, software, search, community, or another experience at little or no cash price, and earns revenue from advertisers buying attention or measurable action.

**The core formula:** for an impression-priced product,

`ad revenue = eligible impressions × fill rate × net CPM ÷ 1,000`

**How advertisers get charged:**

| Unit | Advertiser pays for | Publisher bears the risk of |
| --- | --- | --- |
| **CPM** | 1,000 impressions | Nothing beyond delivery — safest for the publisher |
| **CPC** | Each click | Creative quality and click-through rate |
| **CPA** | Each conversion or action | The advertiser's entire funnel and landing page |
| **Sponsorship** | Fixed placement or association | Nothing; priced up front, but no volume upside |
| **Revenue share** | A percentage of attributed sales | Attribution accuracy and the advertiser's margin |

**Key takeaways:**

- The formula is the easy part. The hard parts are creating commercially relevant intent, keeping ad load below the point where it damages retention, attracting enough advertisers for real price discovery, and proving incrementality.
- **Gross billings are not publisher contribution.** Exchange fees, revenue shares, ad ops, make-goods, and bad debt all sit between the two.
- **Inventory is not free.** Every extra placement borrows against session quality and future audience.
- You are building **two products and two funnels** — one for users, one for advertisers.

## What is an advertising business model?

The model has at least three parties: **users**, **advertisers**, and the **publisher or platform** that matches them. In practice, intermediaries also take economics and control — exchanges, demand-side and supply-side platforms, agencies, measurement vendors, and app stores.

The publisher sits in a [two-sided market](/wiki/economics-for-founders/two-sided-markets): it subsidizes one side (users) to make the other side (advertisers) willing to pay. What differs across ad businesses is *what* the advertiser is actually buying:

- **Search advertising** sells high-intent moments — someone has already declared what they want.
- **Social and content advertising** sells audience, context, creative, and predicted response.
- **Classifieds and marketplace ads** sell visibility near a transaction.
- **Sponsorships** sell association and reach without pricing every impression.

Alphabet's 2025 filings show the two multiplicative drivers behind most of these: **volume and price**. The company reports paid clicks and cost-per-click for its owned properties, and impressions and cost-per-impression for network properties. Meta's 2025 advertising growth decomposed the same way — more impressions delivered *and* a higher average price per ad.

## Why does this matter to founders?

### It removes price friction, but users still pay

Free access accelerates audience growth, habit formation, and [network effects](/wiki/economics-for-founders/network-effects). But users pay in attention, data, and clutter — and advertisers will not fund an audience that has no commercial relevance. A large audience with no purchase intent is a cost center.

### It creates a second go-to-market motion

A consumer product may acquire users self-serve while advertiser revenue requires sales, campaign operations, billing, measurement, and brand safety. Your [customer acquisition cost](/wiki/unit-economics/customer-acquisition-cost) exists twice, on two different curves, with two different payback profiles.

### Scale changes the economics in both directions

More eligible attention attracts more demand and improves auction density. But infrastructure, content moderation, sales headcount, traffic acquisition, and revenue-sharing costs grow alongside it. Model [contribution margin](/wiki/unit-economics/contribution-margin), not gross revenue.

### Monetization changes user behavior

More ads increase short-term inventory but can reduce session quality, trust, and retention. The optimal ad load maximizes long-term contribution — not impressions per page.

## Key Facts

- **US digital advertising reached $294.6 billion in 2025**, up 13.9% year over year — the highest in the IAB/PwC report's 30-year history, and notable because 2025 had no Olympics, World Cup, or US election to inflate it. Video (CTV, social video, online video, short-form) grew 25.4%, and creator advertising alone reached $37 billion. ([IAB/PwC Internet Advertising Revenue Report, Full Year 2025](https://www.iab.com/insights/internet-advertising-revenue-report-full-year-2025/))
- **Advertising was $294.7 billion of Alphabet's $402.8 billion in 2025 revenue — roughly 73%.** In Q4 2025 alone, Google advertising was $82.3 billion of $113.8 billion in consolidated revenue, with YouTube ads at $11.4 billion. Note this is Alphabet's *global* advertising revenue, which coincidentally sits near the IAB's *US-market* total — the two are not comparable. ([Alphabet Q4 and FY2025 results](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000012/googexhibit991q42025.htm))
- **Meta's 2025 advertising revenue grew 22% to $196.2 billion, decomposing into +12% ad impressions delivered and +9% average price per ad** — a clean illustration that ad revenue growth is a volume × price identity, not a single lever. ([Meta FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1326801/000162828026003942/meta-20251231.htm))
- **The highest bid does not win.** Google states that Ad Rank is calculated from bid amount, ad and landing-page quality, dynamically set Ad Rank thresholds, auction competitiveness, search context (location, device, time, query nature), and the expected impact of assets. Higher-quality ads clear at a lower minimum bid. ([Google Ads Help, "How the Google Ads auction works"](https://support.google.com/google-ads/answer/6366577?hl=en))
- **Fake-review and undisclosed-endorsement violations now carry civil penalties.** The FTC's Rule on the Use of Consumer Reviews and Testimonials took effect **21 October 2024** and exposes violators to penalties of up to **$51,744 per violation**. It builds on the FTC's June 2023 Endorsement Guides update — the first in 14 years — which extended the definition of "endorsement" to fake reviews, virtual influencers, and social media tags. ([FTC final rule announcement](https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials))

## What is the framework for designing an ad model?

### 1. Define the valuable event

Specify exactly what the advertiser buys: a viewable impression, a click, a lead, an install, a qualified meeting, a purchase, or a sponsorship. Then write down the eligibility rules, invalid-traffic policy, attribution window, and refund terms *before* you sell anything. Every dispute you will ever have with an advertiser lives in those four definitions.

### 2. Model sellable inventory

`eligible impressions = active users × sessions per user × eligible ad opportunities per session`

Then apply fill rate. Inventory that is unsold, ineligible, blocked, frequency-capped, or judged low quality earns nothing.

### 3. Model net price, not gross

For programmatic sales:

`net CPM = gross advertiser CPM × publisher share − variable serving and measurement cost per thousand`

For direct sales, also subtract sales commissions, campaign operations, creative support, make-goods, and bad debt. Compare **net revenue**, never advertiser billings.

### 4. Understand auction mechanics — but don't start with one

An auction is valuable when multiple buyers compete for heterogeneous inventory and the platform can rank expected value and quality. On day one you have neither condition. **Direct packages and sponsorships validate advertiser demand faster**, and they give you the price data you would otherwise need an auction to discover.

### 5. Measure incrementality, not attribution

Clicks and platform-reported conversions are not automatically causal — some of those conversions would have happened anyway. Where feasible, use holdouts, geo tests, or lift studies. The honest long-run metric is **advertiser renewal rate**, not campaign delivery.

### 6. Protect the user product

Set explicit guardrails: ad load ceiling, latency budget, relevance floor, restricted categories, frequency caps, visual separation from organic content, and a complaint-rate threshold. Then measure retention and user contribution *by exposure cohort* — see [cohort analysis](/wiki/unit-economics/cohort-analysis) — so you can see the damage before it shows up in aggregate [churn](/wiki/unit-economics/churn-rate).

### 7. Build compliance into the workflow

Compensated relationships must be clearly and conspicuously disclosed, and the FTC has warned that a platform's built-in disclosure tool may not be adequate on its own. Native placements must never depend on users misunderstanding that the content is commercial. Liability extends to advertisers, endorsers, *and* intermediaries.

## Worked example: what an extra ad slot really costs

A niche professional community has **120,000** monthly active users, each generating eight sessions per month with two eligible ad opportunities per session.

`eligible impressions = 120,000 × 8 × 2 = 1,920,000`

At a **65% fill rate** and a **$22 gross CPM**:

`gross ad revenue = 1,920,000 × 0.65 × $22 ÷ 1,000 = $27,456`

Ad serving and exchange share take 25% of revenue, and campaign operations cost **$4,500/month**:

`monthly contribution before product overhead = $27,456 × 0.75 − $4,500 = $16,092`

**Now management proposes a third ad opportunity per session.** That is a 50% increase in opportunities, but tests show impressions rise only **40%** because session depth falls. Holding fill and CPM constant:

| | Two slots | Three slots |
| --- | --- | --- |
| Eligible impressions | 1,920,000 | 2,688,000 |
| Gross ad revenue | $27,456 | $38,438 |
| Contribution after 25% share and $4,500 ops | $16,092 | $24,329 |
| 90-day user retention | 62% | 57% |

A **$8,237/month** lift looks decisive. It is not, for three reasons:

1. **The table holds net CPM constant, which is generous.** Adding supply without adding demand usually depresses the clearing price, and the third slot is typically the *worst* slot — lower on the page, lower viewability, lower CPM. If realized CPM on the marginal slot is well below $22, most of that lift evaporates.
2. **The retention drop compounds.** 62% → 57% is a 5-point fall but an **8% relative decline** in surviving users, and it repeats every cohort. Today's inventory gain is next quarter's audience loss.
3. **It ignores the paths you foreclose.** Lost sessions are also lost referrals and lost conversions into any [subscription](/wiki/pricing/models-and-metering/subscription-model) tier you might sell later.

The correct comparison is not this month's revenue but the discounted contribution of both paths over the user lifetime. **Inventory is not free when it degrades the product that produces it.**

> A caveat on all of the above: these formulas imply more precision than they deserve. Fill rate, CPM, and retention are not independent variables — pushing one moves the others, and the relationships are non-linear near the limits. Treat the model as a way to structure a decision, not to settle one.

## What are the common mistakes?

- **Valuing every page view at the quoted CPM.** Only eligible, filled, valid inventory earns the *net* publisher price. The gap between rate-card CPM and realized net CPM is routinely 50% or more.
- **Optimizing ad load for this quarter.** More placements reliably raise short-term revenue and reliably lower session quality, retention, and future inventory. The trade is real in both directions.
- **Treating attribution as causation.** Platform-reported conversions include outcomes that would have happened without the ad. Advertisers eventually run their own holdouts and discover this.
- **Assuming audience size guarantees advertiser demand.** Intent, segment value, measurement quality, brand safety, and ease of buying determine monetizability — not headcount.
- **Selling direct without pricing the overhead.** Insertion orders, custom creative, make-goods, and collections can consume the entire margin on a small account. Know your minimum viable deal size.

## When does the advertising model break?

**The audience is too small, too infrequent, or commercially weak.** Direct sales costs overwhelm revenue long before auction density exists. This is the most common failure mode for niche publishers.

**Signal loss narrows targeting and measurement.** iOS App Tracking Transparency opt-in has settled around the mid-to-high 30s percent globally — better than the early post-2021 floor, but far below the pre-ATT baseline. Google reversed course on deprecating third-party cookies in Chrome in April 2025, which eased one pressure but left the industry planning against a moving target. A business dependent on a single identity, distribution, or exchange provider carries policy and bargaining risk it does not control.

**Advertising conflicts with the product's promise.** In health, finance, education, children's products, or any objective-recommendation product, the highest-paying advertiser is frequently not aligned with the user's interest. Category restrictions and governance are part of product quality here, not overhead.

**Budgets are cyclical; your fixed costs are not.** Ad spend falls quickly when marketers face uncertainty, while content, infrastructure, and headcount costs persist. Hybrid models — subscription, transactions, sponsorships, services — reduce dependency, but each added model brings its own [pricing](/wiki/pricing/foundations/strategic-pricing) and operational complexity. Diversification is not free either.

## Related concepts

- [Two-Sided Markets](/wiki/economics-for-founders/two-sided-markets) — cross-side value and which side to subsidize.
- [Platform Business Model](/wiki/business-models/platform-business-model) — coordinating users, advertisers, and complements.
- [Network Effects](/wiki/economics-for-founders/network-effects) — distinguishing audience scale from durable cross-side advantage.
- [Customer Acquisition Cost](/wiki/unit-economics/customer-acquisition-cost) — advertiser acquisition versus user acquisition.
- [Contribution Margin](/wiki/unit-economics/contribution-margin) — net publisher economics after variable costs.
- [Data Moats](/wiki/ai-economics/data-moats) — whether targeting data compounds, without assuming permanent exclusivity.
- [Freemium Model](/wiki/pricing/models-and-metering/freemium-model) — the other common way to charge users nothing.

## Frequently asked questions

**Q:** Should I start with CPM, CPC, or CPA pricing?

**A:** Start with the unit you can measure honestly and deliver reliably. CPM puts the least risk on you and the most on the advertiser, so it is the easiest first sale but requires an advertiser who already trusts your audience. CPA is the easiest to sell and the hardest to survive, because you absorb the advertiser's funnel quality. Most early publishers land on flat sponsorships first, then move to CPM once volume is predictable.

**Q:** How much ad load is too much?

**A:** There is no universal number — it depends on session length, content density, and how substitutable your product is. The usable test is empirical: run exposure cohorts, hold ad load fixed within each, and watch 30- and 90-day retention. If retention diverges, you have found your ceiling regardless of what the revenue line says.

**Q:** Can an advertising model and a subscription coexist?

**A:** Yes, and it is increasingly the default. The tension is that your best-monetizing subscribers are often your most-engaged users — the same ones generating the most ad inventory. Price the ad-free tier above the ad revenue those users would have produced, or you are paying customers to stop earning for you.

**Q:** Do I need an auction?

**A:** Not until multiple advertisers are competing for the same inventory *and* that inventory is heterogeneous enough that a fixed rate card misprices it. Before that, an auction is expensive engineering that produces thin, noisy clearing prices. Direct sales get you the same information faster.

**Q:** How do I answer an advertiser who asks whether my ads actually work?

**A:** Offer a holdout. Withhold the campaign from a random or geographic slice of your audience and compare outcomes. It costs you some delivered revenue and it is the single most defensible thing you can show — advertisers who get a real lift number renew, and those who only get attributed conversions eventually run the test themselves and leave.

---

*This page is educational and general in nature. Advertising disclosure, privacy, children's-audience, and consumer-review rules vary by jurisdiction and change frequently; it is not legal advice. Consult qualified counsel before launching an advertising program.*

## Sources

1. IAB and PwC. [*Internet Advertising Revenue Report: Full Year 2025*](https://www.iab.com/insights/internet-advertising-revenue-report-full-year-2025/). April 2026.
2. Alphabet Inc. [*Alphabet Announces Fourth Quarter and Fiscal Year 2025 Results*](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000012/googexhibit991q42025.htm), Exhibit 99.1 to Form 8-K, filed 4 February 2026.
3. Meta Platforms, Inc. [*Form 10-K for the fiscal year ended December 31, 2025*](https://www.sec.gov/Archives/edgar/data/1326801/000162828026003942/meta-20251231.htm).
4. Google Ads Help. [*How the Google Ads auction works*](https://support.google.com/google-ads/answer/6366577?hl=en) and [*About Ad Rank*](https://support.google.com/google-ads/answer/1722122?hl=en).
5. Federal Trade Commission. [*FTC Announces Final Rule Banning Fake Reviews and Testimonials*](https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials), August 2024 (effective 21 October 2024), and [*Updated Endorsement Guides*](https://www.ftc.gov/news-events/news/press-releases/2023/06/federal-trade-commission-announces-updated-advertising-guides-combat-deceptive-reviews-endorsements), June 2023.
6. Google Privacy Sandbox. [*Next steps for Privacy Sandbox and tracking protections in Chrome*](https://privacysandbox.google.com/blog/privacy-sandbox-next-steps), April 2025.
