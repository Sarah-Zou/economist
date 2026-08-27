# Editorial handoff

**Scheduled concept:** Vertical SaaS  
**Calendar date:** 2026-08-22  
**Priority / phase:** 42 / P2  
**Proposed page title:** Vertical SaaS: Building the Operating System for One Industry  
**Recommended URL:** `/wiki/business-models/vertical-saas`  
**Primary keyword:** vertical SaaS  
**Search intent:** Business-model and strategy research. The reader wants to understand vertical SaaS economics, select an industry wedge, model subscription plus embedded-finance revenue, evaluate workflow depth, and avoid customization traps.

**Suggested meta title:** Vertical SaaS Business Models for Founders  
**Suggested meta description:** Evaluate vertical SaaS markets, workflow depth, embedded payments, per-location economics, and the limits of industry specialization.

---

# Complete wiki draft

---
title: "Vertical SaaS: Building the Operating System for One Industry"
metaTitle: "Vertical SaaS Business Models for Founders"
metaDescription: "Evaluate vertical SaaS markets, workflow depth, embedded payments, per-location economics, and the limits of industry specialization."
oneLiner: "Vertical SaaS combines industry-specific workflows, data, and adjacent services for a narrowly defined customer market."
prereqs: ["Subscription Model", "Marketplace Model", "Vertical Integration"]
tags: ["vertical SaaS", "business model", "embedded payments", "industry software", "unit economics"]
readingTime: 12
lastUpdated: "2026-08-12"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/business-models/vertical-saas"
---

## Snapshot

**Vertical SaaS** is software built for the recurring workflows, data, regulation, and commercial relationships of a specific industry. The product may begin with one painful workflow and expand into a system of record, payments, payroll, lending, procurement, data products, or a marketplace.

Its advantage is not simply using industry language. It comes from encoding hard domain requirements and making adjacent products cheaper to distribute because the platform already sits inside the workflow. Its risk is confusing repeatable depth with customer-specific customization.

The best founder metric is not feature count. It is profitable workflow coverage per customer or location, with high retention and limited implementation burden.

## Clear definition

Horizontal SaaS serves a business function across industries: general CRM, communication, or accounting. Vertical SaaS serves an industry's operating model: restaurant point of sale, life-sciences quality management, construction project administration, or bank loan origination.

A vertical platform usually compounds across four layers:

1. **workflow:** a frequent, high-stakes job;
2. **system of record:** proprietary structured operational data;
3. **adjacent modules:** more work performed on the same data and identity layer; and
4. **transactions or networks:** payments, finance, procurement, labor, or counterparties.

Public companies illustrate different versions. Toast describes an end-to-end platform for restaurants spanning software, payments, hardware, and financial technology; its 2025 filing reported 164,000 locations and $195.1 billion of gross payment volume. Veeva describes industry cloud applications for life sciences, with subscription services representing 84% of fiscal 2026 revenue. ([Toast 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1650164/000165016426000057/tost-20251231.htm); [Veeva 2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/1393052/000139305226000014/veev-20260131.htm)) These examples show the range from transaction-heavy to subscription-heavy models.

## Why this matters to founders

### A narrow market can support a broad product

The addressable customer count may be smaller than for horizontal software, but revenue per customer can expand through modules and transactions. Market sizing should model economic surface area, not just logos.

### Domain depth can lower commercial friction

Industry-specific integrations, controls, reporting, and terminology reduce the gap between a demo and production. References from similar customers become more credible.

### Embedded products can change the margin profile

Payments, hardware, lending, or services may increase revenue and retention but introduce processing costs, credit exposure, fraud, inventory, support, and regulation. “More revenue per customer” is not automatically “better SaaS economics.”

### The wedge influences the moat

A frequent workflow creates data and habit. A regulatory workflow creates trust and switching cost. A transaction creates monetization density. Founders should choose the wedge based on expansion rights, not pain alone.

## The key framework: wedge, depth, density, and repeatability

### 1. Score the wedge

Evaluate a starting workflow on:

- frequency and urgency;
- economic cost of error;
- current fragmentation and manual labor;
- access to the buyer and end user;
- required integrations and data;
- time to first value;
- budget ownership; and
- adjacent expansion paths.

A severe but annual workflow may be a poor daily system of engagement. A frequent low-value task may not support acquisition cost.

### 2. Measure workflow depth

