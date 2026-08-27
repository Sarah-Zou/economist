# Editorial handoff

**Scheduled concept:** Contribution Margin  
**Calendar date:** 2026-09-17  
**Priority / phase:** 68 / P3  
**Proposed page title:** Contribution Margin: The Economics of the Next Unit of Growth  
**Recommended URL:** `/wiki/unit-economics/contribution-margin`  
**Primary keyword:** contribution margin  
**Search intent:** Decision-oriented financial guidance. The reader wants to define contribution profit and margin, distinguish them from gross margin, choose a variable-cost boundary, model unit and cohort economics, and use the metric for pricing, channel, and scaling decisions.

**Suggested meta title:** Contribution Margin for Startup Founders  
**Suggested meta description:** Calculate contribution profit and margin, define variable costs clearly, reconcile to gross profit, and make better pricing and growth decisions.

---

# Complete wiki draft

---
title: "Contribution Margin: The Economics of the Next Unit of Growth"
metaTitle: "Contribution Margin for Startup Founders"
metaDescription: "Calculate contribution profit and margin, define variable costs clearly, reconcile to gross profit, and make better pricing and growth decisions."
oneLiner: "Contribution margin is the revenue remaining after the costs that change with the decision, unit, customer, order, or cohort being analyzed."
prereqs: ["Gross Margin", "Fixed vs. Variable Costs", "Marginal Cost"]
tags: ["contribution margin", "contribution profit", "variable costs", "unit economics", "pricing"]
readingTime: 12
lastUpdated: "2026-08-12"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/unit-economics/contribution-margin"
---

## Snapshot

**Contribution profit** is revenue minus the costs that vary with a defined unit, customer, order, cohort, channel, or decision. **Contribution margin** divides that contribution by revenue:

`contribution profit = revenue - relevant variable and incremental costs`

`contribution margin = contribution profit / revenue`

Unlike gross margin, contribution margin is usually a managerial or non-GAAP measure. There is no universal cost boundary. The result is useful only when the company states the decision, unit, time horizon, included costs, and reconciliation to accounting results.

Contribution margin answers: after serving and supporting this activity, how much remains to cover step-fixed capacity, product, administration, financing, tax, and profit?

## Clear definition

The relevant cost boundary depends on the decision. For an order, include payment, fulfillment, refunds, variable support, and performance marketing attributable to that order. For a customer cohort, include delivery, service, success, retention, and acquisition costs that change with cohort volume.

DoorDash defines Contribution Profit from gross profit after additional adjustments and sales and marketing items, and says it uses the measure to evaluate the direct expenses associated with generating and fulfilling orders. It labels and reconciles the measure as non-GAAP. ([DoorDash 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1792789/000179278926000013/dash-20251231.htm))

Upstart subtracts borrower acquisition, verification, and servicing costs from fee revenue and divides Contribution Profit by revenue from fees. It explicitly warns that Contribution Margin is non-GAAP, involves judgment about variable costs, may not be comparable across companies, and does not imply profitability. ([Upstart 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1647639/000164763926000027/upst-20251231.htm))

These examples demonstrate the rule: define and reconcile; do not copy another company's boundary.

## Why this matters to founders

### It tests whether incremental growth helps

Positive gross margin can coexist with negative contribution after transaction, service, and acquisition costs. Contribution reveals whether another unit or cohort moves the company toward covering fixed costs.

### It improves pricing decisions

A discounted deal may remain positive before sales effort but become negative after onboarding, partner share, and support. A price floor needs the correct decision horizon.

### It makes channel comparisons economic

Marketplace, partner, self-serve, and direct-sales channels have different fees, labor, incentives, and loss rates. Contribution creates a normalized comparison when the boundaries match.

### It supports capacity planning

A positive unit contribution can disappear when volume triggers a new support team, warehouse, GPU reservation, or compliance function. Model step-fixed thresholds separately.

## The key framework: decision-specific cost layers

### 1. Name the unit and decision

Examples include order, transaction, customer-month, location-year, deployment, cohort, or channel. A metric without a decision unit invites arbitrary classification.

### 2. Start from recognized or realized revenue

Use a revenue basis consistent with the cost period. For a cash decision, maintain a separate cash-contribution schedule.

### 3. Add cost layers

A useful waterfall is:

`revenue`

`- cost of revenue`

`= gross profit`

`- variable selling and partner cost`

`- variable customer operations and success`

`- transaction-specific risk, refunds, and incentives`

`= contribution profit`

Show the excluded fixed and step-fixed costs below the subtotal.

### 4. Separate variable, step-fixed, and sunk cost

Variable cost changes with the unit. Step-fixed cost changes after a capacity threshold. Sunk cost has already been incurred and should not determine a forward marginal decision, though it still matters to total profitability.

