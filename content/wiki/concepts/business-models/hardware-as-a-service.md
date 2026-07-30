---
title: "Hardware-as-a-Service: Servitization, Pricing, and Unit Economics"
metaTitle: "Hardware-as-a-Service: Founder Guide"
metaDescription: "Learn how to price and run Hardware-as-a-Service, model device cash flow and risk, and know when servitization creates value or destroys cash."
oneLiner: "Hardware-as-a-Service gives customers continuing access to a device and its supporting software and service for a recurring or usage-linked fee, while the provider keeps lifecycle responsibility and usually finances part of the deployment."
prereqs: ["Subscription Model", "Pricing Metric (Value Metric)", "Managed Services"]
tags: ["hardware as a service", "HaaS", "servitization", "equipment as a service", "device as a service", "recurring revenue", "unit economics", "working capital", "outcome-based pricing"]
readingTime: 15
lastUpdated: "2026-07-28"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/business-models/hardware-as-a-service"
status: "published"
publishedAt: "2026-07-30"
---

<!--
Forward-links to pages that do not yet exist (verify before publishing or convert to plain text):
- /wiki/unit-economics/gross-margin (Gross Margin)
- /wiki/unit-economics/customer-acquisition-cost (Customer Acquisition Cost)
- /wiki/economics-and-metrics/recurring-revenue-arr (Recurring Revenue and ARR)
-->

## Snapshot (TL;DR)

**What it is:** Hardware-as-a-Service (HaaS) bundles access to a physical device with continuing software, connectivity, maintenance, monitoring, replacement, or operational support. The customer pays over time or by usage instead of buying a finished asset upfront. The provider retains enough of the device lifecycle that hardware performance affects the provider's future revenue and costs.

**What servitization means:** Servitization is the broader shift from selling a product once to selling a product-service system, availability, or outcome across the product's life. HaaS is one version of it; an equipment maker can also servitize through maintenance plans, uptime guarantees, pay-per-use, or outcome contracts without using the HaaS label.

**What it is not:** Monthly billing alone does not create HaaS. A financed hardware sale, a device sold alongside a separate software licence, and a conventional equipment lease all generate installments. The economic distinction is who funds the asset, who controls it, who bears failure and residual-value risk, what continuing service is promised, and how payment relates to access, use, availability, or results.

**Core cash-flow test:**

`Unit NPV = upfront cash - deployment cash - CAC + PV of expected operating contribution + PV of net residual value`

Model this by activation cohort and month. Do not approve a plan merely because recurring revenue exceeds monthly cloud and support cost. The provider paid for the device, installation, sales effort, inventory, and replacements long before collecting enough cash to recover them.

**Founder rule:** The contract term, expected active life, and recoverable asset life must all exceed the all-in cash payback period with room for failure, churn, default, and redeployment delay. If the base case works only when every device lasts, every customer pays, and every returned unit resells, it does not work.

## What exactly is Hardware-as-a-Service?

**Hardware-as-a-Service** is a business model in which a provider supplies continuing access to a physical device as part of an integrated recurring service. The offer usually includes embedded firmware, cloud software, connectivity, monitoring, maintenance, support, replacement, upgrades, or logistics. Pricing may be per active device, per site, per period, per unit of use, per unit of output, or a hybrid.

The useful boundary is not the label on the invoice. A HaaS provider normally retains three forms of responsibility:

1. **Economic responsibility:** the provider funds, or defers recovery of, hardware and deployment cost.
2. **Operational responsibility:** the provider must keep the device and supporting service usable, secure, and supported.
3. **Lifecycle responsibility:** returns, replacement, refresh, recovery, refurbishment, and end-of-life all affect the model.

**Servitization** is the wider concept. The 1988 article that named the shift described manufacturers adding value by adding services, then moving from selling the asset toward selling access, availability, use, or an outcome. Connected devices make that shift easier to meter and operate — and add cloud, privacy, data-access, and cybersecurity obligations that did not exist in 1988.

### HaaS versus adjacent models

