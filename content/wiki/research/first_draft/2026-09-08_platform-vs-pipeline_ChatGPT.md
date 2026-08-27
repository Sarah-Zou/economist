# Editorial handoff

**Scheduled concept:** Platform vs. Pipeline  
**Calendar date:** 2026-09-08  
**Priority / phase:** 59 / P2  
**Proposed page title:** Platform vs. Pipeline: Choosing the Right Business Architecture  
**Recommended URL:** `/wiki/business-models/platform-business-model`  
**Primary keyword:** platform vs pipeline business model  
**Search intent:** Practical comparison. The reader wants to determine whether a startup should produce and deliver value itself, enable interactions among third parties, or use a hybrid model, and understand the consequences for product scope, unit economics, go-to-market, defensibility, and regulation.

**Suggested meta title:** Platform vs. Pipeline Business Models  
**Suggested meta description:** Compare platform and pipeline business models, diagnose control and network effects, model unit economics, and choose a credible startup architecture.

---

# Complete wiki draft

---
title: "Platform vs. Pipeline: Choosing the Right Business Architecture"
metaTitle: "Platform vs. Pipeline Business Models"
metaDescription: "Compare platform and pipeline business models, diagnose control and network effects, model unit economics, and choose a credible startup architecture."
oneLiner: "A pipeline creates and delivers value through a controlled chain, while a platform enables third parties to interact under rules and infrastructure it operates."
prereqs: ["Business Model", "Two-Sided Markets", "Network Effects"]
tags: ["platform business model", "pipeline business model", "marketplace", "network effects", "unit economics"]
readingTime: 11
lastUpdated: "2026-08-12"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/business-models/platform-business-model"
---

## Snapshot

A **pipeline business** creates or procures an input, transforms it, and sells a controlled output to a customer. A **platform business** supplies rules, infrastructure, and trust mechanisms that let distinct participant groups find one another and interact.

The distinction is about who creates the customer-facing value and who controls the transaction, not whether the company has an app, API, ecosystem, or recurring revenue. A software company with integrations can still be a pipeline. A marketplace that employs all providers and sets every service term may be economically closer to a managed pipeline.

Neither model is inherently superior. Pipelines can launch with tighter quality control and clearer unit economics. Platforms can expand variety and capacity through third-party investment, but must solve liquidity, governance, trust, and multi-sided pricing.

## Clear definition

In a pipeline, value moves through a sequence controlled primarily by the firm: acquire inputs, produce or configure the offering, distribute it, and support the buyer. The firm normally earns the selling price and bears the direct delivery cost.

In a platform, the operator connects two or more participant groups and provides core services that enable their interaction. The U.S. Department of Justice describes multi-sided platforms as serving groups that may benefit from one another's participation; the operator controls access and can influence how interactions occur. ([DOJ, 2023 Merger Guidelines, Guideline 9](https://www.justice.gov/atr/merger-guidelines/applying-merger-guidelines/guideline-9))

Andrei Hagiu's merchant-versus-platform framework sharpens the test: a merchant buys from sellers and resells to buyers, while a two-sided platform enables affiliated sellers to sell directly to affiliated buyers. The economically important variable is control over key transaction terms and delivery, not the interface through which an order is placed. ([Hagiu, *Merchant or Two-Sided Platform?*](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=950100))

## Why this matters to founders

### It changes the product roadmap

A pipeline optimizes a product and operating chain. A platform must also build participant onboarding, discovery, matching, identity, payments, reputation, dispute resolution, policy enforcement, and tools for each side.

### It changes the go-to-market problem

A pipeline can target one buyer. A platform must recruit compatible supply and demand in the same market cell and time window. National signup totals do not solve local or category-specific liquidity.

### It changes revenue and margin presentation

A pipeline may report the full customer price as revenue when it controls the promised good or service. A platform acting as an agent may report only its fee. Uber says substantially all of its revenue comes from fees paid by drivers and merchants and is reported net of provider earnings because it concludes it acts as an agent. ([Uber 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1543151/000154315126000015/uber-20251231.htm)) Accounting conclusions depend on the facts and applicable standards.

### It changes the defensibility claim

Third-party participation creates a network effect only when it improves value for other participants. More suppliers can improve choice and wait time, but excessive low-quality supply can worsen search and trust. Scale alone is not proof.

### It changes the risk perimeter

Platforms inherit governance, fraud, safety, data, worker-classification, self-preferencing, and competition risks. Airbnb's filing describes the payments, fraud prevention, support, regulatory, and technology systems needed to operate its two-sided marketplace. ([Airbnb 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1559720/000155972026000004/abnb-20251231.htm))

## The key framework: control, interaction, and economics

### 1. Draw the value-control map

For each customer outcome, identify:

