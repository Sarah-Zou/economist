---
title: "Transaction Costs: The Hidden Economics of Every Exchange"
metaTitle: "Transaction Costs Explained for Founders"
metaDescription: "Search, contracting, monitoring, enforcement, and exit costs decide make-vs-buy. Use Coase and Williamson's logic to pick a governance form, not a vendor."
oneLiner: "Transaction costs are the resources required to find, evaluate, negotiate, coordinate, monitor, enforce, and exit an exchange beyond the item's stated price — and they, not the sticker price, usually decide whether to make, buy, or partner."
prereqs: ["Opportunity Cost", "Switching Costs", "Vertical Integration", "Contribution Margin"]
tags: ["transaction costs", "Coase", "Williamson", "asset specificity", "make vs buy", "vertical integration", "marketplaces", "governance", "procurement", "business model"]
readingTime: 11
lastUpdated: "2026-08-13"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/economics-for-founders/transaction-costs"
status: "published"
publishedAt: "2026-08-13"
---

<!--
Forward links to pages that do not exist yet (verified against content/wiki/concepts on 2026-08-13):
/wiki/economics-for-founders/information-asymmetry, /wiki/economics-for-founders/economies-of-scale
Published in the same batch and therefore linked live: /wiki/economics-for-founders/sunk-cost-fallacy,
/wiki/economics-for-founders/opportunity-cost.
NOTE: the "economics-for-founders" cluster still has no categories/economics-for-founders.md, so this
page will not appear in wiki navigation until a category file and registration entry exist.
-->

## Snapshot (TL;DR)

**What it is:** Transaction costs are the time, money, risk, and coordination required to make an exchange actually happen — searching, evaluating, negotiating, integrating, monitoring, enforcing, and eventually exiting — over and above the price of the thing being exchanged.

**What it is not:** A payment fee. Stripe's percentage and an app store commission are transaction costs, but they are the visible minority. The security review, the six-week integration, the incident that nobody owns, and the migration you cannot afford are the rest.

**Why it matters:** Transaction costs decide the **boundary of the firm**. Coase's answer to "why do firms exist at all?" was that using the price mechanism is itself costly; when internal coordination is cheaper than repeated market contracting, the activity moves inside. That is the make-vs-buy decision, and it is the same decision your customer makes when they choose you over doing it themselves.

**Key takeaways:**

- Compare **total exchange cost**, not price: `price + search + evaluation + contracting + integration + monitoring + enforcement + expected failure + exit`.
- Williamson's three attributes — **frequency, uncertainty, and asset specificity** — predict which governance form wins. Asset specificity is the one founders systematically ignore.
- A take rate is defensible only when the platform removes more friction and risk than the fee and the restrictions it adds.
- Most make-vs-buy models are wrong because they double-count labour: if the engineer is already on payroll, their salary is common to both branches and the real cost of building is the **forgone project**, not the salary.
- Transaction costs are estimates, not invoices. Use ranges, name the assumption, and record the decision criteria *before* choosing.

## What are transaction costs?

Ronald Coase's 1937 paper *The Nature of the Firm* asked a question orthodox price theory had skipped: if markets allocate resources efficiently, why does anyone build a firm instead of contracting for every task? His answer was that operating in a market is not free. Prices must be discovered, counterparties found, terms negotiated, contracts concluded and policed. A firm emerges where the cost of organising a transaction internally falls below the cost of transacting for it — and it stops growing where that ceases to be true.

In his 1991 Nobel lecture, *The Institutional Structure of Production*, Coase extended the list: parties must inspect, arrange dispute resolution, and operate inside a system of legal rights. His central complaint was that economics had been modelling a world of zero transaction costs, which is not the world firms operate in.

Oliver Williamson turned that insight into an operating framework. His transaction cost economics treats **governance** — market, hybrid, or hierarchy — as the choice variable, and asks which structure best mitigates the contractual hazards of a *particular* transaction. His 2009 Nobel lecture, *Transaction Cost Economics: The Natural Progression*, describes the programme as the economics of governance: not "are markets good?" but "which transactions belong in which structure, and why?"

### The transaction-cost stack

