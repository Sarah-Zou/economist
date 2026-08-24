# Editorial handoff

**Scheduled concept:** Token Economics & Metering  
**Calendar date:** 2026-08-18  
**Priority / phase:** 38 / P2  
**Proposed page title:** Token Economics and Metering: How AI Products Turn Usage Into Revenue  
**Recommended URL:** `/wiki/ai-economics/token-economics`  
**Primary keyword:** AI token economics  
**Search intent:** Practical implementation and pricing research. The reader wants to calculate model cost from input, cached, and output tokens; attribute usage to customers and features; design credits or task pricing; reconcile telemetry with invoices; and prevent margin leakage.

**Suggested meta title:** AI Token Economics and Metering for Founders  
**Suggested meta description:** Build an auditable AI usage ledger, calculate token-driven cost per task, design pricing, and detect margin leakage.

---

# Complete wiki draft

---
title: "Token Economics and Metering: How AI Products Turn Usage Into Revenue"
metaTitle: "AI Token Economics and Metering for Founders"
metaDescription: "Build an auditable AI usage ledger, calculate token-driven cost per task, design pricing, and detect margin leakage."
oneLiner: "Token economics connects provider usage, successful customer work, price, and margin through an auditable metering system."
prereqs: ["Usage-Based Pricing", "Credits and Drawdown Models", "Inference vs. Training Costs"]
tags: ["token economics", "metering", "AI pricing", "usage ledger", "credits", "unit economics", "FinOps"]
readingTime: 13
lastUpdated: "2026-08-12"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/ai-economics/token-economics"
---

## Snapshot

**Token economics** is the system for translating model consumption into product cost, customer usage, price, capacity, and contribution margin. **Metering** is the measurement and attribution layer that records which customer, feature, task, and model produced that consumption.

The minimum useful ledger distinguishes input, cached input reads and writes, output, reasoning or other provider-specific units, requests, tools, retries, and successful customer tasks. It also preserves the rate and contract in effect when the usage occurred.

Do not expose raw tokens as the customer price merely because the provider bills that way. Use tokens to control cost; charge for a predictable metric aligned with customer value unless the buyer is a developer who directly controls model usage.

## Clear definition