- who creates the underlying good, service, or content;
- who sets price, scope, quality, and fulfillment terms;
- who owns inventory or capacity;
- who contracts with the customer;
- who bears refund, failure, and regulatory risk; and
- whether participants can transact directly through the system.

If the startup controls most of these variables, it is operating a pipeline even if suppliers contribute inputs. If third parties retain meaningful control and transact through shared rules, the model is more platform-like.

### 2. Identify the cross-side value mechanism

Name the participant groups and state the causal link:

`more relevant supply -> better availability or variety -> more buyer demand`

`more qualified demand -> higher expected supplier earnings -> more supply`

Measure the link within a serviceable market cell. The DOJ notes that indirect network effects can be asymmetric and heterogeneous: one side or segment may value the other much more than another does.

### 3. Model each architecture separately

For a pipeline:

`contribution per unit = realized price - direct input - fulfillment - variable support - transaction cost`

For a platform:

`platform revenue per interaction = commission + participant fees + ancillary revenue`

`platform contribution = platform revenue - payments - fraud and loss - support - incentives - variable trust and operations cost`

Do not compare pipeline gross revenue with platform net revenue without normalizing the economics. A 20% take rate is not a 20% margin.

### 4. Measure operating health

Pipeline measures include yield, quality-adjusted unit cost, inventory turns, delivery time, gross margin, and repeat purchase.

Platform measures include serviceable supply, qualified demand, match or fill rate, time to match, completed interactions, repeat rate by side, take rate, subsidy per completed interaction, dispute and loss rate, and contribution by market cell.

### 5. Choose a deliberate hybrid

Many startups begin with a managed pipeline to learn the workflow, then open selected layers to third parties. Others operate a marketplace but provide first-party supply where liquidity is weak. A hybrid can improve reliability, but it creates channel conflict and makes cost allocation harder. State which role the company performs in each transaction.

## Common mistakes and misinterpretations

- **Calling software a platform because it has integrations.** A platform needs meaningful third-party participation and interaction, not merely an API catalog.

- **Assuming asset-light means operationally light.** Trust, moderation, payments, disputes, incentives, and local liquidity can be expensive.

- **Counting participants instead of successful interactions.** Registered users do not establish network effects or market liquidity.

- **Comparing gross pipeline revenue with net platform fees.** Normalize transaction value, revenue recognition, and direct costs before comparing scale or margins.

## When this breaks

The platform model weakens when supply is scarce, highly standardized, safety-critical, or easier to coordinate inside one firm; when customers demand one accountable provider; or when third parties cannot earn enough to invest in quality. The pipeline model weakens when customer needs are highly varied, outside innovators can add value faster, or owned capacity becomes the growth bottleneck.

Network effects can also increase concentration and regulatory exposure. The European Union's Digital Markets Act imposes obligations on designated gatekeepers, including rules involving interoperability, data access, and business-user treatment. ([European Commission, Digital Markets Act](https://digital-markets-act.ec.europa.eu/index_en)) A founder should not treat future gatekeeper power as a free option; governance choices made early can create later conflicts between the operator and participants.

Finally, the categories are not stable. A company can move toward a pipeline by employing providers or taking inventory, and toward a platform by transferring control to third parties. Reclassify the model when the actual transaction changes.

## Related concepts

- [Marketplace Model](/wiki/business-models/marketplace-model): design transaction, liquidity, trust, and take-rate economics.
- [Two-Sided Markets](/wiki/economics-for-founders/two-sided-markets): analyze cross-side demand and pricing.
- [Network Effects](/wiki/economics-for-founders/network-effects): test whether participation causally increases user value.
- [Platform Strategy](/wiki/strategy/platform-strategy): govern complementors, interfaces, and ecosystem control.
- [Vertical Integration](/wiki/strategy/vertical-integration): decide when to own an activity rather than coordinate it.
- [Managed Services](/wiki/business-models/managed-services): compare third-party orchestration with controlled delivery.

## Sources

- [DOJ, 2023 Merger Guidelines: Multi-Sided Platforms](https://www.justice.gov/atr/merger-guidelines/applying-merger-guidelines/guideline-9)
- [Andrei Hagiu, Merchant or Two-Sided Platform?](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=950100)
- [David Evans and Richard Schmalensee, Markets with Two-Sided Platforms](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=1094820)
- [Uber, 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1543151/000154315126000015/uber-20251231.htm)
- [Airbnb, 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1559720/000155972026000004/abnb-20251231.htm)
- [European Commission, Digital Markets Act](https://digital-markets-act.ec.europa.eu/index_en)

---

# Recommended internal links

Link to Marketplace Model, Two-Sided Markets, Network Effects, Platform Strategy, Vertical Integration, and Managed Services.

# Short source list

DOJ platform guidance; original platform-economics research by Hagiu, Evans, and Schmalensee; Uber and Airbnb 2025 filings; current European Commission DMA materials.