| Model | Customer principally buys | Who funds the device initially? | Provider's continuing risk | Typical metric |
| --- | --- | --- | --- | --- |
| Hardware sale | Ownership of a finished asset | Customer | Warranty and any separate support | Units sold |
| Financed sale | Ownership, paid over time | Lender, vendor, or customer | Credit risk; limited product risk after warranty | Installments |
| Equipment lease | Right to control an identified asset for a period | Lessor | Credit and residual-value risk | Asset per month |
| SaaS plus purchased device | Software access; hardware sold separately | Customer | Software uptime and support | Account, seat, or usage |
| Hardware-as-a-Service | Integrated device access plus continuing service | Provider or financing partner | Device, service, support, failure, often residual | Active device, site, usage, hybrid |
| Managed service | Provider operation of a defined customer function | Depends on scope | Labor, process, and service-level risk | Managed unit or retainer |
| Outcome-as-a-Service | A verified operational result | Usually provider or partner | Performance and attribution risk | Output, uptime, saving, result |

These overlap. An agreement marketed as HaaS may be a lease for accounting purposes: under IFRS 16 the test is whether the customer controls the use of an identified asset for a period in exchange for consideration, and substantive supplier substitution rights can change that conclusion. The commercial name does not decide the accounting, and revenue recognition, sales tax, property tax, insurance, and balance-sheet treatment all depend on facts and jurisdiction.

## Why does HaaS matter to founders?

### It removes the buyer's upfront adoption barrier

A customer may value the device but resist a capital purchase, an uncertain payback, installation work, maintenance staffing, or obsolescence risk. A recurring offer converts a large purchase decision into an operating commitment and bundles deployment into one accountable service.

That can shorten the path to a pilot and widen the addressable market. It can also lengthen security, procurement, and accounting review, because the provider stays embedded in the customer's operations. A low upfront price moves the capital burden to the provider; it does not make the burden disappear.

### It can create a continuing value and data loop

Connected devices produce operating data that improves maintenance, workflow, safety, or product performance. The provider observes failures, ships software updates, refines service intervals, and expands applications without replacing the asset. This supports retention only when the data produces continuing customer value.

Samsara is the clearest public example of an integrated device-service model: a platform subscription bundles IoT data collection from a gateway, camera, or sensor with cellular connectivity, cloud applications and APIs, support, and warranty coverage, priced generally per asset and per application on multi-year initial terms. In fiscal 2026 it reported $1.62 billion of revenue and ended the year with $1.89 billion of ARR.

The lesson is not that every HaaS company should copy those terms. It is that a repeatable unit, an integrated product, continuing value, and contract duration have to work together. A device that unlocks a one-time job does not justify a recurring model.

### Servitization can align price with uptime or output

At the advanced end, a provider stops charging for possession of equipment and charges for availability or productive use. Rolls-Royce's TotalCare transfers engine time-on-wing and maintenance-cost risk to Rolls-Royce and charges dollars per engine flying hour. The customer gets predictable operating cost; the provider earns when the engine performs.

That alignment is powerful because the provider is often best placed to improve reliability. It also transfers variance. If the provider promises an outcome affected by customer misuse, site conditions, input quality, or third parties it cannot control, the contract becomes an uncapped insurance policy.

### Recurring revenue can hide a financing business

Hardware is paid for before or soon after deployment; service revenue arrives over years. Fast bookings growth therefore consumes cash. Inventory, non-cancelable component orders, freight, installation, activation delay, receivables, replacements, and device recovery all sit between a signed contract and cash payback.

Samsara's balance sheet makes the burden visible: at 31 January 2026 it carried $48.2 million of inventories and $440.1 million of current and non-current connected-device costs — roughly 27% of a full year's revenue tied up in devices already in the field. An early-stage founder should forecast two businesses at once: the **customer economics** of recurring value, retention, and expansion, and the **asset economics** of procurement, deployment, failure, recovery, and financing.

### Lifecycle obligations continue long after the sale

Connected hardware is not finished when it ships. NIST's IR 8259 Revision 1, published 20 April 2026, says manufacturers should identify customer cybersecurity needs and plan cybersecurity capabilities, maintenance, support, and end-of-life communication *before* products are sold. Market rules are moving the same way: the EU Data Act has applied since 12 September 2025 and gives users of connected products access to raw and pre-processed data generated through their use, including for rented or leased products. The EU Cyber Resilience Act's vulnerability and severe-incident reporting duties begin 11 September 2026, with its main obligations applying from 11 December 2027.

Support period, patchability, data portability, and end-of-life communication are product-cost inputs, not fine print added after launch.