Track the share of a customer's relevant work completed in the product, not only licensed seats. Useful measures include transactions processed, locations live, modules adopted, records governed, and integrations active.

### 3. Model revenue density

`revenue per account = subscription + usage + transaction revenue + hardware + financial products + services`

Then calculate contribution by component:

`account contribution = total revenue - software delivery - payment or financial costs - hardware cost - service delivery - attributable support`

Do not apply a software gross-margin assumption to the whole bundle.

### 4. Test repeatability

`implementation ratio = implementation hours / first-year recurring revenue`

`configuration share = reusable configuration effort / total implementation effort`

The second metric should rise as the product matures. If every customer requires new code, the company is a services business with a software layer.

### 5. Map the vertical control points

Identify systems of record, required integrations, regulators, payment rails, channel partners, incumbent contracts, and data rights. This map determines both defensibility and dependency.

## Worked example

A restaurant platform serves one location. Monthly revenue is:

- core subscription: `$350`;
- net payments revenue on `$80,000` of payment volume: `$280`;
- payroll module: `$90`.

Total revenue is `$720` per month.

Monthly cost of revenue is:

- cloud and software delivery: `$55`;
- onboarding and support allocation: `$70`;
- payment processing and network cost: `$185`;
- fraud and compliance cost: `$35`; and
- hardware subsidy amortization: `$40`.

`monthly contribution before sales cost = $720 - $385 = $335`

`delivery margin = $335 / $720 = 46.5%`

Acquisition and installation cost is `$2,400`:

`simple payback = $2,400 / $335 = 7.2 months`

The company adds an inventory module for `$120` per month. It costs `$30` to deliver and support. Revenue becomes `$840`; cost becomes `$415`; contribution becomes `$425`.

`new delivery margin = $425 / $840 = 50.6%`

The module raises contribution by `$90` and deepens the workflow. If it also requires 20 hours of custom setup per location, the apparent margin gain is incomplete. That setup must enter acquisition cost or cost of revenue under a consistent policy.

This model also reveals concentration. Payments produce 39% of revenue but most variable cost. A change in processor economics or payment volume could matter more than a small reduction in cloud cost.

## Common mistakes and misinterpretations

- **Calling a niche customer list a vertical product.** Industry depth must exist in workflows and data.

- **Sizing only subscription revenue.** Adjacent economics can be material, but must be risk-adjusted.

- **Adding payments because peers do.** Payment volume, take rate, loss risk, and regulation differ by vertical.

- **Confusing customization with product depth.** Reusable configuration is the goal.

## When this breaks

Vertical SaaS is weak when the market is too small, buyers cannot pay, workflows vary so much that software cannot be standardized, or the product lacks permission to monetize adjacent services. A large industry is not necessarily a large software market.

The model also breaks when the system of record is controlled by an incumbent that can restrict integration, bundle the feature, or copy the workflow. Distribution through associations or channel partners can help, but dependency introduces its own concentration risk.

Embedded finance can turn software risk into balance-sheet and regulatory risk. Losses, reserves, licensing, processor dependency, and consumer-protection obligations must be modeled explicitly. For early-stage founders, a partner-led launch may test demand before internalizing those functions.

## Related concepts

- [Subscription Model](/wiki/pricing/models-and-metering/subscription-model): price the recurring software layer.
- [Vertical Integration](/wiki/strategy/vertical-integration): decide which adjacent activities to own.
- [Marketplace Model](/wiki/business-models/marketplace-model): connect industry participants after establishing workflow access.
- [Hardware-as-a-Service](/wiki/business-models/hardware-as-a-service): model deployed devices and replacement cost.
- [Usage-Based Pricing](/wiki/pricing/models-and-metering/usage-based-pricing): align transaction or workflow usage with price.
- [Switching Costs](/wiki/economics-for-founders/switching-costs): separate embedded workflow from customer satisfaction.

## Sources

- [Toast, 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1650164/000165016426000057/tost-20251231.htm)
- [Veeva Systems, 2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/1393052/000139305226000014/veev-20260131.htm)
- [nCino, 2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/1902733/000190273326000022/ncno-20260131.htm)
- [Procore, 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1611052/000162828026011055/pcor-20251231.htm)

---

# Recommended internal links

Link to Subscription Model, Vertical Integration, Marketplace Model, Hardware-as-a-Service, Usage-Based Pricing, and Switching Costs.

# Short source list

Toast, Veeva Systems, nCino, and Procore annual filings.
