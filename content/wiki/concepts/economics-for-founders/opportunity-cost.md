---
title: "Opportunity Cost: The Real Cost of a Founder's Next-Best Alternative"
metaTitle: "Opportunity Cost Explained for Founders"
metaDescription: "Opportunity cost is the value of the next-best alternative forgone. Apply it to founder time and capital allocation — and know why it can never be measured exactly."
oneLiner: "Opportunity cost is the value of the single best alternative forgone when a scarce resource is committed — which makes it the most decision-relevant cost a founder faces and the only one that never appears in the accounts."
prereqs: ["Expected Value", "Present Value", "Contribution Margin", "Burn Rate and Runway"]
tags: ["opportunity cost", "capital allocation", "founder time", "decision making", "discount rate", "present value", "prioritisation", "startup strategy", "roadmap"]
readingTime: 11
lastUpdated: "2026-08-13"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/economics-for-founders/opportunity-cost"
status: "published"
publishedAt: "2026-08-13"
---

<!--
Forward links to pages that do not exist yet (verified against content/wiki/concepts on 2026-08-13):
/wiki/economics-for-founders/marginal-cost-marginal-revenue
Published in the same batch and therefore linked live: /wiki/economics-for-founders/sunk-cost-fallacy,
/wiki/economics-for-founders/transaction-costs.
NOTE: the "economics-for-founders" cluster still has no categories/economics-for-founders.md, so this
page will not appear in wiki navigation until a category file and registration entry exist.
-->

## Snapshot (TL;DR)

**What it is:** Opportunity cost is the value of the **single best alternative forgone** when a scarce resource — money, founder attention, senior engineering capacity, a launch window, credibility, or strategic freedom — is committed to one use.

**What it is not:** It is not the sum of every rejected option, and it is not a cash expense. If one engineer can go to billing *or* analytics *or* onboarding, the opportunity cost of choosing onboarding is the better of billing and analytics — not both, and not a list of everything imaginable.

**Why it matters:** In a startup, the binding constraint is almost never the budget line. It is founder hours and senior capacity. Opportunity cost is the discipline that turns "is this valuable?" (always yes) into "is this more valuable than the best other thing this same team could do in the same weeks?" (usefully often no).

**The honest limit:** The next-best alternative is **counterfactual and therefore unobservable**. You never run it, so you never learn what it would have produced. Every opportunity-cost figure is a forecast of a thing that did not happen. That does not make it useless — it makes precision the wrong goal and *ranking under stated assumptions* the right one.

**Key takeaways:**

- `net advantage of chosen option = expected value of chosen option − expected value of next-best feasible alternative`
- Feasibility is the filter. If it cannot be funded, staffed, and finished in the window, it is not an alternative.
- Compare like with like: same horizon, same risk treatment, same discount rate.
- Report the **switching point** — the assumption at which the ranking flips — not just the winner.
- Sequencing and staged tests are usually available and usually beat an all-or-nothing choice.

## What is opportunity cost?

The St. Louis Fed's introductory framing is the cleanest: scarcity means wants exceed available resources, scarcity forces choice, and the cost of a choice is the **most highly valued opportunity given up** — the next-best alternative, not an abstract list of everything possible.

Two forms matter operationally:

- **Explicit** — cash committed to one use cannot fund another. $200,000 in inventory is $200,000 not spent on acquisition.
- **Implicit** — a resource with no invoice is consumed anyway. A founder's quarter spent on one bespoke prospect is a quarter not spent on discovery, hiring, or fundraising. A "free" cloud credit is free in cash and expensive in architecture, because it can steer you into an integration whose [switching cost](/wiki/economics-for-founders/switching-costs) you will pay later.

Implicit costs are where startups lose the most, precisely because nothing in the accounting system flags them.

### Opportunity cost versus adjacent ideas