## The device-service flywheel: six decisions

A weak link invalidates the whole model.

**1. Outcome — what recurring job is the customer buying?** Start with the operating job, not the device. "A sensor for $165 per month" is weak; "continuous temperature evidence and alerts for each cold-storage room" is a job; "verified temperature compliance during covered operating hours" is stronger still, but only when the provider controls the drivers. State the next-best alternative — buy equipment, rent it, hire people, run a manual process, or accept the loss — and quantify the avoided downtime, labor, waste, risk, or capital.

**2. Unit — what activates, bills, and deactivates?** Define one auditable commercial unit that works in five systems: the contract identifies it, operations can provision it, telemetry can measure it, billing can reconcile it, and the customer can audit it. Avoid charging per shipped device when value starts only at activation. Separate ordered, shipped, installed, connected, active, billable, suspended, returned, refurbishing, redeployed, lost, and retired states.

**3. Promise — which obligations are bundled?** Write it as a service catalog: device specification and approved environment; installation and customer prerequisites; connectivity, cloud, data retention, and APIs; support hours and response targets; maintenance, repair, and replacement; uptime measurement and exclusions; firmware and security-update policy; refresh eligibility; title, loss, damage, and insurance; and return, data deletion, and end-of-life process. Product architecture, contract promises, and accounting cannot be designed independently — Samsara, for instance, treats its platform and device access as one combined performance obligation recognized over the subscription period.

**4. Risk — who controls each source of variance?** Build a risk register before pricing.

| Risk | Observable driver | Contract or operating control |
| --- | --- | --- |
| Early churn or non-renewal | Active life by cohort | Minimum term, deployment fee, buyout, recoverable device |
| Device failure | Failures per 1,000 device-months | Design improvement, burn-in, reserve, repair network |
| Loss, theft, or damage | Non-return and damage rate | Asset tracking, customer duty, deductible, insurance |
| Connectivity or cloud spike | Cost per active unit | Multi-carrier design, allowance, overage, fair-use term |
| Installation variance | Hours, truck rolls, site type | Certified site, standard install, paid exceptions |
| Outcome shortfall | Baseline and excluded causes | Attribution rule, customer duties, cap, service credits |
| Residual-value shortfall | Recovery and redeploy yield | Conservative residual, modular design, secondary channel |

Keep catastrophic and unbounded risk out of a flat fee. A service-credit cap is not a substitute for product safety, but it stops a routine SLA miss from becoming unlimited commercial liability.

**5. Cash — does each activation earn back all cash before risk catches up?** Build monthly cash flow by activation cohort, not one blended annual margin:

`Unit NPV = U - D - CAC + Σ[S_t × (P_t - V_t) - F_t] / (1 + r_m)^t + S_T × R_T / (1 + r_m)^T`

where `U` is upfront cash collected, `D` is landed device plus provisioning, freight, and installation cash, `CAC` is acquisition cash for the activation, `S_t` is the probability the unit is still active and paying in month `t`, `P_t` is recurring and usage revenue, `V_t` is direct cost while active, `F_t` is cost that does not scale cleanly with activity (repairs, truck rolls, loss, credits, storage), `R_T` is recoverable value net of reverse logistics and refurbishment, and `r_m` is the monthly risk-adjusted discount rate.

Run it over distributions, not averages. Device failure, churn, and field-service cost are skewed: a small tail of bad installations can consume the apparent margin from the median device. Track three views and never silently substitute one for another — **cash contribution** (revenue less direct cash cost while active), **economic contribution** (cash contribution less device consumption and expected lifecycle cost), and **accounting gross margin** (revenue and cost under the applicable policy).

**6. Loop — can operations improve reliability, recovery, and value?** Servitization is most defensible when lifecycle responsibility creates learning. Rolls-Royce uses engine-health monitoring and fleet-wide experience to plan maintenance while a fixed fee per flying hour rewards engine performance. For a startup the loop is simpler: fewer truck rolls, longer battery life, faster remote diagnosis, a common replacement part, higher first-time install success, reliable redeployment. If field data cannot change cost or value, the provider has taken lifecycle risk without gaining a learning advantage.

## Pricing and packaging choices

