# Editorial handoff

**Scheduled concept:** Hardware-as-a-Service / Servitization  
**Calendar date:** 2026-07-26  
**Priority / phase:** 15 / P1  
**Proposed page title:** Hardware-as-a-Service: Servitization, Pricing, and Unit Economics  
**Recommended URL:** `/wiki/business-models/hardware-as-a-service`  
**Primary keyword:** hardware as a service  
**Search intent:** Practical informational and commercial investigation. The reader wants to understand how Hardware-as-a-Service differs from a hardware sale, lease, SaaS subscription, and managed service; how to price the bundle; how to model deployed-device cash flow, maintenance, residual value, and working capital; what investors examine; and when the model becomes uneconomic.  
**Secondary keywords:** HaaS business model, hardware subscription model, servitization, equipment as a service, device as a service, product-service system, hardware recurring revenue, HaaS unit economics

**Suggested meta title:** Hardware-as-a-Service: Founder Guide

**Suggested meta description:** Learn how to price and run Hardware-as-a-Service, model device cash flow and risk, and know when servitization creates value or destroys cash.

---

# Complete wiki draft

---
title: "Hardware-as-a-Service: Servitization, Pricing, and Unit Economics"
metaTitle: "Hardware-as-a-Service: Founder Guide"
metaDescription: "Learn how to price and run Hardware-as-a-Service, model device cash flow and risk, and know when servitization creates value or destroys cash."
oneLiner: "Hardware-as-a-Service gives customers continuing access to a physical device and its supporting software, maintenance, connectivity, or operations for a recurring or usage-linked fee, while the provider retains meaningful lifecycle responsibility and usually finances part of the deployment."
prereqs: ["Subscription Model", "Pricing Metric (Value Metric)", "Managed Services"]
tags: ["hardware as a service", "HaaS", "servitization", "equipment as a service", "device as a service", "recurring revenue", "unit economics", "working capital", "outcome-based pricing"]
readingTime: 16
lastUpdated: "2026-07-26"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/business-models/hardware-as-a-service"
---

<!--
Forward-links to pages that do not yet exist (verify before publishing or convert to plain text):
- /wiki/business-models/api-as-a-product (API-as-a-Product)
- /wiki/unit-economics/gross-margin (Gross Margin)
- /wiki/unit-economics/customer-acquisition-cost (Customer Acquisition Cost)
- /wiki/economics-and-metrics/recurring-revenue-arr (Recurring Revenue and ARR)
-->

## Snapshot (TL;DR)

**What it is:** Hardware-as-a-Service (HaaS) bundles access to a physical device with continuing software, connectivity, maintenance, monitoring, replacement, or operational support. The customer pays over time or by usage instead of buying only a finished asset upfront. The provider remains responsible for enough of the device lifecycle that hardware performance affects the provider's future revenue and costs.

**What servitization means:** Servitization is the broader shift from selling a product once to selling a product-service system, availability, or outcome across the product's life. HaaS is one version of servitization; an equipment maker can also servitize through maintenance plans, uptime guarantees, pay-per-use, or outcome contracts without using the HaaS label.

**What it is not:** Monthly billing alone does not create HaaS. A financed hardware sale, a device sold with a separate software license, and a conventional equipment lease may all generate installments or recurring fees. The economic distinction is who funds the asset, who controls it, who bears failure and residual-value risk, what continuing service is promised, and how payment relates to access, use, availability, or results.

**Core cash-flow test:**

`Unit NPV = upfront cash - deployment cash - CAC + PV of expected operating contribution + PV of net residual value`

Model this by activation cohort and month. Do not approve a plan merely because recurring revenue exceeds monthly cloud and support cost. The provider may have paid for the device, installation, sales effort, inventory, replacements, and financing long before collecting enough cash to recover them.

**Founder rule:** The contract term, expected active life, and recoverable asset life must exceed the all-in cash payback period with room for failure, churn, default, and redeployment delay. If the base case only works when every device lasts, every customer pays, and every returned unit has resale value, it does not work.

## Clear definition

**Hardware-as-a-Service** is a business model in which a provider supplies continuing access to a physical device as part of an integrated recurring service. The offer often includes embedded firmware, cloud software, data, connectivity, monitoring, maintenance, support, replacement, upgrades, or logistics. Pricing may be per active device, per site, per period, per unit of use, per unit of output, or a hybrid.

The useful boundary is not the label on the invoice. A HaaS provider normally retains at least three forms of responsibility:

1. **Economic responsibility:** the provider funds or defers recovery of some hardware and deployment cost.
2. **Operational responsibility:** the provider must keep the device and supporting service usable, secure, and supported.
3. **Lifecycle responsibility:** returns, replacement, refresh, recovery, refurbishment, recycling, or end-of-life support affect the model.

**Servitization** is broader. The term describes a manufacturer or product company adding services and know-how around a product, then potentially moving from selling the asset to selling access, availability, use, or an outcome. The original 1988 article that named the shift described companies adding value by adding services; current connected devices make the shift easier to meter and operate, but they also add cloud, privacy, data-access, and cybersecurity obligations. ([Vandermerwe and Rada, 1988](https://doi.org/10.1016/0263-2373%2888%2990033-3))

### HaaS versus adjacent models

| Model | Customer principally buys | Who usually funds the device initially? | Provider's continuing risk | Typical metric |
| --- | --- | --- | --- | --- |
| Hardware sale | Ownership of a finished asset | Customer | Warranty and any separate support | Units sold |
| Financed sale | Ownership, paid over time | Lender, vendor, or customer | Credit risk; limited product risk after warranty | Installments |
| Equipment lease | Right to control an identified asset for a period | Lessor | Credit and residual-value risk; maintenance depends on contract | Asset per month |
| SaaS plus purchased device | Software access; hardware is a separate sale | Customer | Software uptime and support; limited hardware exposure | Account, seat, or usage |
| Hardware-as-a-Service | Integrated device access plus continuing service | Provider or financing partner | Device, service, support, failure, and often residual risk | Active device, site, usage, or hybrid |
| Managed service | Provider operation of a defined customer function | Depends on scope | Labor, process, service-level, and delivery risk | Managed unit, retainer, or work volume |
| Outcome-as-a-Service | Verified operational result | Usually provider or partner | Performance and attribution risk, sometimes including hardware | Output, uptime, saving, or result |

These categories can overlap. An agreement marketed as HaaS may contain a lease for accounting purposes. Under IFRS 16, the question is whether the customer controls the use of an identified asset for a period in exchange for consideration; substantive supplier substitution rights can change that conclusion. The commercial name does not decide the accounting. ([IFRS Interpretations Committee, definition of a lease](https://www.ifrs.org/projects/completed-projects/2023/definition-of-a-lease-substitution-rights-ifrs-16/tentative-agenda-decision-and-comment-letters/)) Revenue recognition, sales tax, property tax, insurance, and balance-sheet treatment depend on facts and jurisdiction, so founders should involve qualified accounting and legal advisers before standardizing contracts.

## Why Hardware-as-a-Service matters to founders

### It can remove the buyer's upfront adoption barrier

A customer may value the device but resist a capital purchase, uncertain payback, installation work, maintenance staffing, or technology-obsolescence risk. A recurring offer converts a large purchase decision into an operating commitment and can bundle deployment into one accountable service.

That can shorten the path to a pilot and expand the addressable market. It can also lengthen security, procurement, and accounting review because the provider remains embedded in the customer's operations. A low upfront price reduces customer friction by moving capital burden to the provider; it does not make the burden disappear.

### It can create a continuing value and data loop

Connected devices can produce operating data that improves maintenance, workflow, safety, or product performance. The provider can observe failures, ship software updates, refine service intervals, and expand applications without replacing the entire asset. This supports retention only when the data leads to continuing customer value.

Samsara provides a current public-company example of an integrated device-service model. Its fiscal 2026 Form 10-K says a platform subscription normally includes IoT data collection from a gateway, camera, or sensor; cellular connectivity; cloud applications and APIs; support; and warranty coverage. It prices generally per asset, per application, and generated about 98% of fiscal 2025 and 2026 revenue from platform subscriptions. Initial terms typically run three to five years. ([Samsara FY2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/1642896/000162828026018167/iot-20260131.htm))

The lesson is not that every HaaS company should copy those terms. It is that a repeatable unit, integrated product, continuing value, and contract duration can work together. A device that merely unlocks a one-time job does not automatically justify a recurring model.

### Servitization can align price with uptime or output

At the advanced end, a provider stops charging mainly for possession of equipment and charges for availability or productive use. Rolls-Royce describes its TotalCare service as transferring engine time-on-wing and maintenance-cost risk to Rolls-Royce and charging dollars per engine flying hour. The customer gets more predictable operating cost; the provider earns when the engine performs. ([Rolls-Royce TotalCare](https://www.rolls-royce.com/products-and-services/civil-aerospace/services/totalcare.aspx))

That alignment is powerful because the provider may be best placed to improve reliability. It also transfers variance. If the provider promises an outcome affected by customer misuse, site conditions, input quality, regulation, or third parties it cannot control, the contract can become an uncapped insurance policy.

### Recurring revenue can hide a financing business

Hardware is paid for before, at, or soon after deployment; service revenue arrives over months or years. Fast bookings growth can therefore consume cash. Inventory, non-cancelable component orders, freight, installation, activation delay, receivables, replacements, and recovered devices all sit between a signed contract and cash payback.

Samsara's filing makes the burden visible. At January 31, 2026 it reported $48.2 million of inventory and $440.1 million of current and non-current connected-device costs. During the year it capitalized $217.2 million of connected-device costs and recorded $139.3 million of related amortization. It also says operating cash is used for inventory, connected devices, cloud, and cellular costs, and warns that too little inventory can delay revenue while excess inventory can become obsolete. ([Samsara FY2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/1642896/000162828026018167/iot-20260131.htm))

An early-stage HaaS founder should therefore forecast two businesses at once:

- the **customer economics** of recurring value, retention, and expansion; and
- the **asset economics** of procurement, deployment, recovery, failure, and financing.

### Device lifecycle obligations continue after the sale

Connected hardware is not finished when it ships. NIST's April 2026 IoT manufacturer guidance says manufacturers should identify customer cybersecurity needs and plan cybersecurity capabilities and support before products are sold. NIST's companion baseline covers device identification, configuration, data protection, interface access, secure software update, cybersecurity-state awareness, and device security. ([NIST IR 8259 Rev. 1](https://csrc.nist.gov/pubs/ir/8259/r1/final); [NIST IoT capabilities catalog](https://pages.nist.gov/IoT-Device-Cybersecurity-Requirement-Catalogs/technical/))

Market rules are moving in the same direction. The EU Data Act has applied since September 12, 2025 and gives users of connected products access to raw and pre-processed data generated through their use, including when products are rented or leased. The EU Cyber Resilience Act's main obligations apply from December 11, 2027, with vulnerability and severe-incident reporting obligations beginning September 11, 2026; its framework places lifecycle security and vulnerability-handling duties on manufacturers of products with digital elements. ([European Commission, Data Act explained](https://digital-strategy.ec.europa.eu/en/factpages/data-act-explained); [EU Cyber Resilience Act summary](https://digital-strategy.ec.europa.eu/en/policies/cra-summary))

For a founder, support period, patchability, data portability, and end-of-life communication are product-cost inputs, not fine print to add after launch.

## The Device-Service Flywheel: a practical framework

Use six linked decisions. A weak link can invalidate the entire model.

### 1. Outcome: what recurring job is the customer buying?

Start with the operating job, not the device.

- Weak: "a sensor for $165 per month."
- Stronger: "continuous temperature evidence and alerts for each cold-storage room."
- Stronger still, only when controllable: "verified temperature compliance during covered operating hours."

Identify the buyer, user, installer, IT/security owner, operations owner, and economic beneficiary. State the next-best alternative: purchase equipment, rent it, hire people, use a manual process, or accept the loss. Quantify avoided downtime, labor, waste, risk, or capital—not vague convenience.

### 2. Unit: what exactly activates, bills, and deactivates?

Define one auditable commercial unit. It may be an active device, asset, site, machine-hour, monitored shipment, completed cycle, or unit of output.

The unit must work in five systems:

1. the contract identifies it;
2. operations can provision and support it;
3. telemetry can measure it;
4. billing can reconcile it; and
5. the customer can audit it.

Avoid charging per shipped device if value starts only after installation and activation. Separate ordered, shipped, installed, connected, active, billable, suspended, returned, refurbishing, redeployed, lost, and retired states.

### 3. Promise: which hardware, software, and service obligations are bundled?

Write the promise as a service catalog:

- device specification and approved environment;
- installation and customer prerequisites;
- connectivity, cloud, data retention, APIs, and integrations;
- support hours and response targets;
- preventive maintenance, repair, and replacement;
- uptime or performance measurement and exclusions;
- firmware and security-update policy;
- refresh eligibility and technology substitutions;
- title, risk of loss, damage, theft, and insurance;
- return, removal, data deletion, refurbishment, and end-of-life process.

Samsara concluded that its platform and device access points are highly interdependent and form one combined accounting performance obligation, recognizing revenue over the subscription period. It capitalizes qualifying connected-device costs and amortizes them over a period of benefit based on customer duration, expected device life, warranty, and experience. That is a company-specific accounting conclusion, but it illustrates why product architecture, contract promises, and accounting cannot be designed independently. ([Samsara FY2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/1642896/000162828026018167/iot-20260131.htm))

### 4. Risk: who controls each source of cost and variance?

Create a risk register before pricing:

| Risk | Observable driver | Contract or operating control |
| --- | --- | --- |
| Early churn or non-renewal | Active life by cohort | Minimum term, deployment fee, buyout, or recoverable device |
| Customer default | Aging and credit tier | Deposit, advance billing, credit limit, financing partner |
| Device failure | Failures per 1,000 device-months | Design improvement, burn-in, reserve, repair network |
| Loss, theft, or damage | Non-return and damage rate | Asset tracking, customer duty, deductible, insurance |
| Connectivity or cloud spike | Cost per active unit | Multi-carrier design, usage allowance, overage, fair-use term |
| Installation variance | Hours, truck rolls, site type | Certified site, standard install, paid exceptions |
| Inventory obsolescence | Inventory age and revision | Postponement, common components, forecast limits |
| Security vulnerability | Patch latency and fleet coverage | Signed updates, inventory of components, support period |
| Outcome shortfall | Baseline and excluded causes | Attribution rule, customer duties, cap, service credits |
| Residual-value shortfall | Recovery and redeploy yield | Conservative residual, modular design, secondary channel |

Keep catastrophic and unbounded risk out of a flat fee. A service credit cap is not a substitute for product safety, but it prevents a routine SLA miss from becoming unlimited commercial liability.

### 5. Cash: does each activation earn back all cash before risk catches up?

Build monthly cash flow by activation cohort, not a single blended annual margin. A compact model is:

`Unit NPV = U - D - CAC + Σ[S_t × (P_t - V_t) - F_t] / (1 + r_m)^t + S_T × R_T / (1 + r_m)^T`

Where:

- `U` = upfront cash collected, such as activation or installation fees;
- `D` = landed device, provisioning, freight, and installation cash;
- `CAC` = acquisition cash attributable to the activation;
- `S_t` = probability the unit remains active and paying in month `t`;
- `P_t` = recurring and usage revenue in month `t`;
- `V_t` = direct cost incurred while active: connectivity, cloud, routine support, payment cost;
- `F_t` = expected costs that do not disappear cleanly with activity: repair incidents, truck rolls, loss, credits, storage, or fleet operations;
- `R_T` = recoverable value after reverse logistics, testing, refurbishment, data wiping, and redeployment delay;
- `r_m` = monthly risk-adjusted discount rate; and
- `T` = modeled life or contract horizon.

Run the formula for realistic distributions, not only averages. Device failure, churn, and field-service costs are often skewed. A small tail of bad installations or chronic units can consume the apparent margin from the median device.

Track three different views:

- **Cash contribution:** revenue less direct cash cost while active. Useful for near-term liquidity.
- **Economic contribution:** cash contribution less device consumption, expected repair/replacement, and other lifecycle cost. Useful for unit viability.
- **Accounting gross margin:** revenue and cost recognized under the applicable policy. Necessary for reporting, but it may not reveal deployment cash timing.

Never use one as a silent substitute for another.

### 6. Loop: can operations improve reliability, recovery, and customer value?

Servitization is most defensible when lifecycle responsibility creates learning. Close the loop from field data to device design, preventive maintenance, support tooling, pricing, and customer outcomes.

Rolls-Royce says TotalCare uses engine-health monitoring and fleet-wide experience to plan maintenance and manage cost risk, while a fixed fee per flying hour rewards engine performance. Its separate servitization overview explains that the model retains product stewardship, supports repair and recycling, and aligns provider economics with keeping engines in service. ([Rolls-Royce TotalCare](https://www.rolls-royce.com/products-and-services/civil-aerospace/services/totalcare.aspx); [Rolls-Royce, TotalCare as a circular business model](https://www.rolls-royce.com/media/our-stories/discover/2017/totalcare.aspx))

For a startup, the comparable loop may be simpler: fewer truck rolls, longer battery life, faster remote diagnosis, a common replacement part, higher first-time installation success, or reliable recovery and redeployment. If field data cannot change cost or value, the provider may have accepted lifecycle risk without gaining a learning advantage.

## Pricing and packaging choices

| Structure | Works when | Main risk | Guardrail |
| --- | --- | --- | --- |
| Fixed fee per active device | Device and service cost are predictable | Heavy users and difficult sites consume the pool | Define activation, environment, allowance, and paid exceptions |
| Base fee plus usage | A standing service has value and usage drives cost or value | Customer cannot forecast the bill | Show meter, alerts, included usage, caps, and reconciliation |
| Per site or fleet tier | Shared gateway, installation, or management creates site economics | Large sites become underpriced | Bound device count, workload, and complexity by tier |
| Minimum commitment plus overage | Provider must fund capacity and inventory | Customer resists take-or-pay | Tie minimum to reserved assets or service readiness |
| Outcome or uptime fee | Provider can measure and materially control the result | Attribution dispute and tail risk | Define baseline, exclusions, customer duties, verification, and cap |
| Upfront deployment plus recurring service | Installation and hardware cash burden are material | Higher buying friction | Explain that fee covers real deployment work, not an arbitrary setup tax |
| Deposit or refundable device charge | Loss and non-return are meaningful | Creates administrative and customer friction | Publish return condition, timing, deductions, and refund process |

Use [value-based pricing](/wiki/pricing/foundations/value-based-pricing) to define the customer's economic ceiling, then use device-service NPV to define the provider's floor. A competitive monthly price below that floor is evidence to redesign hardware, scope, term, financing, or segment—not evidence that lifecycle costs can be ignored.

## Worked example: 100 monitoring devices

Assume a founder offers an industrial-monitoring device with cloud analytics and replacement coverage. The minimum term is 36 months.

### Per activated device

**Upfront cash:**

- Activation fee collected: **$250**
- Device manufacturing cost: **$900**
- Freight and provisioning: **$70**
- Standard installation: **$130**
- Customer acquisition cost allocated to the device: **$300**
- Net deployment cash outlay: `$900 + $70 + $130 + $300 - $250 = $1,150`

**Monthly economics while active:**

- Subscription revenue: **$165**
- Connectivity and cloud: **$15**
- Routine support and field-service reserve: **$12**
- Warranty and replacement reserve: **$8**
- Billing, insurance, and fleet administration: **$5**
- Direct operating cash cost: **$40**
- Monthly cash contribution: `$165 - $40 = $125`
- Cash contribution margin before device recovery: `$125 / $165 = 75.8%`

**Cash payback:**

`$1,150 / $125 = 9.2 months`

For 100 activations, the provider needs **$115,000 of net deployment cash** before considering shared headcount, safety stock, receivable timing, taxes, or manufacturing deposits.

Assume the unit remains active for all 36 months, the provider uses a 12% annual discount rate converted to a monthly rate, and the device has **$100 net residual value** after recovery and refurbishment.

`Undiscounted unit cash = -$1,150 + (36 × $125) + $100 = $3,450`

`Unit NPV ≈ $2,718`

`100-device cohort NPV ≈ $271,800`

This base case is attractive, but the 75.8% cash contribution margin is not an accounting gross margin and does not treat device consumption as free. If the $1,100 landed-and-installed device cost is spread over only the 36-month contract for a simple economic view, monthly device cost is `$1,100 / 36 = $30.56` and economic contribution is:

`($165 - $40 - $30.56) / $165 = 57.2%`

The exact accounting policy may differ. The point is to reconcile the cash, economic, and reporting views.

### Downside test

Now assume competitive pressure lowers monthly price to **$135**, direct operating cash cost rises to **$60**, the customer exits after **18 months**, and recovery produces a **$100 net exit cost** rather than value.

Monthly cash contribution falls to **$75**. At the same 12% annual discount rate:

`Downside unit NPV ≈ $1`

The entire risk-adjusted return has disappeared. Any extra truck roll, payment delay, lost unit, failed recovery, or shared overhead makes the cohort negative.

The conclusion is not "raise price" by default. The founder has six levers:

1. collect more deployment cash upfront;
2. require a longer minimum term or a termination buyout;
3. lower device and installation cost;
4. lower recurring service and failure cost;
5. improve recovery and redeployment yield; or
6. target a segment with greater measurable value and willingness to pay.

## How founders, operators, and investors use the model

### Founders: design the offer and financing together

Before launch, founders should decide:

- whether the company, customer, or financing partner owns the asset;
- how much deployment cash the customer pays;
- the minimum term and early-termination amount;
- whether a returned unit can be securely and economically redeployed;
- which service and failure risks the company can control;
- whether usage or outcome pricing is measurable and auditable; and
- how many months of growth the balance sheet can fund.

The pitch deck should not present HaaS as "SaaS multiples plus a device." Show the cash bridge from order to activation to payback, cohort NPV, hardware financing requirement, failure data, and downside sensitivity. If debt or asset-backed financing is planned, explain when receivables or devices become financeable and who bears customer, technology, and residual risk.

### Operators: run an installed-base system, not just a shipment system

Operations needs a device ledger joined to customer, contract, firmware, service, billing, and accounting records. Every serial number should have a current state, location or custodian, activation date, entitlement, software version, warranty status, incidents, and expected end-of-life action.

A useful weekly operating view includes:

- ordered, available, allocated, shipped, installed, and activated units;
- activation lead time and first-time installation success;
- active and billable units by cohort;
- device uptime, connectivity, and data completeness;
- failures and replacements per 1,000 device-months;
- remote resolution, truck-roll rate, and cost per incident;
- patch eligibility and patch coverage by version;
- suspended, lost, returned, refurbishing, redeployed, and retired units;
- inventory age, safety stock, and obsolete stock; and
- billed usage reconciled to device telemetry.

Do not let CRM, inventory, device management, help desk, and billing each maintain a different definition of "active."

### Finance: forecast deployment cohorts and cash gaps

Finance should build a cohort schedule with unit volume, deployment cash, activation lag, invoicing terms, collections, operating contribution, failure curve, active-life curve, and residual value. Reconcile that schedule to the P&L, balance sheet, and cash-flow statement.

The minimum board dashboard should include:

- net deployment cash per activation;
- gross and net hardware cash payback;
- recurring revenue and contribution per active unit;
- economic contribution margin by cohort and product revision;
- 12-, 24-, and 36-month cohort NPV;
- logo, unit, and revenue retention;
- failure, loss, return, refurbish, and redeploy rates;
- inventory days and committed component purchases;
- monthly cash required for planned activations; and
- concentration by manufacturer, carrier, installer, and customer.

### Investors: distinguish recurring quality from capital intensity

Investors will ask whether growth makes cash generation better or worse. Expect diligence on:

- what percentage of recurring revenue is contractually committed;
- whether the customer can cancel before device payback;
- how hardware cost is classified and amortized;
- which costs sit above and below reported gross profit;
- whether failure and service reserves match observed cohorts;
- whether residual value has been realized in cash;
- whether inventory and activation cash scale faster than recurring revenue;
- whether customer value creates pricing power beyond financing convenience; and
- whether third-party lenders can fund mature deployments without recourse to the startup.

Good HaaS can create durable relationships and high-lifetime-value cohorts. Weak HaaS can be negative-margin hardware leasing funded with venture equity and described as ARR.

## Common mistakes and misinterpretations

### "The hardware is free"

It is not free; its recovery is deferred. Put landed device, installation, replacements, and expected unrecovered value into the cohort model even if marketing says "$0 upfront."

### Treating all contracted payments as ARR

One-time installation, freight, professional services, pass-through usage, financing charges, and non-recurring replacement fees are not automatically recurring revenue. Define ARR consistently and separately disclose contracted backlog, billings, and cash collections.

### Using SaaS gross-margin assumptions

Direct cost may include device amortization or depreciation, cloud, cellular service, support, supply-chain staff, warranty, fulfillment, obsolete inventory, and field service. Samsara includes these categories in cost of revenue and reported 77% GAAP gross margin in fiscal 2026; that result reflects its scale and architecture, not a default HaaS benchmark. ([Samsara FY2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/1642896/000162828026018167/iot-20260131.htm))

### Matching price to the device instead of customer value

"Device cost divided by 36 months plus markup" is cost recovery, not value-based pricing. Measure avoided loss, labor, downtime, compliance work, or increased output. Use cost as a floor and customer value as the ceiling.

### Setting the term shorter than realistic payback

An average payback of 14 months does not fit a cancellable 12-month contract. Payback must survive discounts, activation delay, failure, and early exits—not only the average unit.

### Assuming returned devices equal residual value

A unit has value only after recovery, shipping, inspection, cleaning, repair, data wiping, recertification, storage, matching to a new customer, and redeployment. Track realized net cash and time-to-redeploy by product revision.

### Promising outcomes before controlling the system

Do not guarantee uptime, energy savings, yield, or loss reduction when site conditions, customer behavior, maintenance access, upstream connectivity, or input quality drive the result. Begin with an access or availability promise and move toward outcomes as evidence and control improve.

### Leaving ownership and data rights ambiguous

Contracts should say who owns the device, data, derived insights, and improvements; who may access or export data; what happens at termination; and who is responsible for removal and deletion. The EU Data Act already gives users of connected products important access and sharing rights, including for rented or leased products. ([Regulation (EU) 2023/2854](https://eur-lex.europa.eu/eli/reg/2023/2854/oj?locale=en))

### Treating security support as optional overhead

An unpatchable deployed fleet is an operating liability. Budget for signed updates, vulnerability intake, component inventory, support communication, fleet observability, and secure decommissioning before pricing the service.

### Scaling shipments before proving the service loop

A pilot should validate installation, activation, telemetry, billing, support, failure, and recovery—not merely that a device can function in a demo. Scaling an incomplete loop multiplies field exceptions and working-capital exposure.

## When this breaks

### The customer need is not recurring

If value is delivered once and continuing service adds little, customers will treat the fee as financing or a subscription tax. Sell the device, charge separately for occasional service, or use a project model.

### Payback depends on a contract customers will not sign

A three-year payback paired with a monthly cancellation option transfers nearly all risk to the provider. If customers refuse a term, deployment fee, deposit, or buyout, the underlying value may be too uncertain—or the target segment may not trust the provider yet.

### The company cannot fund successful growth

Even positive-NPV cohorts can fail when cash arrives too slowly. A surge in activations can exhaust working capital before mature cohorts fund new ones. Growth must be constrained, prepaid, vendor-financed, customer-financed, or paired with capital whose term matches the assets.

### Reliability variance overwhelms the average

Physical systems have location, weather, installation, user, carrier, component, and maintenance variance. If a small number of difficult deployments require repeated truck rolls or replacements, portfolio contribution can collapse. Segment or exclude environments the team cannot price.

### The device becomes obsolete before it pays back

Component discontinuation, network sunsets, new safety rules, security requirements, or a better product revision can erase residual value. Shorten payback, design modular upgrades, secure long-term component support, and do not count optimistic resale value as current margin.

### The contract is legally or operationally a different model

An identified asset controlled by the customer may be a lease; an ownership transfer may be a sale; a performance promise may create service or insurance-like exposure. Tax, accounting, licensing, consumer-protection, safety, and sector rules can change the economics. The HaaS label does not override substance.

### Data control was mistaken for a permanent moat

Customers and regulators increasingly expect portability and access. In the EU, connected-product users can access and share qualifying raw and pre-processed data. Defensibility must come from better decisions, workflows, service, reliability, and derived insights—not merely withholding device data.

### Security support outlives the revenue model

If devices remain deployed after the planned subscription life, the company may face security, safety, reputation, or regulatory obligations without corresponding revenue. Define supported life, secure end-of-life behavior, notification, and recovery before launch.

### Outcome pricing transfers risks the provider cannot diversify

Outcome contracts work when results are measurable, attributable, and materially controllable. They break when a regional event, customer process, or supplier outage affects many contracts at once. Add exclusions, floors, caps, portfolio limits, and insurance where appropriate—or price a narrower input or availability metric.

## Founder implementation checklist

### Before a paid pilot

- Define the recurring customer job and next-best alternative.
- Choose an auditable activation and billing unit.
- Build one-device and one-cohort cash flow with downside cases.
- Document ownership, loss, damage, return, data, and termination terms.
- Instrument serial-number state, firmware, telemetry, and billable events.
- Establish a security-update and vulnerability-response plan.
- Price installation and exceptions rather than hiding them.

### Before scaling sales

- Observe installation time, failure rate, support load, and cash collection.
- Reconcile device telemetry to invoices.
- Validate contract life against risk-adjusted cash payback.
- Prove recovery, refurbishment, data wiping, and redeployment.
- Forecast inventory and component commitments under demand ranges.
- Separate cash, economic, and accounting contribution.
- Arrange growth capital before activations create the need.

### Before promising an outcome

- Define baseline, measurement window, data source, and verification rights.
- Test whether the company controls the important drivers.
- Specify customer duties, exclusions, credits, and liability caps.
- Price correlated and tail risk, not only the average event.
- Confirm that better device performance improves both customer value and provider economics.

## Related concepts and internal-link suggestions

- [Subscription Model](/wiki/pricing/models-and-metering/subscription-model): connect recurring access, term design, retention, and billing cadence.
- [Pricing Metric (Value Metric)](/wiki/pricing/models-and-metering/pricing-metric-value-metric): choose whether price follows devices, sites, usage, uptime, or output.
- [Hybrid Pricing](/wiki/pricing/models-and-metering/hybrid-pricing): combine a base device-service fee with measured usage or overage.
- [Usage-Based Pricing](/wiki/pricing/models-and-metering/usage-based-pricing): design auditable consumption meters and manage variable revenue.
- [Outcome / Performance-Based Pricing](/wiki/pricing/models-and-metering/outcome-performance-based-pricing): structure attribution and risk sharing before promising results.
- [Managed Services](/wiki/business-models/managed-services): distinguish device lifecycle responsibility from operating a customer function.
- [Value-Based Pricing](/wiki/pricing/foundations/value-based-pricing): quantify avoided cost and operating value rather than pricing from device cost alone.
- [Bundling](/wiki/pricing/packaging-and-bundling/bundling): decide which hardware, software, support, and services belong in the base package.
- [Bootstrapping vs. Venture Capital](/fundraising/bootstrapping-vs-vc): connect asset intensity and growth cash needs to financing strategy.
- **Forward link:** `/wiki/business-models/api-as-a-product` for device APIs, integrations, metering, and external developer contracts once that draft is published.

## Sources

1. Samsara Inc. [Fiscal 2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/1642896/000162828026018167/iot-20260131.htm), filed March 2026. Primary source for an integrated connected-device subscription model, contract structure, connected-device cost treatment, gross margin, inventory, and cash-flow risks.
2. Rolls-Royce. [TotalCare](https://www.rolls-royce.com/products-and-services/civil-aerospace/services/totalcare.aspx) and [TotalCare: a circular business model](https://www.rolls-royce.com/media/our-stories/discover/2017/totalcare.aspx). Primary company descriptions of pay-per-flying-hour pricing, maintenance-risk transfer, lifecycle monitoring, product stewardship, repair, and recovery.
3. National Institute of Standards and Technology. [NIST IR 8259 Rev. 1, Foundational Cybersecurity Activities for IoT Product Manufacturers](https://csrc.nist.gov/pubs/ir/8259/r1/final), April 2026. Current U.S. government guidance for pre-market cybersecurity activities and lifecycle support planning.
4. National Institute of Standards and Technology. [IoT Device Cybersecurity Capability Core Baseline and technical catalog](https://pages.nist.gov/IoT-Device-Cybersecurity-Requirement-Catalogs/technical/). Primary government baseline for device identification, configuration, data protection, interface access, software update, state awareness, and device security.
5. European Union. [Regulation (EU) 2023/2854, the Data Act](https://eur-lex.europa.eu/eli/reg/2023/2854/oj?locale=en), and the European Commission's [current implementation explainer](https://digital-strategy.ec.europa.eu/en/factpages/data-act-explained). Primary law and official current guidance on access to data from connected products and related services.
6. European Union. [Regulation (EU) 2024/2847, the Cyber Resilience Act](https://eur-lex.europa.eu/eli/reg/2024/2847/oj), and the European Commission's [current legislative summary](https://digital-strategy.ec.europa.eu/en/policies/cra-summary). Primary law and official current guidance on product cybersecurity, vulnerability handling, reporting, and application dates.
7. IFRS Foundation. [Definition of a Lease—Substitution Rights](https://www.ifrs.org/projects/completed-projects/2023/definition-of-a-lease-substitution-rights-ifrs-16/tentative-agenda-decision-and-comment-letters/). Primary accounting-standard interpretation explaining identified assets, control of use, and substantive substitution rights under IFRS 16.
8. Vandermerwe, S. and Rada, J. ["Servitization of Business: Adding Value by Adding Services"](https://doi.org/10.1016/0263-2373%2888%2990033-3), *European Management Journal* 6(4), 1988. Original article naming the servitization shift.

## Recommended internal links for the published page

**Highest priority:**

1. `/wiki/pricing/models-and-metering/subscription-model` — anchor: "subscription model"
2. `/wiki/pricing/models-and-metering/pricing-metric-value-metric` — anchor: "pricing metric"
3. `/wiki/business-models/managed-services` — anchor: "managed services"
4. `/wiki/pricing/models-and-metering/outcome-performance-based-pricing` — anchor: "outcome-based pricing"
5. `/wiki/pricing/foundations/value-based-pricing` — anchor: "value-based pricing"

**Contextual links:**

- `/wiki/pricing/models-and-metering/hybrid-pricing` — base fee plus usage
- `/wiki/pricing/models-and-metering/usage-based-pricing` — consumption meters and overages
- `/wiki/pricing/packaging-and-bundling/bundling` — hardware-software-service bundle design
- `/fundraising/bootstrapping-vs-vc` — capital intensity and financing strategy
- `/wiki/business-models/api-as-a-product` — forward link after publication