| Idea | What it measures | The distinguishing test |
| --- | --- | --- |
| Opportunity cost | Value of the best forgone alternative | Would this resource have produced value elsewhere? |
| [Sunk cost](/wiki/economics-for-founders/sunk-cost-fallacy) | Unrecoverable past spending | Can any current choice recover it? If no, exclude it |
| Accounting cost | Cash actually paid out | Is there an invoice? |
| [Transaction cost](/wiki/economics-for-founders/transaction-costs) | Resources spent completing an exchange | Would it vanish if both sides were one entity? |
| Discount rate | Opportunity cost of capital over time | What return could this money earn at comparable risk? |

The last row is worth dwelling on: a discount rate *is* an opportunity cost. It is the rate at which you are willing to trade a dollar now for a dollar later, and it encodes what that dollar could otherwise earn.

## Key Facts

- **The federal government publishes its own opportunity cost of capital, and updates it annually.** OMB Circular A-94 Appendix C, revised **6 March 2026**, sets 2026 real Treasury discount rates of **1.1% (3-year) rising to 2.0% (30-year)**, and nominal rates of **3.4% to 4.1%** — explicitly for lease-purchase and cost-effectiveness analysis, not regulatory analysis. ([OMB M-26-09](https://www.whitehouse.gov/wp-content/uploads/2026/03/M-26-09-2026-Discount-Rates-for-OMB-Circular-No.-A-94.pdf))
- **Mixing nominal cash flows with a real rate is a large, silent error.** The same 2026 table shows a **2.1 percentage-point gap** between the 30-year nominal rate (4.1%) and the 30-year real rate (2.0%). Discount an inflating revenue forecast at the real rate and you overstate its present value by roughly that much per year, compounded. ([OMB M-26-09](https://www.whitehouse.gov/wp-content/uploads/2026/03/M-26-09-2026-Discount-Rates-for-OMB-Circular-No.-A-94.pdf))
- **The rate itself is a policy judgment, not an observed fact.** OMB memorandum **M-25-15 (12 February 2025)** rescinded the November 2023 Circular A-4 and reinstated the 2003 version — moving federal regulatory analysis from the 2023 update's 2.0% social discount rate back to the 2003 circular's **3% and 7%**. The same project's present value changed materially without any change in the project. ([OMB M-25-15](https://www.whitehouse.gov/wp-content/uploads/2025/03/M-25-15-Recission-and-Reinstatement-of-Circular-A-4.pdf))

## Why does opportunity cost matter to founders?

### Founder time is the scarcest asset, and the one with no price

A founder-quarter is roughly 650 working hours. It is not fungible, not purchasable, and not recoverable, and it is the input to the four things nobody else can do: closing the first customers of a new segment, recruiting senior people, setting the strategy narrative, and raising money. Any hour spent elsewhere is drawn from that pool. The practical test before accepting any founder-level commitment: *which of those four does this displace, and is it worth more?*

### Capital allocation is a ranking problem, not an approval problem

Most roadmap processes ask "should we do this?" — a question with a strong yes bias, because almost every proposed feature has some positive expected value. The correct question compares the *same* resource block across mutually exclusive uses over the *same* window. Reframing the meeting from approval to ranking is most of the value of this concept.

### It clarifies financing trade-offs

[Bootstrapping](/fundraising/bootstrapping-vs-vc) preserves ownership and control but rations speed. Venture financing buys capacity and speed at the cost of dilution, governance, and a growth obligation. Neither is free; each simply forgoes a different alternative. Naming the forgone alternative is more useful than arguing about which path is "better."

### It disciplines customer selection and pricing

A low-priced custom contract may clear variable cost and still be a bad deal, because it consumes implementation capacity that would otherwise serve a repeatable segment — and produces learning about one account rather than about a market. That is why [ideal customer profile](/wiki/pricing/value-and-customers/ideal-customer-profile) work is an economic exercise, not a marketing one.

## How do you calculate opportunity cost?

1. **Name the decision and the scarce resource.** Not "what should we build?" but "how should this six-person squad spend the next eight weeks?" State the decision date and horizon.
2. **Generate feasible alternatives.** Include the status quo and explicit delay. Exclude anything that cannot be funded, staffed, and completed in the window — an infeasible option is not an opportunity cost.
3. **Estimate incremental consequences for each:** cash in and out, probability and timing, capacity consumed or released, learning produced, reversibility, and effect on future options.
4. **Put them on a common basis.** Same horizon, same risk treatment, same discount rate. For uncertain single-period outcomes: `expected value = Σ(outcome × probability) − required future cost`. For multi-period flows: `present value = cash flow ÷ (1 + r)^t`.
5. **Rank, and take the runner-up.** The opportunity cost of the chosen option is the value of the highest-ranked *rejected* option.
6. **Find the switching point.** Vary the key assumption until the ranking flips, and report that number. It is the most decision-useful output and the most robust to bad estimates.
7. **Record the counterfactual in writing.** Name the project the chosen option displaced. This is what makes later forecast review possible at all.
8. **Revisit when the feasible set changes.** New capital, a senior hire, a regulatory event, or customer evidence can change what is possible and therefore what is forgone. A correct decision can become wrong without anyone having erred.

A note on discounting: a startup's opportunity cost of capital is far above the Treasury rates in the Key Facts — those are the risk-free floor, not a startup hurdle. For reference, at the 2026 30-year real rate of 2.0%, $1,000,000 of constant-dollar value arriving in ten years is worth **$820,348** today. At a rate reflecting startup risk, it would be worth a fraction of that. The point is not the number; it is that far-future strategic value has to be discounted before it can be compared to a near-term alternative.

## Worked example: allocating one squad for a quarter

One product squad, one quarter, two feasible projects:

| | Enterprise controls | Self-serve onboarding |
| --- | --- | --- |
| Probability of success | 60% | 75% |
| New ARR if successful | $240,000 | $150,000 |
| Gross margin | 80% | 90% |
| Development cash cost | $90,000 | $55,000 |

Comparing on one year of gross profit, same horizon, undiscounted:

`enterprise = 0.60 × ($240,000 × 0.80) − $90,000 = $115,200 − $90,000 = $25,200`

`self-serve = 0.75 × ($150,000 × 0.90) − $55,000 = $101,250 − $55,000 = $46,250`

If the company builds enterprise controls, the opportunity cost is the **$46,250** it gave up. The net economic position of that choice is:

`$25,200 − $46,250 = −$21,050`

That does not settle the decision — it prices the burden of proof. Enterprise controls must be worth at least $21,050 more than the model captures, through strategic access, pricing power, or segment entry, before choosing it is defensible.

**The switching point is the useful output.** Holding everything else constant, enterprise controls tie self-serve at a close probability of **71.0%** rather than 60%. Equivalently, holding enterprise at 60%, self-serve would have to fall to a **59.4%** success probability to lose. Both thresholds are inside normal forecasting error, which tells you this is a close call dressed up as a $21,050 gap.

**Evidence changes the answer.** If a customer offers to prepay, lifting the enterprise close probability to 90%:

`0.90 × $192,000 − $90,000 = $82,800`

The ranking flips, and the opportunity cost of building self-serve becomes $82,800. Opportunity cost is not a fixed property of a project; it moves whenever the feasible set or the evidence moves.

**What this model quietly assumes:** that the two projects are genuinely mutually exclusive, that ARR arrives on the same schedule, that one year is the right horizon, and that a 60% and a 75% probability are estimated with equal care. Relax the timing assumption — enterprise revenue landing a year later than self-serve, discounted at even 2% real — and enterprise falls from $25,200 to about $22,900 before any risk adjustment. Relax mutual exclusivity, and the answer may be "do a two-week self-serve test first, then decide."

## What are the common mistakes?

- **Adding up every rejected option.** Only the best feasible mutually exclusive alternative counts. Summing them inflates the cost of every decision until nothing looks worth doing.
- **Ignoring non-cash constraints.** Founder attention, senior engineering capacity, launch windows, and organisational focus are usually scarcer than budget, and none of them appear in a P&L.
- **Comparing mismatched horizons or risk treatments.** A one-year contribution figure against a five-year undiscounted strategic forecast is not a comparison; it is a rhetorical device.
- **Treating the status quo as free.** Delay consumes runway and can forfeit learning, revenue, morale, and market position. "Wait" is an alternative with a cost, not the absence of a choice.
- **Presenting a point estimate as the finding.** Report the switching point. If the ranking flips inside your forecasting error, say so.

## When does opportunity cost break down?

**The next-best alternative is unobservable — permanently.** This is the concept's structural limit, not a temporary data problem. You choose one path, so the counterfactual never runs and never generates evidence. Every opportunity-cost number is a forecast of an unrealised world, which means it cannot be validated after the fact and is easily shaped by whoever writes the memo. Consequences: prefer ranges to point estimates; require the same author to forecast both options; and calibrate on the option you *did* take, since that is the only one that produces data.

**Forecasts are political.** The alternatives that reach the comparison are chosen by people with stakes in the outcome. An omitted alternative is a silently understated opportunity cost. Ask who generated the option set before scrutinising the arithmetic.

**Choices are rarely fully exclusive.** Partial allocation, sequencing, and staged tests often capture value from more than one option. When that is possible, the relevant opportunity cost attaches to the *marginal resource block* — the next engineer-week — not to an all-or-nothing project.

**Strategic options resist valuation.** A platform capability may enable future products without near-term revenue. Make the enabling pathway and its evidence explicit rather than assigning an arbitrary strategic premium; an unpriced premium is how any losing project gets approved.

**Waiting is not automatically wise.** Option value is real when information is arriving and the decision is hard to reverse. But competitor moves, customer windows, and team attrition all make delay expensive. Compare "act now," "stage a test," and "wait" as three distinct alternatives with three distinct costs.

## Frequently asked questions

**Q:** How do I put a number on founder time?

**A:** Do not start with an hourly rate — start with displacement. Identify what the hours come out of (usually early sales, senior recruiting, strategy, or fundraising), forecast the expected value of that displaced work, and compare. A rate per hour implies founder time is fungible and purchasable, which is exactly what it is not.

**Q:** Isn't this just a fancy way of saying "prioritise"?

**A:** It is prioritisation with the counterfactual written down. The difference shows up at review time: a prioritised list tells you what you chose, while a recorded opportunity cost tells you what you claimed you were giving up and at what value — which is the only way to find out whether your forecasting is any good.

**Q:** What discount rate should a startup use?

**A:** There is no correct published number, and the Treasury rates cited above are a risk-free floor rather than a hurdle. Most early-stage decisions are better handled by shortening the horizon and comparing near-term expected contribution than by defending a discount rate. If a decision hinges on the rate, that is a signal the comparison is too far out to be credible.

**Q:** Does opportunity cost include what we already spent?

**A:** No. Past unrecoverable spending is a [sunk cost](/wiki/economics-for-founders/sunk-cost-fallacy) and belongs in neither branch. Opportunity cost is strictly forward-looking: what the resource would produce *from today* in its next-best use.

**Q:** If we can't measure it precisely, why bother?

**A:** Because the alternative is measuring it implicitly and badly. Teams that do not name the forgone alternative do not thereby avoid paying it — they just pay it without noticing. The goal is a defensible ranking and an explicit switching point, not a precise figure.

## Related concepts

- [Sunk Cost Fallacy](/wiki/economics-for-founders/sunk-cost-fallacy): the mirror error — past cost excluded, future alternatives included.
- [Transaction Costs](/wiki/economics-for-founders/transaction-costs): value the forgone project correctly in make-vs-buy comparisons.
- [Switching Costs and Lock-In](/wiki/economics-for-founders/switching-costs): why a free credit can carry a large implicit cost.
- [Network Effects](/wiki/economics-for-founders/network-effects): why sequencing one dense market can beat spreading the same capacity thin.
- [Marginal Cost and Marginal Revenue](/wiki/economics-for-founders/marginal-cost-marginal-revenue): allocate the marginal resource block rather than whole projects.
- [Build, Buy, or Partner](/wiki/strategy/build-buy-partner): the most common concrete form of the comparison.
- [Competitive Advantage and Moats](/wiki/strategy/moats): test strategic-premium claims before letting them override the base comparison.
- [Bootstrapping vs Venture Capital](/fundraising/bootstrapping-vs-vc): name the alternative each financing path forgoes.
- [Product-Market Fit](/wiki/go-to-market/product-market-fit): define the evidence a squad-quarter is meant to produce.
- [Burn Rate and Runway](/wiki/unit-economics/burn-rate-runway): measure how each alternative changes your decision time.
- [Contribution Margin](/wiki/unit-economics/contribution-margin): the right common unit for comparing alternatives.
- [Burn Multiple](/wiki/unit-economics/burn-multiple): a portfolio-level check on whether allocation is actually working.
- [CAC Payback Period](/wiki/unit-economics/cac-payback-period): compare how quickly each alternative returns capital for redeployment.
- [Willingness to Pay](/wiki/pricing/value-and-customers/willingness-to-pay): value the displaced repeatable segment before accepting a bespoke contract.
- [Ideal Customer Profile](/wiki/pricing/value-and-customers/ideal-customer-profile): decide which customers your scarce capacity should serve.

## Sources

1. Office of Management and Budget, [*2026 Discount Rates for OMB Circular No. A-94*, M-26-09](https://www.whitehouse.gov/wp-content/uploads/2026/03/M-26-09-2026-Discount-Rates-for-OMB-Circular-No.-A-94.pdf), 6 March 2026. Source for the 2026 real (1.1%–2.0%) and nominal (3.4%–4.1%) Treasury discount rates and the scope limitation to lease-purchase and cost-effectiveness analysis.
2. Office of Management and Budget, [*Rescission and Reinstatement of Circular A-4*, M-25-15](https://www.whitehouse.gov/wp-content/uploads/2025/03/M-25-15-Recission-and-Reinstatement-of-Circular-A-4.pdf), 12 February 2025. Source for the rescission of the November 2023 Circular A-4 and reinstatement of the 2003 version, and thus the change in the regulatory discount rate.
3. Congressional Budget Office, [*How CBO Uses Discount Rates to Estimate the Present Value of Future Costs or Savings*](https://www.cbo.gov/publication/60815), October 2024. Source for present-value methodology and for the point that discount rates differ across institutions because of differing projections of Treasury rates, market risk premiums, and assessments of financial risk.
4. Federal Reserve Bank of St. Louis, [*Opportunity Cost — The Economic Lowdown Podcast Series, Episode 1*](https://www.stlouisfed.org/education/economic-lowdown-podcast-series/episode-1-opportunity-cost). Source for the scarcity → choice → next-best-alternative definition.
5. Federal Reserve Bank of St. Louis, ["3 Ways to Think Like an Economist"](https://www.stlouisfed.org/open-vault/2020/march/three-ways-think-like-an-economist), Open Vault, March 2020. Source for the relationship between opportunity cost, sunk cost, and marginal decision-making.

Federal discount rates are cited to illustrate that an opportunity cost of capital is an explicit, revisable judgment; they are not appropriate hurdle rates for private startup investment. The worked example is hypothetical and every figure in it is illustrative.

---

*This page is an educational and operating explanation, not investment or financial advice. Discount rates, valuation methods, and capital-allocation policies should be set with qualified advice appropriate to your circumstances.*