### 5. Reconcile to gross profit or operating income

The SEC warns that a contribution margin calculated from GAAP revenue less selected expenses can be misleading if mislabeled, and normal recurring cash operating costs should not be removed casually. ([SEC, Non-GAAP Financial Measures interpretations](https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/non-gaap-financial-measures))

### 6. Stress behavior at scale

Test discounts, supplier pricing, support intensity, fraud, returns, utilization, and the next capacity block. Historical average contribution is not always the next-unit contribution.

## Worked example

A marketplace cohort generates `$200,000` of monthly platform revenue. Relevant costs are:

- payment, fraud, and transaction operations: `$20,000`;
- delivery and customer support classified in cost of revenue: `$80,000`;
- performance marketing attributable to the cohort: `$30,000`; and
- variable account management and success: `$10,000`.

Gross profit is:

`$200,000 - $100,000 = $100,000`

`gross margin = $100,000 / $200,000 = 50%`

Contribution profit is:

`$200,000 - $100,000 - $30,000 - $10,000 = $60,000`

`contribution margin = $60,000 / $200,000 = 30%`

The 50% gross margin and 30% contribution margin are both correct under the stated boundaries.

Now volume growth requires another support pod costing `$50,000` per month once revenue exceeds `$240,000`. At `$250,000` revenue, assume the pre-pod cost ratios remain unchanged. Contribution before the new pod is 30%, or `$75,000`. After the capacity step:

`post-step contribution = $75,000 - $50,000 = $25,000`

`post-step contribution margin = $25,000 / $250,000 = 10%`

The next `$50,000` of revenue did not contribute `$15,000`; it triggered capacity. Management should calculate the revenue needed to refill the pod:

`required revenue at 30% pre-step contribution = $50,000 / 30% = $166,667`

The business needs about `$406,667` total monthly revenue before the new pod is fully covered under these assumptions.

## Common mistakes and misinterpretations

- **Using an undefined cost boundary.** Contribution margin is meaningless without the unit, horizon, and included costs.

- **Calling contribution margin gross margin.** Gross profit and non-GAAP contribution answer different questions.

- **Treating salaried cost as fixed at every horizon.** Labor can be step-fixed and economically incremental at scale.

- **Ignoring costs outside the immediate transaction.** Refunds, support, partner share, and retention activity can be necessary to preserve the revenue.

## When this breaks

Contribution margin is unreliable when costs cannot be attributed without arbitrary allocation, customer behavior changes with scale, or the analyzed period is too short to capture returns, losses, support, and retention.

A positive contribution margin does not prove company profitability. Product, engineering, G&A, financing, taxes, and capacity investment still need funding. Upstart's disclosure makes this limitation explicit.

The measure can also be manipulated by classifying normal recurring cash expense as fixed or excluding it as an adjustment. In external reporting, apply the relevant SEC rules and present the most directly comparable GAAP measure with reconciliation.

Finally, contribution margin is decision-specific. The right boundary for accepting one incremental order differs from the boundary for entering a market, hiring a sales team, or valuing a customer. Build multiple labeled layers instead of searching for one universal percentage.

## Related concepts

- [Gross Margin](/wiki/unit-economics/gross-margin): start from the accounting delivery-profit boundary.
- [Fixed vs. Variable Costs](/wiki/economics-for-founders/fixed-vs-variable-costs): classify cost behavior by driver and horizon.
- [Marginal Cost and Marginal Revenue](/wiki/economics-for-founders/marginal-cost-marginal-revenue): evaluate the next decision rather than the average.
- [CAC Payback Period](/wiki/unit-economics/cac-payback-period): recover acquisition investment from cohort contribution.
- [Customer Lifetime Value](/wiki/unit-economics/customer-lifetime-value): discount future customer contribution.
- [Marketplace Model](/wiki/business-models/marketplace-model): connect take rate, trust, and transaction costs.

## Sources

- [DoorDash, 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1792789/000179278926000013/dash-20251231.htm)
- [Upstart, 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1647639/000164763926000027/upst-20251231.htm)
- [Opendoor, fiscal 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1801169/000180116925000074/open-20250630.htm)
- [SEC, Non-GAAP Financial Measures interpretations](https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/non-gaap-financial-measures)
- [SEC staff comment on contribution-margin reconciliation](https://www.sec.gov/Archives/edgar/data/1411579/000000000024010889/filename1.pdf)

---

# Recommended internal links

Link to Gross Margin, Fixed vs. Variable Costs, Marginal Cost and Marginal Revenue, CAC Payback Period, Customer Lifetime Value, and Marketplace Model.

# Short source list

Current DoorDash, Upstart, and Opendoor filings; SEC non-GAAP interpretations and contribution-margin comment guidance.
