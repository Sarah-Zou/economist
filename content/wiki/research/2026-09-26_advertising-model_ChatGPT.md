# Editorial handoff

**Scheduled concept:** Advertising Model  
**Calendar date:** 2026-09-26  
**Priority / phase:** 77 / P3  
**Proposed page title:** Advertising Business Model: Monetizing Attention Without Losing the Product  
**Recommended URL:** `/wiki/business-models/advertising-model`  
**Primary keyword:** advertising business model  
**Search intent:** Business-model design. The reader wants to understand advertiser-funded products, auction and direct-sales mechanics, publisher revenue formulas, unit economics, measurement risk, and the tradeoffs of monetizing user attention.

**Suggested meta title:** Advertising Business Model for Founders  
**Suggested meta description:** Model advertising revenue from audience, fill, and price; understand auctions, measurement, privacy, and when ads weaken the core product.

---

# Complete wiki draft

---
title: "Advertising Business Model: Monetizing Attention Without Losing the Product"
metaTitle: "Advertising Business Model for Founders"
metaDescription: "Model advertising revenue from audience, fill, and price; understand auctions, measurement, privacy, and when ads weaken the core product."
oneLiner: "An advertising model subsidizes a user product by selling advertisers access to eligible attention, outcomes, or audience segments."
prereqs: ["Two-Sided Markets", "Customer Acquisition Cost", "Contribution Margin"]
tags: ["advertising model", "ad-supported", "CPM", "CPC", "two-sided market"]
readingTime: 13
lastUpdated: "2026-08-12"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/business-models/advertising-model"
---

## Snapshot

An **advertising business model** provides content, software, search, community, or another experience to users and earns revenue from advertisers seeking attention or measurable action.

Common charging units include:

- CPM: price per thousand impressions;
- CPC: price per click;
- CPA: price per conversion or action;
- sponsorship: fixed payment for placement or association; and
- revenue share: a percentage of advertiser-attributed sales.

For an impression model:

`ad revenue = eligible impressions × fill rate × net CPM / 1,000`

The hard problems are not the formula. They are creating valuable user intent, balancing ad load with retention, attracting enough advertisers for price discovery, measuring outcomes, controlling fraud, and complying with privacy and advertising rules.

## Clear definition

The model has at least three parties: users, advertisers, and the publisher or platform. Intermediaries—exchanges, demand-side platforms, supply-side platforms, agencies, measurement providers, and app stores—may share economics and control.

Search advertising often sells access to high-intent moments. Social and content advertising use audience, context, creative, and predicted response. Classified and marketplace ads sell visibility near transactions. Sponsorships sell association and reach without pricing every impression.

Alphabet reported that online advertising generated more than 70% of its 2025 revenue. It tracks paid clicks and cost per click for owned properties, and impressions and cost per impression for network properties. The disclosure demonstrates the two multiplicative drivers of many ad businesses: volume and price. ([Alphabet 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000018/goog-20251231.htm))

Meta’s 2025 advertising growth likewise reflected both more impressions and a higher average price per ad. ([Meta 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1326801/000162828026025534/meta-12312025x10kars.htm))

## Why this matters to founders

### It can remove price friction for users

Free or subsidized access can accelerate audience growth, habit, and network effects. But users still pay with attention, data, or product clutter, and advertisers will not fund an audience that lacks commercial relevance.

### It creates a second go-to-market motion

A consumer product may acquire users self-serve while advertiser revenue requires sales, campaign operations, billing, measurement, and brand safety. The founder is building two products and two funnels.

### Scale changes the economics

More eligible attention can attract more demand and improve auction density. Yet infrastructure, content moderation, sales, traffic acquisition, and revenue-sharing costs can also grow. Gross revenue is not publisher contribution.

### Monetization can change user behavior

More ads increase short-term inventory but can reduce session quality, trust, or retention. The optimal ad load maximizes long-term contribution, not impressions per page.

## The key framework: inventory, demand, price, and long-term user value

### 1. Define the valuable event

Specify what the advertiser buys: a viewable impression, click, lead, install, qualified meeting, purchase, or sponsorship. Define eligibility, invalid-traffic policy, attribution window, and refund terms.

### 2. Model sellable inventory

`eligible impressions = active users × sessions per user × eligible ad opportunities per session`

Then apply fill rate. Unsold, ineligible, blocked, frequency-capped, or low-quality inventory produces no revenue.

### 3. Model net price

For programmatic sales:

`net CPM = gross advertiser CPM × publisher share - variable serving and measurement cost per thousand`

For direct sales, include commissions, campaign operations, creative support, make-goods, and bad debt. Compare net revenue, not advertiser billings.

### 4. Understand auction mechanics

