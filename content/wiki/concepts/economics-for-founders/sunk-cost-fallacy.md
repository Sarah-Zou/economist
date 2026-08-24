---
title: "Sunk Cost Fallacy: How Founders Decide Whether to Continue"
metaTitle: "Sunk Cost Fallacy for Startup Founders"
metaDescription: "The fallacy is letting unrecoverable past spending change a forward-looking choice. Learn the continuation test — and when persistence is rational, not escalation."
oneLiner: "The sunk cost fallacy is letting an unrecoverable past cost change a decision that should depend only on future costs and benefits — which is not the same as saying persistence is always irrational."
prereqs: ["Opportunity Cost", "Expected Value", "Contribution Margin", "Burn Rate and Runway"]
tags: ["sunk cost fallacy", "escalation of commitment", "decision making", "capital allocation", "product strategy", "option value", "stage gates", "behavioral economics", "startup governance"]
readingTime: 11
lastUpdated: "2026-08-13"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/economics-for-founders/sunk-cost-fallacy"
status: "published"
publishedAt: "2026-08-13"
---

<!--
Forward links to pages that do not exist yet (verified against content/wiki/concepts on 2026-08-13):
/wiki/economics-for-founders/behavioral-economics, /wiki/economics-for-founders/marginal-cost-marginal-revenue
Published in the same batch and therefore linked live: /wiki/economics-for-founders/opportunity-cost,
/wiki/economics-for-founders/transaction-costs.
NOTE: the "economics-for-founders" cluster still has no categories/economics-for-founders.md, so this
page will not appear in wiki navigation until a category file and registration entry exist.
-->

## Snapshot (TL;DR)

**What it is:** A **sunk cost** is money, time, effort, or reputation already spent that no available choice can now recover. The **sunk cost fallacy** is the specific error of letting that unrecoverable amount change a decision whose correct answer depends only on what happens next.

**What it is not:** It is *not* the claim that the past is uninformative, and it is *not* a general argument against persistence. Past spending routinely produces evidence, reusable assets, contractual obligations, and relationships — all of which legitimately enter the forward forecast. What may never enter it is the *size of the bill* as a reason in itself.

**The test:**

`continue if expected future benefits > expected future costs + opportunity cost of the same resources`

If a number changes the answer to that inequality only because it is large and already spent, it is the fallacy. If it changes the answer because it creates a future cost, a future benefit, or a change in probability, it is legitimate.

**Key takeaways:**

- Ask "from today, is the next dollar better spent here or elsewhere?" — never "can we afford to waste what we spent?"
- Not every persistence decision is escalation. **Commitment penalties, reputational consequences, and option value are future effects** and belong in the model.
- The opposite failure — abandoning anything hard the moment a metric wobbles — is also a decision error, and in startups it is more common than founders admit.
- The reliable defence is procedural: classify each cost, precommit stop rules, and put a non-sponsor in the room.
- Stage gates beat both continue and stop when a cheap experiment can resolve the uncertainty first.

## What exactly is a sunk cost?

Hal Arkes and Catherine Blumer's 1985 paper *The Psychology of Sunk Cost* defined the sunk-cost effect as a greater tendency to continue an endeavour once an investment of money, effort, or time has been made. Their studies traced it to a desire not to appear wasteful, and found that prior investment can even inflate people's estimates of a project's probability of success — which is the more dangerous mechanism, because it corrupts the forward forecast rather than merely biasing the choice.

The economic definition is much narrower than "we spent a lot." A cost is sunk **only to the extent that no currently available choice can recover or avoid it**. The St. Louis Fed puts the operating rule plainly: a sunk cost has already been incurred and cannot be recovered, so the decision should be made on what happens next.

That "only to the extent" clause does most of the work. Consider what founders usually lump together as "what we've spent":

| Cost type | Recoverable now? | Enters the forward decision? |
| --- | --- | --- |
| **Sunk** — prepaid non-refundable development contract | No | No |
| **Avoidable** — next quarter's contractor spend | Yes, by stopping | Yes, as a cost of continuing |
| **Committed but renegotiable** — annual cloud commitment with a buy-out | Partially, at a price | Yes, at the renegotiated amount |
| **Recoverable** — resaleable hardware, refundable deposit, reassignable headcount | Yes | Yes, as a benefit of stopping |
| **Shutdown / switching** — severance, customer migration, contractual penalties | No — it is *created* by stopping | Yes, as a cost of stopping |

The last row is where "don't throw good money after bad" does the most damage. Exit costs are not sunk. They are future cash flows triggered by a specific choice, and a slogan that ignores them produces a different bad decision.

### Sunk cost fallacy versus escalation of commitment