A token is a model-specific unit produced by a tokenizer. It may represent part of a word, punctuation, code, or another input. Token counts are not standardized across models, modalities, or providers. Current OpenAI model documentation, for example, lists separate input, cached-input, and output rates, reinforcing why the ledger must preserve usage type rather than one blended token count. ([OpenAI, Compare models](https://developers.openai.com/api/docs/models/compare))

For metered inference, the economic chain is:

`customer action → product task → one or more model and tool calls → provider usage → invoice cost → customer charge → contribution`

Every arrow needs an identifier and reconciliation rule. A provider usage field alone does not reveal which customer received value. A product event alone does not prove what was billed upstream.

AWS illustrates the operational distinction. Amazon Bedrock publishes input, output, cache-read, and cache-write token metrics, while token quota consumption can differ from billable usage because some models apply output-token burndown rates for capacity control. AWS explicitly notes that customers are billed for actual token usage even when quota accounting differs. ([AWS, How tokens are counted in Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/quotas-token-burndown.html))

That distinction generalizes:

- **usage quantity** measures technical consumption;
- **pricing quantity** is the amount to which a rate applies;
- **capacity quantity** controls throughput or reservations; and
- **customer billing quantity** is what the product contract charges.

They may be related, but they are not interchangeable.

## Why this matters to founders

### It protects gross margin

Without customer- and feature-level attribution, one workflow can silently consume the margin of an entire plan. Token price reductions do not guarantee improvement if contexts, outputs, retries, tool calls, or model quality targets expand.

### It enables rational pricing

A reliable cost ledger lets the company offer subscriptions, allowances, credits, per-task pricing, or commitments without guessing. It also shows where customer value and provider cost diverge—often an opportunity to route or package better.

### It makes product optimization economic

Prompt compression, caching, smaller-model routing, batching, output controls, and better retry policies can be ranked by dollars per successful task rather than token reduction alone. An optimization that saves tokens but reduces task success may increase total cost.

### It supports finance and enterprise trust

Customers need explainable bills and limits. Finance needs to reconcile usage with provider invoices, discounts, reservations, and revenue. Investors need evidence that AI margins are observed, not extrapolated from a demo.

## The key framework: the usage-to-margin ledger

### 1. Define the canonical event

Each model or tool call should record at least:

- immutable event and task IDs;
- timestamp and billing period;
- customer, workspace, end user, and feature;
- provider, model, region, and endpoint;
- input, cached-read, cached-write, output, and other usage quantities;
- request status, retry number, and latency;
- tool and retrieval charges;
- rate-card or contract version;
- estimated cost at event time;
- final task outcome and evaluation; and
- customer-facing meter and billable quantity.

Do not log sensitive prompts by default merely to obtain cost data. Token counts, request metadata, and task outcome can often be recorded separately from content.

### 2. Calculate provider cost

For a call `i`:

`model cost_i = uncached input_i × input rate + cache read_i × cache-read rate + cache write_i × cache-write rate + output_i × output rate + other provider units_i`

Then:

`task variable cost = Σ(model calls + tools + retrieval + guardrails + variable review)`

Aggregate only after preserving event-level lineage. Weighted-average cost by model and rate is essential when contracts change during a period.

### 3. Normalize to successful customer work

`cost per successful task = total task-attributed variable cost / successful tasks`

Also report:

- cost per attempt;
- attempts per success;
- input and output percentiles;
- cache-hit rate;
- routing mix;
- task success and escalation rate; and
- contribution by customer, feature, and cohort.

### 4. Translate into a customer meter

A good customer meter is predictable, controllable, auditable, and correlated with value. Options include:

- raw provider units for technical API buyers;
- successful tasks or documents;
- workflow actions;
- a subscription allowance plus overage;
- credits that convert multiple models and modalities; or
- capacity reserved for a service level.

For credits:

`credits consumed = Σ(provider unit × internal conversion factor)`

Publish the conversion logic, give pre-run estimates where possible, and version changes. Opaque credits can hide price increases and weaken trust.

### 5. Reconcile and control

At period close:

`reconciliation variance = provider invoice cost − metered estimated provider cost`

Investigate variance from discounts, commitments, minimums, taxes, credits, late events, untagged traffic, model aliases, rounding, or missing logs. AWS notes that log-based cost estimates may exclude discounts, commitments, batch pricing, free tiers, or provisioned throughput unless modeled. ([AWS, Bedrock cost-management FAQ](https://docs.aws.amazon.com/bedrock/latest/userguide/cost-mgmt-faq.html))

Use budgets and alerts at customer, workspace, feature, and model levels. Hard stops are appropriate for abuse or explicit prepaid limits; graceful degradation, approval, or a cheaper route may be better for customer-critical workflows.

## Worked example

An AI product handles 100,000 customer tasks per month. Each task averages 2,400 input tokens and 600 output tokens. Forty percent of input is served from cache. Retries add 8% to all model usage.

Illustrative provider rates are:

- uncached input: `$1.00` per million tokens;
- cached input: `$0.20` per million tokens;
- output: `$5.00` per million tokens.

Monthly usage after retries:

`uncached input = 100,000 × 2,400 × 60% × 1.08 = 155.52 million`

`cached input = 100,000 × 2,400 × 40% × 1.08 = 103.68 million`

`output = 100,000 × 600 × 1.08 = 64.80 million`

Model cost is:

`155.52 × $1.00 + 103.68 × $0.20 + 64.80 × $5.00 = $500.256`

Tool calls cost `$0.002` per attempt:

`100,000 × 1.08 × $0.002 = $216`

Variable guardrail and observability cost is `$180`. Total variable cost is:

`$500.256 + $216 + $180 = $896.256`

`cost per customer task = $896.256 / 100,000 = $0.00896`

The product charges `$0.04` per task, producing `$4,000` of revenue:

`contribution = $4,000 − $896.256 = $3,103.744`

`contribution margin = $3,103.744 / $4,000 = 77.6%`

Now output doubles to 1,200 tokens while price is unchanged. Output cost becomes `$648`, total variable cost becomes `$1,220.256`, and contribution margin falls to:

`($4,000 − $1,220.256) / $4,000 = 69.5%`

An eight-percentage-point margin loss came from one product behavior. The response could be a better output limit, a concise mode, a higher allowance conversion, smaller-model routing, or a price change. The correct choice depends on whether longer output increases customer value and task success.

### Credit translation

If the company sells 1 credit for each 2.5 cents of contracted value, a four-cent task consumes:

`$0.04 / $0.025 = 1.6 credits`

Do not define the conversion from provider cost alone. Credits should preserve the commercial price, expected contribution, and customer comprehensibility across features.

## Common mistakes and misinterpretations

- **Treating tokens as standardized.** Tokenization and system behavior differ across models.

- **Using one blended rate.** Input, cached input, output, tools, and capacity often have different prices.

- **Dropping failed calls.** They consume cost and affect the success denominator.

- **Confusing quota with billing.** Capacity burndown can differ from actual billable usage.

## When this breaks

Token metering is insufficient for images, audio, video, search, code execution, agents, reserved capacity, or human review unless the ledger includes their native units and costs. A multi-modal product needs a generalized usage schema rather than forcing everything into fictional tokens.

Attribution also breaks in shared and asynchronous systems. Cache entries, batched requests, background evaluations, and platform-wide retrieval can serve multiple customers. Define allocation rules and label them as allocations rather than direct measurements.

Finally, a meter can distort behavior. Per-token pricing may encourage customers to minimize useful context or punish languages and tasks with different tokenization. Per-outcome pricing can invite disputes about causality and quality. Review the meter as a product incentive, not only an accounting device.

## Related concepts

- [Usage-Based Pricing](/wiki/pricing/models-and-metering/usage-based-pricing): choose and govern a consumption metric.
- [Credits and Drawdown Models](/wiki/pricing/models-and-metering/credits-drawdown-model): package heterogeneous usage into a prepaid balance.
- [Pricing Metric and Value Metric](/wiki/pricing/models-and-metering/pricing-metric-value-metric): keep the customer meter aligned with value.
- [Inference vs. Training Costs](/wiki/ai-economics/inference-vs-training-costs): distinguish usage cost from model-development investment.
- [AI-as-a-Service](/wiki/ai-economics/ai-as-a-service): connect the ledger to offer design and capacity.
- [API as a Product](/wiki/business-models/api-as-a-product): expose trustworthy usage, limits, and billing to developers.

## Sources

- [AWS, How tokens are counted in Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/quotas-token-burndown.html)
- [AWS, CloudWatch model invocations](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/model-invocations.html)
- [AWS, Monitor model invocation using CloudWatch Logs and Amazon S3](https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html)
- [AWS, CountTokens API](https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_CountTokens.html)
- [OpenAI API, Compare models](https://developers.openai.com/api/docs/models/compare)
- [FinOps Foundation, FOCUS specification v1.2](https://focus.finops.org/wp-content/uploads/2025/05/FOCUS-spec-v1_2.pdf)

---

# Recommended internal links

Use links to Usage-Based Pricing, Credits and Drawdown Models, Pricing Metric and Value Metric, Inference vs. Training Costs, AI-as-a-Service, and API as a Product.

# Short source list

Current Amazon Bedrock token, logging, and metering documentation; OpenAI's usage schema; the FinOps Foundation FOCUS specification.
