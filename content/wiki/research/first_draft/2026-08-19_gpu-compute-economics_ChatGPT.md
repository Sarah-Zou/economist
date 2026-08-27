# Editorial handoff

**Scheduled concept:** GPU & Compute Economics  
**Calendar date:** 2026-08-19  
**Priority / phase:** 39 / P2  
**Proposed page title:** GPU and Compute Economics: Capacity, Utilization, and Cost per Outcome  
**Recommended URL:** `/wiki/ai-economics/gpu-compute-economics`  
**Primary keyword:** GPU economics  
**Search intent:** Practical cost and capacity planning. The reader wants to compare reserved, on-demand, and spot compute; calculate cost per successful AI task; determine utilization break-even; and understand how throughput, reliability, and latency affect AI gross margin.

**Suggested meta title:** GPU Economics for AI Founders  
**Suggested meta description:** Calculate GPU utilization, cost per successful task, reservation break-even, and capacity risk for an AI product.

---

# Complete wiki draft

---
title: "GPU and Compute Economics: Capacity, Utilization, and Cost per Outcome"
metaTitle: "GPU Economics for AI Founders"
metaDescription: "Calculate GPU utilization, cost per successful task, reservation break-even, and capacity risk for an AI product."
oneLiner: "Compute economics turns accelerator capacity, throughput, and reliability into cost per successful customer outcome."
prereqs: ["Inference vs. Training Costs", "AI-as-a-Service", "Token Economics and Metering"]
tags: ["GPU economics", "compute", "capacity planning", "AI infrastructure", "unit economics", "FinOps"]
readingTime: 12
lastUpdated: "2026-08-12"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/ai-economics/gpu-compute-economics"
---

## Snapshot

**GPU and compute economics** is the analysis of how accelerator capacity becomes reliable, billable customer work. The relevant unit is not the GPU-hour by itself. It is usually cost per successful task, accepted output, generated token, trained model, or service-level-compliant request.

Three variables dominate: the all-in price of capacity, productive utilization, and useful throughput. Reservations can lower the unit price and secure supply, but idle capacity can make them more expensive than on-demand compute. Spot capacity can be cheap, but interruption risk may make it unsuitable for latency-sensitive or stateful work.

The founder's job is to match the purchasing model to the workload, then measure economics at the outcome level.

## Clear definition

An accelerator-hour is one GPU or other accelerator available for one hour. It is a capacity input, not an output. A useful compute model connects five layers:

`contracted capacity -> scheduled capacity -> productive runtime -> accepted output -> customer revenue`

Losses occur between every layer. Maintenance, fragmentation, queueing, model loading, failed jobs, retries, low batch density, and rejected outputs all reduce the share of paid capacity that creates value.