The two get used interchangeably; they are not the same. The **fallacy** is a reasoning error about which costs are decision-relevant. **Escalation of commitment** is the observed behaviour of increasing investment in a failing course of action, which may be driven by the fallacy — or by incentives, identity, information asymmetry, or a rational read of the remaining options. Diagnosing the behaviour tells you nothing about whether the reasoning was wrong. You have to look at the argument.

## Key Facts

- **Randomising the price changed attendance for an identical product.** In Arkes and Blumer's Ohio University Theater field study, season-ticket buyers were randomly given the full **$15** price or an unannounced discount to **$13** or **$8**. Full-price holders attended **4.11 plays** in the first half of the season; both discount groups attended significantly fewer, despite identical access to identical performances. ([Arkes and Blumer, 1985](https://www.sciencedirect.com/science/article/pii/0749597885900494))
- **The statutory test for continuing a blown programme is explicitly forward-looking.** After the Sentinel ICBM triggered a critical Nunn-McCurdy breach — cost estimates reaching about **$140.9 billion, 81% above the original 2020 estimate** — the Pentagon certified the programme to continue in July 2024 on the ground that **no alternative would provide equal capability at less cost**, while rescinding its Milestone B and ordering a restructure. That is the correct test, applied to a very large sunk balance. ([Air & Space Forces Magazine, July 2024](https://www.airandspaceforces.com/sentinel-icbm-pentagon-review-result-cost/))
- **Late-arriving knowledge is what makes commitments hard to unwind.** GAO's 24th annual weapon systems assessment (July 2026) covers a portfolio in which DOD plans to invest over **$2.4 trillion**, and reports that the average time to deliver a capability has risen to **over 12 years** — with **18 of 40** programmes entering the rapid middle-tier acquisition pathway between 2018 and 2025 carrying immature technologies. ([GAO-26-108457](https://www.gao.gov/products/gao-26-108457))
- **The remedy is structural, not motivational.** GAO's foundational best-practice work found that leading commercial developers capture design and manufacturing knowledge *before* two specific decision points, so that the decision to increase investment is made against evidence rather than against accumulated spend. ([GAO-02-701](https://www.gao.gov/products/gao-02-701))

## Why does this matter to founders?

**Startup investments are identity-heavy.** A product, market thesis, key hire, or architecture choice is usually attached to a founder's public credibility. Updating then feels like conceding, and the reputational cost of *appearing* to have been wrong gets silently added to the cost of stopping. Some of that cost is real and belongs in the model. Most of it is a story about the past.

**Runway converts delay into a hard cost.** Continuing a weak initiative burns cash, but the larger loss is usually the milestone another team could have hit. When [runway](/wiki/unit-economics/burn-rate-runway) is finite, "one more quarter" is a company-level allocation decision, not a team-level one.

**Fundraising narratives create commitment.** Once a thesis is in the deck, the organisation starts selecting for confirming evidence. Investors are generally better served by a disciplined update than by a company defending an obsolete slide — and they price the credibility of your stop rules, not just your conviction.

**Roadmaps accumulate invisible inertia.** Completed code, migration work, promises made to named customers, and hard-won internal expertise make a feature feel valuable because it was difficult. Customers pay for outcomes, not for how hard the outcome was to produce.

## How do you run a continuation decision?

1. **State the decision forward.** "From today, should we invest the next $X and Y weeks here rather than in the best alternative?" Never "should we waste what we already spent?" — the second framing embeds the bias in the question.
2. **Classify every cost** using the table above. Separate sunk from avoidable, recoverable, and shutdown. This step alone resolves a surprising number of arguments, because the two sides are usually referring to different rows.
3. **Rebuild the forecast from current evidence.** Estimate future cash flows, probability of technical success, adoption, time-to-evidence, and required capital in base, upside, and downside cases. Past spending may inform these probabilities *if it produced knowledge, assets, or commitments*. It does not enter simply because it was large.
4. **Price the next-best use of the same resources.** Name the specific project that will not happen. See [Opportunity Cost](/wiki/economics-for-founders/opportunity-cost).
5. **Precommit the stop rule.** Before the next tranche, record the milestone, evidence threshold, budget, deadline, and decision owner — paid conversion, gross-margin target, reliability threshold, qualified pipeline. Moving the criteria after bad news is the operational signature of escalation.
6. **Ask whether a stage gate beats both options.** If a cheap experiment would resolve the main uncertainty before the large commitment, that third path usually dominates.
7. **Add process protection.** Assign a reviewer who did not sponsor the original decision, run a pre-mortem, and compare against a clean-sheet alternative: "if we were starting today with no history, would we choose this?"

## Worked example: continuing a stalled build

A team has spent **$600,000** over nine months on a vertical integration. Finishing it requires another **$250,000** and one squad-quarter. Current evidence puts the probability of a working, sellable result at **45%**, worth **$700,000** of first-year gross profit if it lands.

Stopping is not free, and it is not worthless:

- $30,000 recovered from a cancelable cloud commitment
- $80,000 of components reusable on other work
- $60,000 of shutdown cost — customer migration and wind-down
- the squad is freed for the next-best project, worth **$90,000** of expected gross profit this year

**Continue:**

`(0.45 × $700,000) − $250,000 = $315,000 − $250,000 = $65,000`

**Stop:**

`$30,000 + $80,000 − $60,000 + $90,000 = $140,000`

**Stopping wins by $75,000.** Note what does not appear anywhere in either line: the $600,000. It is identical under both choices, so it cannot discriminate between them. If it is in your spreadsheet, it is in the wrong spreadsheet.

**Now the counterpoint — when persistence is not a fallacy.** Suppose two design partners signed contracts contingent on delivery, so stopping triggers **$120,000** in refunds and penalties, and forfeits reference accounts the go-to-market plan depends on. That is a *future* cash consequence of a *current* choice, so it belongs in the model:

`stop = $140,000 − $120,000 = $20,000`

Continuing now wins by **$45,000** — and the reasoning is entirely legitimate. This is the distinction the fallacy label routinely obliterates: reputation, contractual commitment, and relationship consequences are forward-looking costs, not sunk ones. "You're falling for sunk cost" is not a rebuttal to them.

**And the option that usually beats both.** Suppose $60,000 and four weeks would resolve the core technical uncertainty before committing the remaining $190,000:

`−$60,000 + (0.45 × ($700,000 − $190,000)) = −$60,000 + $229,500 = $169,500`

The staged path beats continuing ($65,000) and beats stopping in either variant. **Caveat:** this figure assumes the gate is perfectly informative and that four weeks of delay costs nothing — neither is true. A partially informative gate and a real delay cost will shrink the advantage, sometimes to zero. Treat the staged number as an upper bound and the *ranking* as the finding, not the amount.

## What are the common mistakes?

- **Declaring the past irrelevant.** Prior work creates reusable assets, obligations, learning, and evidence. Those change the forward forecast legitimately. Only the unrecoverable balance is off-limits.
- **Ignoring exit costs.** Severance, customer migration, warranty obligations, contractual penalties, and reputational damage are future consequences of stopping — the cost of shutting down is not sunk.
- **Using "don't throw good money after bad" without a counterfactual.** The question is always relative to the next-best use of the same resources, not relative to zero.
- **Moving stop criteria after bad news.** Redefining success repeatedly converts a staged experiment into open-ended escalation while preserving the appearance of discipline.
- **Weaponising the term.** "Sunk cost fallacy" has become a rhetorical device for shutting down colleagues who cite real commitments. Ask which row of the cost table the objection lives in before accepting the label.

## When does this framework break?

**When the future is treated as known.** Early-stage uncertainty is irreducible. Point estimates of a 45% probability convey confidence the evidence does not support; carry ranges and value the next experiment rather than the next forecast.

**When option value is not modelled.** A project with poor expected value can be worth continuing if it holds a cheap, high-information next step, or preserves access to a market that will be expensive to re-enter. That is real value, but it must be stated as a mechanism with a price, not invoked as a mood.

**When capabilities are shared.** Code, data, brand, certifications, and trained teams often survive the product they were built for. Model reuse explicitly, at a specific value, rather than treating a programme as wholly sunk or wholly salvageable.

**When the metric is noisy.** Persistence is genuinely necessary in startups, and false negatives are common at low volume. The antidote to sunk-cost bias is not constant pivoting — it is a precommitted learning cadence that can tell slow evidence apart from repeated failure of the same assumption.

**When incentives, not reasoning, are the problem.** If the sponsor's compensation, title, or standing depends on the project surviving, no framework will fix the decision. Change who decides.

## Frequently asked questions

**Q:** If sunk costs are irrelevant, why does everyone keep bringing them up?

**A:** Usually because they are a proxy for something that *is* relevant — accumulated knowledge, contractual commitments, or the credibility cost of reversing publicly. The productive move is to make the proxy explicit and price it as a future effect, rather than arguing about whether the past counts.

**Q:** How do I tell escalation from justified persistence?

**A:** Look at whether the forecast changed and why. Justified persistence rests on new forward-looking information — a commitment, a resolved risk, a reference customer, an option worth holding. Escalation rests on the same forecast with a bigger number attached, or on stop criteria that were revised after they were breached.

**Q:** Should the money we already raised affect whether we keep going?

**A:** Cash in the bank is a live resource and absolutely affects the decision. Cash already *spent* does not. The distinction is between the runway you have and the runway you consumed.

**Q:** Doesn't this logic mean we should kill anything that isn't working yet?

**A:** No, and that inversion is a real failure mode. The rule says continue when expected future benefits exceed future costs plus opportunity cost. Early projects often clear that bar precisely because the remaining cost is small and the information value is high. Consider a stage gate before a binary continue-or-stop.

**Q:** What is the single most effective safeguard?

**A:** Writing the stop rule down before the money is committed, with a named owner and a date, and having it reviewed by someone who did not sponsor the project. GAO's decades of acquisition findings point the same way: stage commitments around evidence, because after the commitment the incentives are wrong.

## Related concepts

- [Opportunity Cost](/wiki/economics-for-founders/opportunity-cost): the other half of the continuation test — what the same resources would earn elsewhere.
- [Transaction Costs](/wiki/economics-for-founders/transaction-costs): price exit and switching properly instead of treating them as sunk.
- [Switching Costs and Lock-In](/wiki/economics-for-founders/switching-costs): the customer-side version of the same past-versus-future confusion.
- [Behavioral Economics](/wiki/economics-for-founders/behavioral-economics): loss aversion, escalation, and identity effects behind the bias.
- [Marginal Cost and Marginal Revenue](/wiki/economics-for-founders/marginal-cost-marginal-revenue): evaluate the next unit, not the accumulated total.
- [Build, Buy, or Partner](/wiki/strategy/build-buy-partner): reopen a solution choice without protecting prior implementation work.
- [Product-Market Fit](/wiki/go-to-market/product-market-fit): define the evidence that justifies continued product investment.
- [Burn Rate and Runway](/wiki/unit-economics/burn-rate-runway): quantify what delay costs in decision time.
- [Contribution Margin](/wiki/unit-economics/contribution-margin): the right unit for "what does this earn going forward?"
- [Cohort Analysis](/wiki/unit-economics/cohort-analysis): separate slow-but-improving evidence from a flat assumption failing repeatedly.

## Sources

1. Arkes, H. R. and Blumer, C., ["The Psychology of Sunk Cost"](https://www.sciencedirect.com/science/article/pii/0749597885900494), *Organizational Behavior and Human Decision Processes* 35(1), 1985, 124–140. Source for the definition of the sunk-cost effect, the Ohio University Theater field experiment, and the finding that prior investment can inflate estimated probability of success.
2. Federal Reserve Bank of St. Louis, ["3 Ways to Think Like an Economist"](https://www.stlouisfed.org/open-vault/2020/march/three-ways-think-like-an-economist), Open Vault, March 2020. Source for the plain-language definition of a sunk cost and the marginal decision rule.
3. U.S. Government Accountability Office, [*Weapon Systems Annual Assessment: Requiring Mature Technologies Could Enable Shift to Rapid Delivery*](https://www.gao.gov/products/gao-26-108457), GAO-26-108457, 2 July 2026. Source for the $2.4 trillion portfolio, the 12-year average delivery time, and the 18-of-40 immature-technology finding.
4. U.S. Government Accountability Office, [*Best Practices: Capturing Design and Manufacturing Knowledge Early Improves Acquisition Outcomes*](https://www.gao.gov/products/gao-02-701), GAO-02-701, 15 July 2002. Source for knowledge-based staging of investment decisions.
5. Air & Space Forces Magazine, ["Sentinel ICBM Survives Pentagon Review, But Cost Jumps 81%"](https://www.airandspaceforces.com/sentinel-icbm-pentagon-review-result-cost/), July 2024. Source for the $140.9 billion estimate, the 81% growth figure, the Nunn-McCurdy certification, and the Milestone B rescission.
6. Breaking Defense, ["'No alternatives': Pentagon doubles down as new Sentinel ICBM's cost jumps to $141 billion"](https://breakingdefense.com/2024/07/no-alternatives-pentagon-doubles-down-as-new-sentinel-icbms-cost-jumps-to-141-billion/), July 2024. Source for the forward-looking "no equally capable, less costly alternative" basis of the certification decision.

The Sentinel case is cited to illustrate the structure of a statutory continuation test, not to endorse the programme decision. The worked example is hypothetical and every figure in it is illustrative.

---

*This page is an educational and operating explanation, not investment, legal, or accounting advice. Contractual penalties, severance obligations, and impairment or write-off treatment vary by jurisdiction and accounting framework — obtain qualified advice before relying on them.*