| Structure | Works when | Main risk | Guardrail |
| --- | --- | --- | --- |
| Fixed fee per active device | Device and service cost are predictable | Heavy users and difficult sites consume the pool | Define activation, environment, allowance, paid exceptions |
| Base fee plus usage | A standing service has value and usage drives cost | Customer cannot forecast the bill | Visible meter, alerts, included usage, caps, reconciliation |
| Per site or fleet tier | Shared gateway or install creates site economics | Large sites become underpriced | Bound device count, workload, and complexity per tier |
| Minimum commitment plus overage | Provider must fund capacity and inventory | Customer resists take-or-pay | Tie the minimum to reserved assets or service readiness |
| Outcome or uptime fee | Provider can measure and materially control the result | Attribution dispute and tail risk | Baseline, exclusions, customer duties, verification, cap |
| Upfront deployment plus recurring service | Installation and hardware cash burden are material | Higher buying friction | Show the fee covers real deployment work, not a setup tax |

Use [value-based pricing](/wiki/pricing/foundations/value-based-pricing) to find the customer's economic ceiling, then use device-service NPV to find the provider's floor. A competitive monthly price below that floor is evidence to redesign hardware, scope, term, financing, or segment — not evidence that lifecycle costs can be ignored.

## Worked example: 100 monitoring devices

An industrial-monitoring device with cloud analytics and replacement coverage, on a 36-month minimum term. All figures are hypothetical.

**Per activated device — upfront cash.** Activation fee collected $250; device manufacturing cost $900; freight and provisioning $70; standard installation $130; allocated CAC $300.

`Net deployment cash outlay = $900 + $70 + $130 + $300 - $250 = $1,150`

**Monthly economics while active.** Subscription revenue $165; connectivity and cloud $15; routine support and field-service reserve $12; warranty and replacement reserve $8; billing, insurance, and fleet admin $5.

`Direct operating cash cost = $40`
`Monthly cash contribution = $165 - $40 = $125`
`Cash contribution margin before device recovery = $125 / $165 = 75.8%`

**Cash payback.**

`$1,150 / $125 = 9.2 months`

For 100 activations the provider needs **$115,000 of net deployment cash** before shared headcount, safety stock, receivable timing, taxes, or manufacturing deposits.

Assume the unit stays active all 36 months, a 12% annual discount rate expressed as an equivalent monthly rate of about 0.949%, and $100 of net residual value after recovery and refurbishment:

`Undiscounted unit cash = -$1,150 + (36 × $125) + $100 = $3,450`
`Unit NPV ≈ $2,718`
`100-device cohort NPV ≈ $271,800`

Two caveats before that number goes in a deck. The cohort figure assumes 100 simultaneous activations with no survival decay — real cohorts churn, and `S_t` belongs in the model. And the 75.8% cash contribution margin is not an accounting gross margin; it treats device consumption as free. Spreading the $1,100 landed-and-installed cost over the 36-month contract gives monthly device cost of `$1,100 / 36 = $30.56` and an economic contribution margin of:

`($165 - $40 - $30.56) / $165 = 57.2%`

**Downside test.** Now let competitive pressure cut the monthly price to $135, direct operating cash cost rise to $60, the customer exit after 18 months, and recovery produce a $100 net exit cost rather than value. Monthly cash contribution falls to $75, and at the same discount rate:

`Downside unit NPV ≈ $1`

The entire risk-adjusted return has disappeared. One extra truck roll, payment delay, lost unit, or failed recovery makes the cohort negative. The conclusion is not "raise price" by default — there are six levers: collect more deployment cash upfront, lengthen the minimum term or add a termination buyout, lower device and installation cost, lower recurring service and failure cost, improve recovery and redeployment yield, or move to a segment with greater measurable value.

## Key Facts