| Layer | What it costs | Founder-visible proxy |
| --- | --- | --- |
| **Search** | Finding eligible buyers, sellers, talent, or data | Time-to-first-qualified-match; sourcing spend |
| **Evaluation** | Testing quality, fit, credit, security, authenticity | Security-review cycle time; pilot cost; failed-trial rate |
| **Bargaining and contracting** | Price, rights, warranties, liability, service levels | Days from verbal yes to signature; legal spend per deal |
| **Integration and coordination** | Data mapping, workflows, training, exception handling | Time-to-first-value; implementation hours per account |
| **Monitoring** | Performance, fraud, compliance, quality control | Incident count; audit hours; dispute rate |
| **Enforcement and remediation** | Disputes, refunds, penalties, rework, legal action | Chargeback rate; credits issued; escalation volume |
| **Exit** | Migration, retraining, termination, stranded assets | Estimated migration cost; contractual notice period |

The stack matters because the layers are not substitutable. A vendor that halves your integration cost while tripling your exit cost has not made you better off; it has moved your exposure from a line item you can see to one you cannot.

### Which adjacent ideas get mistaken for transaction costs?

| Idea | What it actually describes | The distinguishing test |
| --- | --- | --- |
| Transaction cost | Resources spent to complete and sustain an exchange | Would this cost disappear if buyer and seller were the same entity? |
| Price or fee | The negotiated transfer for the good itself | Is it on the invoice as the thing you bought? |
| [Switching cost](/wiki/economics-for-founders/switching-costs) | The exit layer specifically, borne by the customer | Would value stay the same but leaving still be expensive? |
| [Economies of scale](/wiki/economics-for-founders/economies-of-scale) | Falling average cost of production as volume rises | Does more volume lower unit cost even with the same counterparty? |
| Agency cost | Misaligned incentives inside a relationship | Does the counterparty benefit from behaviour you cannot observe? |
| Information asymmetry | One side knows more than the other | Is the problem knowing, or is it coordinating? |

Information asymmetry is the usual *cause* of the evaluation and monitoring layers; asset specificity is the usual cause of the enforcement and exit layers. Naming the driver tells you which layer to attack.

## Key Facts