Cloud purchasing models shift different risks to the customer. AWS distinguishes on-demand instances, Savings Plans, Spot Instances, Capacity Reservations, and Capacity Blocks. Capacity Blocks are priced dynamically and paid upfront; Savings Plans and Reserved Instances do not apply to them. ([AWS, EC2 purchasing options](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-purchasing-options.html); [AWS, Capacity Blocks pricing and billing](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/capacity-blocks-pricing-billing.html)) Google likewise offers reservations, committed-use discounts, and interruptible Spot VMs, noting that Spot VMs may be preempted at any time. ([Google Cloud, GPU pricing](https://cloud.google.com/products/compute/gpus-pricing); [Google Cloud, Spot VMs](https://cloud.google.com/compute/docs/instances/spot))

Hardware generation matters through system throughput, not model number. NVIDIA describes its data-center platforms as combinations of GPUs, CPUs, networking, interconnects, systems, and software. Its company-reported performance claims compare tokens per second and token cost across generations, which is the right economic shape even though buyers should reproduce benchmarks on their own workloads. ([NVIDIA 2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm))

## Why this matters to founders

### It can determine whether gross margin scales

AI revenue can grow while margin falls if customers use longer contexts, higher-quality models, more retries, or low-density real-time workloads. A per-seat price is especially exposed when usage is unbounded.

### Capacity is both a cost and a product promise

A reservation may look expensive at average load but be necessary for latency, regional availability, or a contractual service level. Conversely, buying scarce capacity too early converts a variable experiment into a fixed burn obligation.

### Optimization choices affect product quality

Batching, quantization, smaller-model routing, caching, and output limits can improve throughput. They can also reduce accuracy, increase latency, or change the failure distribution. Measure accepted outcomes, not benchmark tokens alone.

### The story appears in fundraising

Investors will ask whether margin improvement comes from durable engineering, contracted rates, higher utilization, a temporary cloud credit, or optimistic allocation. A capacity model makes that bridge auditable.

## The key framework: capacity-to-outcome economics

Start with paid capacity:

`available accelerator-hours = accelerator count x hours in period`

Then separate utilization:

`productive accelerator-hours = available hours x scheduled utilization x runtime success rate`

Useful output is:

`accepted output = productive hours x throughput per accelerator-hour x acceptance rate`

All-in compute cost should include the resources needed to deliver the workload:

`all-in cost = accelerator charges + host CPU/RAM + storage + networking + orchestration + observability + directly attributable operations`

Finally:

`cost per accepted unit = all-in cost / accepted output`

Do not combine scheduled utilization and runtime success into one unexplained percentage. A scheduling problem requires different action from a model-failure problem.

### Reservation break-even

If ancillary costs are the same under both options:

`break-even utilization = reserved capacity cost / (available hours x on-demand rate)`

Below that point, on-demand is cheaper on a simple cost basis. Above it, reservation is cheaper. The decision still needs a value for supply assurance, interruption, and engineering complexity.

### Portfolio workloads

Classify work before buying:

- **steady and latency-sensitive:** reservation or committed capacity;
- **bursty and customer-facing:** on-demand, possibly with a reserved floor;
- **checkpointable batch work:** spot or spare capacity;
- **rare experiments:** on-demand; and
- **training runs:** time-bounded reservations or capacity blocks when schedule certainty matters.

## Worked example

An AI company considers reserving eight accelerators for a month. There are `8 x 730 = 5,840` available accelerator-hours.

Its illustrative reserved rate is `$10` per accelerator-hour, so accelerator cost is `$58,400`. Host compute, storage, networking, and observability add `$14,600`. Total monthly cost is `$73,000`.

At 65% productive utilization:

`productive hours = 5,840 x 65% = 3,796`

The workload produces 1.8 million accepted tokens per productive accelerator-hour:

`accepted tokens = 3,796 x 1.8 million = 6.8328 billion`

`cost per million accepted tokens = $73,000 / 6,832.8 = $10.68`

At 35% productive utilization, accepted output falls to 3.6792 billion tokens and unit cost rises to `$19.84` per million. Nothing about the hardware price changed; utilization almost doubled the unit cost.

Now compare an on-demand rate of `$17` per accelerator-hour. Assuming the same `$14,600` ancillary cost, reservation break-even is:

`$58,400 / (5,840 x $17) = 58.8%`

At 65% utilization, on-demand cost would be:

`3,796 x $17 + $14,600 = $79,132`

Reservation saves `$6,132`. At 35%, on-demand would cost `$49,348`, so the reservation wastes `$23,652` relative to the flexible option.

This is not yet a buying decision. If on-demand capacity cannot be obtained during peak demand, the lost revenue and SLA risk may justify reservation below the arithmetic break-even. The model should show that as an explicit risk value, not bury it in the rate.

## Common mistakes and misinterpretations

- **Treating list price as all-in cost.** CPU, memory, storage, network, idle time, and operations matter.

- **Using GPU utilization as productive utilization.** A device can be busy on failed or low-value work.

- **Comparing hardware on peak specifications.** Production throughput depends on model, precision, sequence length, batch size, interconnect, and software.

- **Assuming a reservation is always cheaper.** Idle committed hours are expensive.

## When this breaks

The simple model weakens when workloads share caches, batch across customers, use heterogeneous accelerators, or combine inference with search, storage, and human review. Use job-level telemetry and an explicit allocation rule.

Throughput also ceases to be a useful denominator when quality changes. A cheaper stack that produces more rejected answers has not improved economics. Define an acceptance metric with product and risk owners.

Finally, supply and architecture can change faster than a long commitment. New hardware, model compression, provider price changes, or demand migration can strand capacity. Run downside cases for 35%, 60%, and 85% utilization and include the cost of exiting or repurposing a commitment.

## Related concepts

- [Inference vs. Training Costs](/wiki/ai-economics/inference-vs-training-costs): separate recurring delivery cost from model-development investment.
- [Token Economics and Metering](/wiki/ai-economics/token-economics): attribute compute consumption to customers and tasks.
- [AI-as-a-Service](/wiki/ai-economics/ai-as-a-service): connect capacity to packaging and service levels.
- [Usage-Based Pricing](/wiki/pricing/models-and-metering/usage-based-pricing): charge for a controllable unit of consumption.
- [Pricing Metric and Value Metric](/wiki/pricing/models-and-metering/pricing-metric-value-metric): avoid exposing a technical input as the wrong customer meter.
- [Hardware-as-a-Service](/wiki/business-models/hardware-as-a-service): compare capacity ownership and service economics.

## Sources

- [NVIDIA, 2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm)
- [AWS, EC2 purchasing options](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-purchasing-options.html)
- [AWS, Capacity Blocks pricing](https://aws.amazon.com/ec2/capacityblocks/pricing/)
- [AWS, Capacity Blocks pricing and billing](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/capacity-blocks-pricing-billing.html)
- [Google Cloud, GPU pricing](https://cloud.google.com/products/compute/gpus-pricing)
- [Google Cloud, Spot VMs](https://cloud.google.com/compute/docs/instances/spot)

---

# Recommended internal links

Link to Inference vs. Training Costs, Token Economics and Metering, AI-as-a-Service, Usage-Based Pricing, Pricing Metric and Value Metric, and Hardware-as-a-Service.

# Short source list

NVIDIA's 2026 Form 10-K; AWS EC2 purchasing and Capacity Blocks documentation; Google Cloud GPU pricing and Spot VM documentation.