- **Device-heavy models tie up real capital.** At 31 January 2026 Samsara carried **$48.2 million of inventories and $440.1 million of current and non-current connected-device costs** — about 27% of its $1.62 billion fiscal-2026 revenue sitting in deployed and undeployed hardware. [Samsara Q4 FY2026 results](https://www.sec.gov/Archives/edgar/data/1642896/000162828026015170/samsaraepr-q42026.htm)
- **Integrated device-service margins can still be strong at scale.** Samsara's **GAAP gross margin was 77% in fiscal 2026**, up from 76% in fiscal 2025, on $1.62 billion of revenue and $1.89 billion of ending ARR. That reflects its scale and architecture, not a default HaaS benchmark. [Samsara FY2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/1642896/000162828026018167/iot-20260131.htm)
- **Pre-market cybersecurity planning is now explicit guidance.** **NIST IR 8259 Rev. 1, published 20 April 2026**, tells IoT manufacturers to plan cybersecurity capabilities, maintenance, support, and end-of-life communication before products are sold. [NIST IR 8259r1](https://csrc.nist.gov/pubs/ir/8259/r1/final)
- **Connected-product data is not automatically the provider's.** The **EU Data Act has applied since 12 September 2025**, giving users of connected products access to raw and pre-processed usage data — including for rented or leased products. [European Commission, Data Act explained](https://digital-strategy.ec.europa.eu/en/factpages/data-act-explained)
- **Security duties arrive on a fixed clock.** The **EU Cyber Resilience Act's reporting obligations apply from 11 September 2026** and its main obligations from 11 December 2027. [European Commission, CRA summary](https://digital-strategy.ec.europa.eu/en/policies/cra-summary)

## Common mistakes and misinterpretations

### "The hardware is free"

It is not free; its recovery is deferred. Put landed device cost, installation, replacements, and expected unrecovered value into the cohort model even when marketing says "$0 upfront."

### Treating all contracted payments as ARR

One-time installation, freight, professional services, pass-through usage, financing charges, and non-recurring replacement fees are not recurring revenue. Define ARR consistently and disclose contracted backlog, billings, and cash collections separately.

### Using SaaS gross-margin assumptions

Direct cost may include device amortization, cloud, cellular service, support, supply-chain staff, warranty, fulfilment, obsolete inventory, and field service. Benchmarks from a company at scale do not transfer to a startup with a different device architecture and failure rate.

### Setting the term shorter than realistic payback

An average payback of 14 months does not fit a cancellable 12-month contract. Payback must survive discounts, activation delay, failure, and early exits — not just the average unit.

### Assuming returned devices equal residual value

A unit has value only after recovery, shipping, inspection, cleaning, repair, data wiping, recertification, storage, matching to a new customer, and redeployment. Track realized net cash and time-to-redeploy by product revision, and do not book optimistic resale value as current margin.

## When this breaks

### The customer need is not recurring

If value is delivered once and continuing service adds little, customers treat the fee as financing or a subscription tax. Sell the device, charge separately for occasional service, or use a project model.

### Payback depends on a contract customers will not sign

A three-year payback paired with a monthly cancellation option transfers nearly all risk to the provider. If customers refuse a term, deployment fee, deposit, or buyout, the underlying value may be too uncertain — or the segment may not trust the provider yet.

### The company cannot fund successful growth

Even positive-NPV cohorts fail when cash arrives too slowly. A surge in activations can exhaust working capital before mature cohorts fund new ones. Growth must be constrained, prepaid, vendor-financed, customer-financed, or matched with capital whose term matches the assets.

### Reliability variance overwhelms the average

Physical systems carry location, weather, installation, user, carrier, and component variance. If a small number of difficult deployments need repeated truck rolls, portfolio contribution collapses. Segment or exclude environments the team cannot price.

### The contract is legally or operationally a different model

An identified asset controlled by the customer may be a lease; an ownership transfer may be a sale; a performance promise may create insurance-like exposure. Tax, accounting, licensing, safety, and sector rules can change the economics. The HaaS label does not override substance.

## Frequently asked questions

**Q:** What actually distinguishes HaaS from an equipment lease?

**A:** Continuing operational responsibility. A lessor supplies an asset and bears credit and residual risk; a HaaS provider also owes uptime, updates, support, replacement, and often data services, so device performance changes its own future revenue and cost. Note that the accounting may still classify the arrangement as a lease regardless of how it is marketed.

**Q:** How long should the minimum term be?

**A:** Longer than risk-adjusted cash payback, with margin for failure and early exit. If payback is nine months on the base case but fourteen under stress, a twelve-month cancellable contract is not safe. Where customers resist a term, recover more cash upfront through deployment or activation fees instead.

**Q:** Can I report HaaS revenue as ARR?

**A:** Only the genuinely recurring service component, and only with the one-time and pass-through elements disclosed separately. Installation, freight, professional services, and financing charges are not recurring. Investors in device businesses will check this quickly, so define it before they do.

**Q:** Should I promise an outcome rather than availability?

**A:** Not until you can measure the result, attribute it, and materially control its drivers. Start with an access or availability promise, collect evidence, then move toward outcomes with defined baselines, exclusions, customer duties, and caps. Outcome contracts break worst when one regional event hits many contracts at once.

**Q:** How much residual value should I assume?

**A:** Less than the finance model wants. Count only value realized in cash after reverse logistics, refurbishment, data wiping, and redeployment delay, measured by product revision. Component discontinuation, network sunsets, and new security requirements can erase residual value before payback.

## Related concepts

- [Subscription Model](/wiki/pricing/models-and-metering/subscription-model): recurring access, term design, retention, and billing cadence.
- [Pricing Metric and Value Metric](/wiki/pricing/models-and-metering/pricing-metric-value-metric): decide whether price follows devices, sites, usage, uptime, or output.
- [Hybrid Pricing](/wiki/pricing/models-and-metering/hybrid-pricing): combine a base device-service fee with measured usage or overage.
- [Usage-Based Pricing](/wiki/pricing/models-and-metering/usage-based-pricing): design auditable consumption meters and manage variable revenue.
- [Outcome and Performance-Based Pricing](/wiki/pricing/models-and-metering/outcome-performance-based-pricing): structure attribution and risk sharing before promising results.
- [Managed Services](/wiki/business-models/managed-services): distinguish device lifecycle responsibility from operating a customer function.
- [Everything-as-a-Service (XaaS)](/wiki/business-models/everything-as-a-service): place HaaS within the wider as-a-service family.
- [API-as-a-Product](/wiki/business-models/api-as-a-product): device APIs, integrations, metering, and external developer contracts.
- [Value-Based Pricing](/wiki/pricing/foundations/value-based-pricing): quantify avoided cost rather than pricing from device cost alone.
- **Bootstrapping vs. Venture Capital:** match asset intensity and growth cash needs to financing strategy.

## Sources

1. [Samsara Inc., Fiscal 2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/1642896/000162828026018167/iot-20260131.htm)
2. [Samsara Inc., Fourth Quarter and Full Fiscal Year 2026 Financial Results (March 5, 2026)](https://www.sec.gov/Archives/edgar/data/1642896/000162828026015170/samsaraepr-q42026.htm)
3. [Rolls-Royce, TotalCare](https://www.rolls-royce.com/products-and-services/civil-aerospace/services/totalcare.aspx)
4. [Rolls-Royce, TotalCare as a circular business model](https://www.rolls-royce.com/media/our-stories/discover/2017/totalcare.aspx)
5. [NIST IR 8259 Rev. 1, Foundational Cybersecurity Activities for IoT Product Manufacturers (April 2026)](https://csrc.nist.gov/pubs/ir/8259/r1/final)
6. [NIST, IoT Device Cybersecurity Capability Core Baseline and technical catalog](https://pages.nist.gov/IoT-Device-Cybersecurity-Requirement-Catalogs/technical/)
7. [Regulation (EU) 2023/2854 (Data Act)](https://eur-lex.europa.eu/eli/reg/2023/2854/oj?locale=en) and [European Commission, Data Act explained](https://digital-strategy.ec.europa.eu/en/factpages/data-act-explained)
8. [Regulation (EU) 2024/2847 (Cyber Resilience Act)](https://eur-lex.europa.eu/eli/reg/2024/2847/oj) and [European Commission, CRA summary](https://digital-strategy.ec.europa.eu/en/policies/cra-summary)
9. [IFRS Interpretations Committee, Definition of a Lease — Substitution Rights (IFRS 16)](https://www.ifrs.org/projects/completed-projects/2023/definition-of-a-lease-substitution-rights-ifrs-16/tentative-agenda-decision-and-comment-letters/)
10. [Vandermerwe, S. and Rada, J., "Servitization of Business: Adding Value by Adding Services," *European Management Journal* 6(4), 1988](https://doi.org/10.1016/0263-2373%2888%2990033-3)

---

*This page is an educational and operating explanation, not accounting, legal, or tax advice. Lease classification, revenue recognition, product-safety duties, and data and cybersecurity obligations vary by jurisdiction and by the facts of each contract. Have qualified advisers review material agreements before you standardize them.*