- **The visible fee is legible and small.** Stripe's standard US rate is **2.9% + $0.30 per successful card charge** — a single number a founder can model in a spreadsheet, unlike the security review or the integration. ([Stripe, Pricing & Fees](https://stripe.com/pricing))
- **Even regulated exchange fees are set as explicit caps, not market outcomes.** Under the Federal Reserve's Regulation II, a covered debit issuer may not receive more than **$0.21 plus 0.05% of the transaction value, plus a $0.01 fraud-prevention adjustment** if eligible; issuers with under $10 billion in assets are statutorily exempt. ([Federal Reserve, Regulation II](https://www.federalreserve.gov/paymentsystems/regii-average-interchange-fee.htm))
- **The same intermediary can charge wildly different rates for identical service.** Apple's standard App Store commission is **30%**, reduced to **15%** for developers with no more than **$1 million** in proceeds in the prior calendar year. The fee tracks the developer's size, not the cost of the transaction. ([Apple, App Store Small Business Program](https://developer.apple.com/app-store/small-business-program/))
- **Procedural friction is large enough to measure at national scale.** The WTO estimated that full implementation of the Trade Facilitation Agreement — customs procedures, transparency, and formalities, not tariffs — could cut trade costs by an average of **14.3%**, with the largest reductions for least-developed countries. ([WTO, *World Trade Report 2015*, ch. D](https://www.wto.org/english/res_e/booksp_e/wtr15-2d_e.pdf))

## Why do transaction costs matter to founders?

**They explain why customers do not buy the cheapest option.** A buyer pays more for trust, standardised terms, financing, fast onboarding, and reliable support because those lower the *total* cost of completing and sustaining the exchange. If you are losing on price and winning on nothing else, you have not lowered anyone's transaction costs.

**They are the actual product of most marketplaces and platforms.** Search, reputation, identity, escrow, standard contracts, logistics, and dispute resolution are transaction-cost products. That is what a [marketplace](/wiki/business-models/marketplace-model) sells. It is also why a [take rate](/wiki/pricing/models-and-metering/transaction-based-pricing) is not automatically extractive: 10% can be cheaper for the customer than 2% if it raises fill rate, collection, and dispute outcomes enough.

**They set the make-vs-buy boundary — for you and for your customer.** Every [build, buy, or partner](/wiki/strategy/build-buy-partner) decision is a governance choice. So is every customer's decision to keep doing it in spreadsheets. Your wedge is usually the layer of their stack you can remove most credibly.

**They determine whether [vertical integration](/wiki/strategy/vertical-integration) pays.** Bringing a function inside reduces repeated bargaining and hold-up risk when assets are specialised. It also adds fixed cost, weaker incentives, and managerial load. The comparison is between two imperfect governance forms, never between a market and a frictionless ideal.

**They are where pricing power quietly comes from — and where regulation arrives.** When you become the cheapest way to complete an exchange, you can charge for it. When you become the only way, someone eventually caps the fee.

## How do you choose a governance form?

Williamson's contribution was to make this a match between transaction *attributes* and governance *structure* rather than a matter of taste.

| Attribute | Low | High | What it pushes you toward |
| --- | --- | --- | --- |
| **Frequency** | One-off purchase | Continuous, daily dependency | High frequency justifies investing in automation, standard terms, or integration |
| **Uncertainty** | Well-specified, stable | Requirements will change | High uncertainty favours flexible contracts, staged commitment, and monitoring over long fixed specs |
| **Asset specificity** | Generic, redeployable | Custom tooling, bespoke integration, relationship-specific knowledge | High specificity creates hold-up risk and pushes toward integration or heavily safeguarded contracts |

**Asset specificity is the variable founders skip.** It is the degree to which an investment loses value outside this particular relationship. A generic S3 bucket has near-zero specificity. A proprietary schema you built to a single vendor's API, staffed by two engineers who only know that vendor's model, has very high specificity. Williamson's "fundamental transformation" is the moment a competitive bidding situation becomes a bilateral one: once you have made the specific investment, the vendor's incentives change, because your alternatives got worse. That is hold-up, and it is why a vendor's renewal quote can rise well above the market rate you originally won.

The practical sequence:

1. **Define the unit of exchange.** What changes hands, how often, and what does success look like? A one-time commodity purchase is a different problem from a multi-year data-processing relationship.
2. **Score the three attributes** — frequency, uncertainty, specificity — with evidence, not vibes.
3. **Map the stack** using the table above, with an owner and a proxy metric for each layer.
4. **Enumerate governance options**: spot market, long-term contract, managed marketplace, partnership, [managed service](/wiki/business-models/managed-services), full integration.
5. **Price the exit before you price the entry.** Ask what a forced migration costs and how likely it is; that number decides more make-vs-buy calls than the licence fee does.
6. **Write down the decision criteria before choosing**, then review actuals — integration hours, incidents, disputes, renewal quotes — against them.

## Worked example: make versus buy for a data pipeline

A 25-person startup needs a specialised data pipeline. Two options:

| | Buy (Vendor A) | Build in-house |
| --- | --- | --- |
| Licence | $90,000 / year | — |
| Security and legal review | $20,000 (year one) | $30,000 (review + eng-management time) |
| Integration labour | $35,000 | — |
| Monitoring and incidents | $15,000 / year | included in engineer |
| Infrastructure | — | $25,000 |
| Engineering | — | 1 senior engineer, $150,000 fully loaded |
| Failure risk | 15% chance of a $100,000 forced migration | — |

**Expected first-year vendor cost:**

`$90,000 + $20,000 + $35,000 + $15,000 + (0.15 × $100,000) = $175,000`

Now the part that most build-vs-buy models get wrong. The answer depends entirely on **whether the engineer is an incremental hire or a reallocation**, and the two cases give opposite conclusions.

**Case A — the engineer is a new hire.** The $150,000 is genuinely incremental, and there is no displaced project because the person did not exist before:

`$150,000 + $25,000 + $30,000 = $205,000`

Buying wins by **$30,000**.

**Case B — an existing engineer is reallocated** off a product project expected to produce $80,000 of first-year contribution. The salary is paid in *both* branches, so it is common to the comparison and cancels. The real cost of building is the forgone contribution:

`$25,000 + $30,000 + $80,000 = $135,000`

Building wins by **$40,000**.

The common error is to add the $150,000 salary *and* the $80,000 forgone contribution, producing $285,000 and a confident recommendation to buy. That double-counts the engineer: you cannot charge the same person's time to the model twice, once as payroll and once as [opportunity cost](/wiki/economics-for-founders/opportunity-cost). It overstates the internal option by $150,000 relative to Case B and reverses the decision.

**Now add asset specificity.** Suppose Vendor A requires a proprietary integration, so a forced migration would cost $600,000 rather than $100,000:

`$90,000 + $20,000 + $35,000 + $15,000 + (0.15 × $600,000) = $250,000`

Building is now cheaper in both framings — by $45,000 in Case A and $115,000 in Case B. Working backwards, in Case A the break-even migration cost is **$300,000**: below that, buy; above it, build or insist on a modular architecture and a contractual exit path.

**Two caveats before anyone puts this in a board deck.** First, the `0.15 × $600,000` term is an expected value, which implicitly assumes risk neutrality. If an unplanned $600,000 migration would consume a quarter of your runway, the certainty-equivalent cost is higher than $90,000 and the model understates the case for modularity. Second, every input except the licence fee is an estimate. Carry them as ranges, and treat the break-even migration cost as the output that actually matters — it is far more stable than any single point estimate.

## What are the common mistakes?

- **Equating transaction cost with the payment fee.** The fee is the layer with an invoice. Search, evaluation, integration, monitoring, enforcement, and exit rarely have one.
- **Assuming internal coordination is free.** Hierarchy has its own costs: management attention, weak internal incentives, fixed capacity, and slower adaptation. Coase's point cuts both ways.
- **Double-counting labour in the make-vs-buy model.** Decide whether the engineer is incremental or reallocated, then count either the salary or the forgone project — never both.
- **Counting friction without a counterfactual.** A cost is only meaningful relative to the next-best way of completing the same exchange. "This is annoying" is not a business case.
- **Ignoring asset specificity until renewal.** Specific investments are cheap to make and expensive to have made. Price the exit at signature, when you still have leverage.

## When does transaction-cost reasoning break?

**It becomes unfalsifiable.** Because transaction costs are unpriced, the framework can rationalise any organisational choice after the fact. The fix is procedural: record expected costs and decision criteria *before* selecting the governance form, then review actuals.

**It implies false precision.** Much of the stack is time, risk, and probability. A model with seven estimated inputs and one known input is not more accurate than a range; it is just more confident. Report the break-even, not the point estimate.

**Technology moves the boundary underneath you.** APIs, standardised contracts, identity services, and interoperability requirements lower external coordination costs; new security, privacy, and platform-conduct obligations raise them. A make-vs-buy answer has a shelf life.

**The cheapest governance form can be strategically wrong.** A vendor can lower this year's cost while keeping critical customer or process knowledge outside the firm. Treat learning and future optionality as explicit benefits with a stated mechanism, not as a vague override.

**Bilateral dependence is not always bad.** Williamson's framework is about *safeguards*, not avoidance. A specific investment protected by credible commitments — mutual hostages, staged milestones, escrow, portability guarantees — can beat both the spot market and full integration.

## Frequently asked questions

**Q:** Is a marketplace's take rate a transaction cost for my business?

**A:** Yes, but it is the wrong number to optimise alone. The take rate is one layer; the correct comparison is your total cost of completing the same volume of exchanges through the next-best channel, including the search, trust, collections, and dispute work you would have to do yourself. A 10% take rate that raises fill rate and collection is cheaper than a 2% one that does not.

**Q:** How do I actually estimate costs that never appear on an invoice?

**A:** Use observable proxies and log them. Security-review cycle time, implementation hours per account, incident count, dispute rate, and days from verbal yes to signature are all measurable. Convert to money with a loaded hourly rate and carry a range. The goal is a defensible order of magnitude and a break-even, not a precise figure.

**Q:** Does this mean we should vertically integrate?

**A:** Only where the transaction attributes justify it — high frequency, high asset specificity, and hazards your contracts cannot cheaply safeguard. Integration substitutes bureaucracy and fixed cost for bargaining and hold-up. It is a trade, not an upgrade.

**Q:** Where does asset specificity show up in a software startup?

**A:** Proprietary data schemas, single-vendor model dependencies, custom integrations built to one partner's API, certifications tied to one cloud, and staff expertise that is only valuable inside one relationship. The test: if this vendor doubled its price at renewal, how much of what we built would we have to throw away?

**Q:** Is the sunk cost of an integration a reason to stay with a vendor?

**A:** No. What you already spent on the integration is irrelevant to the renewal decision. What matters is the *future* cost of migrating versus the future cost of staying — a live, forward-looking exit cost, not history. See [Sunk Cost Fallacy](/wiki/economics-for-founders/sunk-cost-fallacy) for the distinction.

## Related concepts

- [Switching Costs and Lock-In](/wiki/economics-for-founders/switching-costs): quantify the exit layer of the stack from the customer's side.
- [Opportunity Cost](/wiki/economics-for-founders/opportunity-cost): value the forgone project correctly when you decide to build.
- [Sunk Cost Fallacy](/wiki/economics-for-founders/sunk-cost-fallacy): keep past integration spend out of the renewal decision.
- [Two-Sided Markets](/wiki/economics-for-founders/two-sided-markets): allocate price across sides when both bear transaction costs.
- [Build, Buy, or Partner](/wiki/strategy/build-buy-partner): the operational form of the governance choice.
- [Vertical Integration](/wiki/strategy/vertical-integration): when coordination belongs inside the firm.
- [Marketplace Business Model](/wiki/business-models/marketplace-model): sell search, trust, payment, and enforcement as the product.
- [Managed Services](/wiki/business-models/managed-services): absorb coordination and outcome responsibility on the customer's behalf.
- [Platform Business Model](/wiki/business-models/platform-business-model): standardise interactions across an ecosystem.
- [Competitive Advantage and Moats](/wiki/strategy/moats): test whether removing friction is durable or merely useful.
- [Transaction-Based Pricing](/wiki/pricing/models-and-metering/transaction-based-pricing): connect the take rate to the friction actually removed.
- [Economic Value Estimation](/wiki/pricing/value-and-customers/economic-value-estimation): quantify the buyer's total cost before deciding what to charge.
- [Contribution Margin](/wiki/unit-economics/contribution-margin): check that the coordination work you absorb is still profitable at volume.

## Sources

1. Coase, R. H., ["The Nature of the Firm"](https://onlinelibrary.wiley.com/doi/full/10.1111/j.1468-0335.1937.tb00002.x), *Economica* 4(16), 1937, 386–405. The original argument that using the price mechanism is costly and that firms exist to economise on those costs.
2. Coase, R. H., ["The Institutional Structure of Production"](https://www.nobelprize.org/prizes/economic-sciences/1991/coase/lecture/), Nobel Prize Lecture, 9 December 1991. Extends the list of transaction costs — negotiation, inspection, dispute resolution, legal rights — and argues economics had been modelling a zero-transaction-cost world.
3. Williamson, O. E., ["Transaction Cost Economics: The Natural Progression"](https://www.nobelprize.org/prizes/economic-sciences/2009/williamson/lecture/), Nobel Prize Lecture, 8 December 2009. Source for the comparative-governance framework and the market/hybrid/hierarchy alignment used in the attributes table.
4. Federal Reserve Board, [Regulation II (Debit Card Interchange Fees and Routing)](https://www.federalreserve.gov/paymentsystems/regii-average-interchange-fee.htm). Source for the $0.21 + 0.05% cap, the $0.01 fraud-prevention adjustment, and the under-$10-billion issuer exemption.
5. Stripe, [Pricing & Fees](https://stripe.com/pricing). Source for the 2.9% + $0.30 standard US card rate.
6. Apple, [App Store Small Business Program](https://developer.apple.com/app-store/small-business-program/). Source for the 30% standard and 15% reduced commission and the $1 million proceeds threshold.
7. World Trade Organization, [*World Trade Report 2015*, Chapter D: Estimating the benefits](https://www.wto.org/english/res_e/booksp_e/wtr15-2d_e.pdf). Source for the estimated 14.3% average reduction in trade costs from full Trade Facilitation Agreement implementation.

Fee schedules and commission rates are published by the companies and regulators concerned and change without notice; verify current rates before modelling. The worked example is hypothetical and every figure in it is illustrative.

---

*This page is an educational and operating explanation, not legal or financial advice. Contract structure, liability allocation, exclusivity, data-portability duties, and platform-conduct rules vary by jurisdiction — obtain qualified advice before relying on them.*