Google explains that its ad auction considers the bid, ad and landing-page quality, expected impact of assets, thresholds, context, and competition. The highest bid does not automatically win. ([Google Ads, “How the ad auction works”](https://support.google.com/google-ads/answer/6366577?hl=en))

A founder does not need to replicate a mature auction on day one. Direct packages can validate advertiser demand. Auctions become valuable when multiple buyers compete for heterogeneous inventory and the platform can rank expected value and quality.

### 5. Measure incrementality and trust

Clicks and attributed conversions are not automatically causal. Use holdouts, geo tests, lift studies, or other designs where feasible. Track advertiser renewal and realized value, not only campaign delivery.

### 6. Protect the user product

Set guardrails for ad load, latency, relevance, sensitive categories, frequency, separation from organic content, and complaint rate. Measure retention and user contribution by exposure cohort.

### 7. Build compliance into the workflow

The FTC’s Endorsement Guides state that compensated relationships should be clearly disclosed and address incentivized reviews, virtual influencers, and the responsibilities of advertisers and intermediaries. Native placements must not depend on users misunderstanding commercial content. ([FTC, updated Endorsement Guides](https://www.ftc.gov/news-events/news/press-releases/2023/06/federal-trade-commission-announces-updated-advertising-guides-combat-deceptive-reviews-endorsements))

## Worked example

A niche professional community has `120,000` monthly active users. Each generates eight sessions per month with two eligible ad opportunities:

`eligible impressions = 120,000 × 8 × 2 = 1,920,000`

Fill rate is 65%, and gross CPM is `$22`:

`gross ad revenue = 1,920,000 × 65% × $22 / 1,000 = $27,456`

The ad-serving and exchange share is 25% of revenue, and campaign operations cost `$4,500`:

`monthly contribution before product overhead = $27,456 × 75% - $4,500 = $16,092`

Management considers adding a third opportunity per session. Tests show impressions rise 40%, not 50%, because session depth falls; 90-day user retention drops from 62% to 57%. The immediate revenue lift must be compared with lost future sessions, referrals, and any subscription conversion. Inventory is not free when it degrades the underlying product.

## Common mistakes and misinterpretations

- **Valuing every page view at the quoted CPM.** Only eligible, filled, valid inventory earns the net publisher price.

- **Optimizing ad load for short-term revenue.** More placements can reduce session quality, retention, and long-term inventory.

- **Treating attribution as causation.** Clicks and platform-reported conversions can include outcomes that would have happened anyway.

- **Assuming audience size guarantees advertiser demand.** Intent, segment value, measurement, brand safety, and buying workflow determine monetizability.

## When this breaks

The model struggles when the audience is small, infrequent, difficult to target lawfully, or commercially weak. Direct sales costs can overwhelm revenue before auction density exists.

Privacy rules, platform permissions, browser changes, and signal loss can reduce targeting and measurement. A business dependent on one identity, distribution, or exchange provider carries policy and bargaining risk.

Advertising can conflict with trust in health, finance, education, children’s products, or objective recommendations. The highest-paying advertiser may not align with the user’s interest. Governance and category restrictions can be part of product quality.

Finally, cyclicality matters. Ad budgets can fall quickly when marketers face uncertainty, while publisher fixed costs remain. A hybrid of subscription, transactions, sponsorships, or services can reduce dependency, but each added model brings its own complexity.

## Related concepts

- [Two-Sided Markets](/wiki/economics-for-founders/two-sided-markets): understand cross-side value and subsidy choices.
- [Platform Business Model](/wiki/business-models/platform-business-model): coordinate users, advertisers, and complements.
- [Network Effects](/wiki/economics-for-founders/network-effects): distinguish audience scale from durable cross-side advantage.
- [Customer Acquisition Cost](/wiki/unit-economics/customer-acquisition-cost): compare advertiser acquisition and user acquisition.
- [Contribution Margin](/wiki/unit-economics/contribution-margin): calculate net publisher economics after variable costs.
- [Data Moats](/wiki/ai-economics/data-moats): assess whether data improves matching without assuming permanent exclusivity.

## Sources

- [Alphabet, 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000018/goog-20251231.htm)
- [Meta Platforms, 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1326801/000162828026025534/meta-12312025x10kars.htm)
- [Google Ads Help, “How the Google Ads auction works”](https://support.google.com/google-ads/answer/6366577?hl=en)
- [Google Ads Help, bidding basics and charging units](https://support.google.com/google-ads/answer/2459326/understanding-bidding-basics)
- [FTC, updated Endorsement Guides, June 2023](https://www.ftc.gov/news-events/news/press-releases/2023/06/federal-trade-commission-announces-updated-advertising-guides-combat-deceptive-reviews-endorsements)

---

# Recommended internal links

Link to Two-Sided Markets, Platform Business Model, Network Effects, Customer Acquisition Cost, Contribution Margin, and Data Moats.

# Short source list

Current Alphabet and Meta filings, Google’s official auction and bidding documentation, and the FTC’s updated endorsement guidance.
