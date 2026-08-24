---
title: "Burn Rate and Runway: A Cash Survival System for Startups"
metaTitle: "Burn Rate and Runway for Startup Founders"
metaDescription: "Calculate gross and net burn, turn cash into a decision-ready runway forecast, and set the trigger dates that drive hiring and fundraising choices."
oneLiner: "Burn measures the rate at which cash is consumed; runway estimates how long deployable cash can fund the plan before a financing or cost decision becomes mandatory."
prereqs: ["Fixed vs Variable Costs", "Gross Margin", "Cash Flow Forecasting"]
tags: ["burn rate", "cash runway", "startup finance", "cash flow", "going concern", "fundraising"]
readingTime: 11
lastUpdated: "2026-08-13"
owner: "Dr. Sarah Zou"
canonical: "https://sarahzou.com/wiki/unit-economics/burn-rate-runway"
status: "published"
publishedAt: "2026-08-13"
---

<!--
Forward links to pages that do not exist yet (verified against content/wiki/concepts on 2026-08-13):
/wiki/unit-economics/contribution-margin, /wiki/unit-economics/cac-payback-period,
/wiki/unit-economics/gross-margin, /wiki/unit-economics/arr-mrr,
/wiki/economics-for-founders/fixed-vs-variable-costs, /wiki/strategy/build-buy-partner
Links to pages published in this same batch: /wiki/unit-economics/burn-multiple, /wiki/unit-economics/rule-of-40
Routing rule: pricing pages -> /wiki/pricing/<cluster>/<slug>; fundraising -> /fundraising/<slug>; other clusters -> /wiki/<cluster>/<slug>
-->

## Snapshot (TL;DR)

**What it is:** **Burn rate** is the pace at which a company consumes cash. **Gross burn** is cash operating outflow before customer receipts; **net burn** is the decline in cash after operating inflows and outflows. **Runway** is the time until deployable cash reaches a minimum safe balance under a stated forecast.

**What it is not:** It is not revenue minus expenses, not the change in your bank balance, and not a guaranteed expiration date. A single division sum is a sanity check, not an operating plan.

**Why it matters:** Cash buys decision cycles. Runway tells you how many are left before financing, profitability, or a smaller cost base stops being optional — and it dates the moment you must start acting rather than modelling.

**Key takeaways:**
- Start from **deployable** cash, not the balance-sheet total. Restricted cash, customer funds, and committed tax and debt payments are not yours to spend.
- Use cash movements, not accruals. Collections, capex, payroll timing, and prepayments all break the accrual view.
- Never put an uncommitted round in the base case. Show it as a financing dependency.
- Set a cash floor above zero and attach **trigger dates** to it: begin raise, freeze hiring, cut programs.
- Runway is a range, not a number. Publish base, downside, and management cases.

## What is burn rate, and how does it differ from runway?

Gross burn answers, "How much cash does the operating machine consume each month before receipts?" Net burn answers, "How much did deployable cash actually decline?" Runway converts the expected future cash balance into time.

| Measure | Formula | What it answers | Where it misleads |
| --- | --- | --- | --- |
| Gross burn | Average monthly cash operating outflow | Size of the cost base | Ignores that customers are paying you |
| Net burn | Gross burn − cash collected from customers | Monthly draw on reserves | Flattered by annual prepayments |
| Deployable cash | Cash and equivalents − restricted − customer funds − minimum balances − committed taxes and debt | What can actually fund operations | Often far below the headline cash line |
| Simple runway | Deployable cash ÷ average monthly net burn | Rough survival horizon | Assumes a flat burn curve that rarely exists |
| Modelled runway | Month-by-month cash bridge to a stated floor | Decision dates | Only as good as the collection assumptions |

Carta's guide uses the standard shortcut: a company spending $100,000 a month, receiving $30,000, and holding $700,000 has $70,000 of net burn and ten months of runway. Two caveats belong with that arithmetic. First, "receiving" must mean **cash collected**, not revenue recognised — the two diverge sharply once you invoice enterprise customers on net-60 terms. Second, the $700,000 must be deployable cash.

Runway is also not the accounting concept of a **going concern**. FASB's going-concern guidance requires management to evaluate whether conditions raise substantial doubt about the entity's ability to meet obligations within **one year after the date the financial statements are issued**. That is a disclosure threshold for auditors, not a statement that twelve months is a healthy fundraising buffer for a startup.

## Why does runway matter to founders?

**Cash creates decision time.** Bookings, ARR, and accounting profit do not pay payroll until they become available cash. Runway measures how many decision cycles remain.

**Fundraising has a lead time.** The binding deadline is not the month cash hits zero. A round needs preparation, meetings, diligence, negotiation, and closing. A founder who starts when the simple runway shows four months is negotiating from a position everyone in the room can see.

**Spending should buy milestones.** A startup does not maximise runway by minimising every expense. It allocates scarce cash to evidence that improves the next decision — repeatable acquisition, a gross-margin step change, regulatory clearance, a financing-ready data room. Burn without a milestone is consumption.

**The model exposes irreversible commitments.** Hiring, leases, inventory, annual contracts, and debt are slow or costly to unwind. Separating committed from discretionary outflows shows which decisions shorten future flexibility *before* the money leaves the bank.

## Key Facts

- **The textbook shortcut, stated plainly.** Carta's startup guide calculates net burn as gross burn minus revenue and runway as cash divided by net burn: $100,000 of monthly spend against $30,000 of revenue is $70,000 of net burn, and $700,000 of cash is ten months of runway. ([Carta, "Burn rate," 11 July 2025](https://carta.com/learn/startups/metrics/burn-rate/))
- **Headline cash and deployable cash can differ by an order of magnitude.** At 31 December 2025 Blackbaud reported **$38.9 million** of cash and cash equivalents alongside **$720.1 million** of restricted cash, against **$719.8 million** "due to customers." The consolidated cash line in the cash-flow statement — $759.0 million — is almost entirely money the company is holding on someone else's behalf. ([Blackbaud Q4/FY2025 results, 10 February 2026](https://investor.blackbaud.com/news-releases/news-release-details/blackbaud-announces-2025-fourth-quarter-and-full-year-results))
- **"Going concern" is a one-year test tied to issuance, not to your fundraise.** Under Subtopic 205-40, management evaluates whether it is probable the entity will be unable to meet its obligations **within one year after the date the financial statements are issued**, and whether its mitigation plans are probable of implementation in that window. ([FASB, ASU 2014-15](https://storage.fasb.org/ASU%202014-15.pdf))
- **Regulators are explicit that cash measures have no uniform definition.** SEC staff guidance notes that free cash flow lacks a standard definition, requires a clear description of how it is calculated plus reconciliation, and must not be presented as if the cash were wholly available for discretionary use. Apply the same discipline to a burn figure in a board pack. ([SEC, Non-GAAP Financial Measures C&DIs, Question 102.07](https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/non-gaap-financial-measures))
- **Capitalised software is real cash out the door.** Blackbaud's FY2025 free cash flow of $203.5 million came from $265.6 million of operating cash flow less **$54.2 million of capitalised software development** and $7.8 million of property and equipment — capitalised engineering was **87%** of its capex. A burn model that ignores capitalised development understates a software company's cash consumption. ([Blackbaud Q4/FY2025 results](https://investor.blackbaud.com/news-releases/news-release-details/blackbaud-announces-2025-fourth-quarter-and-full-year-results))

## How do you build a runway forecast?

### 1. Define deployable cash

Start with cash and equivalents that can fund operations. Subtract restricted cash, customer funds held on behalf of others, minimum bank balances, and amounts already committed to taxes or debt service.

### 2. Reconcile historical net burn

Build a monthly bridge from opening to closing cash, separating customer receipts, payroll, vendors, taxes, capital expenditure, debt service, and financing. Use a three- or six-month average only after stripping one-off items and seasonality.

### 3. Forecast cash, not the income statement

Revenue recognised is not cash collected. Model invoice timing, payment terms, failed payments, refunds, annual prepayments, inventory purchases, sales taxes, and payroll dates:

```text
ending cash = opening cash
            + operating inflows
            - operating outflows
            - investing outflows
            + financing inflows
```

### 4. Run at least three scenarios

| Scenario | What it assumes | What it is for |
| --- | --- | --- |
| Base | The operating plan with named assumptions | Board accountability |
| Downside | Slower collections and growth, weaker retention, realistic cost rigidity | Setting the cash floor |
| Management case | Explicit actions: hiring freeze, launch delay, price change, vendor renegotiation | Knowing what levers exist and how long they take |

Do not put an uncommitted financing round in the base case. Show it separately as a financing dependency.

### 5. Set a cash floor and trigger dates

Zero is too late. Choose a minimum liquidity floor covering payroll, taxes, refunds, wind-down obligations, and volatility — then define the calendar dates on which management will begin a raise, freeze hiring, cut programs, or pursue strategic alternatives. The floor and the dates, not the decimal point, are the output.

### 6. Tie spend to milestones

For every material initiative, record cash cost, decision owner, expected evidence, deadline, and a stop condition. This turns runway management into portfolio allocation rather than indiscriminate cost cutting.

Public filings show why assumptions must be named. Vertical Aerospace's FY2025 Form 20-F discloses that its limited cash and recurring operating losses create a material uncertainty that may raise substantial doubt about its ability to continue as a going concern, and ties the outcome to specific financing commitments and technical milestones — the disclosure is a dated, assumption-specific claim, not a generic caution.

## Worked example

A startup holds **$1,500,000** in the bank. **$100,000** is restricted and **$150,000** is reserved for payroll taxes and a scheduled debt payment.

```text
Deployable cash = $1,500,000 - $100,000 - $150,000 = $1,250,000
```

Over the last three months, cash operating outflows were $260,000, $275,000 and $290,000. Cash collections were $120,000, $130,000 and $145,000.

```text
Average gross burn = ($260,000 + $275,000 + $290,000) / 3
                   = $825,000 / 3
                   = $275,000

Average net burn   = (($260,000 - $120,000)
                    + ($275,000 - $130,000)
                    + ($290,000 - $145,000)) / 3
                   = ($140,000 + $145,000 + $145,000) / 3
                   = $430,000 / 3
                   = $143,333

Simple runway      = $1,250,000 / $143,333 = 8.7 months
```

Now add what the average hides. A hiring plan adds **$35,000** of monthly cash cost from month three, and a **$90,000** annual insurance premium falls due in month five. Holding collections flat at $145,000 and gross burn at $290,000:

```text
Months 1-2   net burn $145,000/mo          ->  cumulative $290,000
Months 3-4   net burn $180,000/mo          ->  cumulative $650,000
Month 5      net burn $180,000 + $90,000   ->  cumulative $920,000
Months 6-7   net burn $180,000/mo          ->  cumulative $1,280,000
```

Deployable cash of $1,250,000 is exhausted **during month 7**, not at 8.7 months — and it breaches a $250,000 cash floor around **month 6**. The 1.7-month gap between the shortcut and the model is entirely composed of two decisions the founder controls: the hires and the insurance payment terms. Freeze the hires and negotiate monthly insurance instalments and the floor date moves back past month 8.

**The caveat that matters:** this model still assumes collections hold flat. Because net burn sits in the denominator, a 15% shortfall in collections — $21,750 a month — lifts average net burn to $165,083 and cuts the simple runway to $1,250,000 / $165,083 = **7.6 months**, while pulling the modelled floor breach forward from month 6 into month 5. A collections miss moves the answer more than a comparable cost miss, so run that sensitivity first.

## What are the common mistakes?

- **Using revenue minus expenses instead of cash movements.** Accrual timing, collections, capex, debt, taxes, and restricted cash all move liquidity without moving the P&L.
- **Treating the latest month as a stable rate.** Annual payments, hiring waves, inventory buys, and seasonality make any single month unreliable.
- **Counting an expected round as available cash.** Until signed and funded, financing is a scenario, not a balance.
- **Optimising for maximum months instead of milestone-adjusted survival.** Cutting the work that proves demand preserves cash while destroying financing value.
- **Reporting one number to two decimal places.** Runway is a range with decision dates attached. Precision without a stated collection assumption is false confidence.

## When does the simple formula break?

**When burn is a curve, not a line.** A growing sales team, a manufacturing ramp, delayed enterprise collections, seasonal inventory, or a launch campaign all produce a shape that division cannot represent.

**When customers prepay annually.** That cash improves liquidity but carries a future service obligation and may not recur at the same time or retention rate. Model renewals and delivery cost; do not extrapolate the receipt month. See [Net Revenue Retention](/wiki/unit-economics/net-revenue-retention) and [ARR and MRR](/wiki/unit-economics/arr-mrr).

**When one-off inflows are read as operating improvement.** Financing, asset sales, tax refunds, and founder loans are not efficiency. This is exactly the failure mode SEC staff guidance targets when it warns against presenting a cash measure as if the money were wholly discretionary.

**When the forecast is treated as a date rather than a distribution.** Assumptions fail, customers pay late, and financing markets close. Show ranges, sensitivities, and decision triggers.

## Frequently asked questions

**Q:** How many months of runway should we hold?

**A:** There is no universal number, and the common "18 to 24 months" heuristic is a fundraising convention rather than a finding. The defensible version is milestone-based: enough cash to reach the evidence that changes your next financing conversation, plus the time that financing actually takes, plus a downside buffer. Work backwards from that, then check the number against your cost rigidity.

**Q:** Should net burn include capital expenditure?

**A:** State a policy and keep it. For software companies the answer is usually yes, because capitalised software development is genuine cash paid to engineers — Blackbaud's FY2025 capitalised development was 87% of its total capex. Excluding it produces a burn figure that flatters the operating machine.

**Q:** Does an annual prepayment reduce our burn?

**A:** It reduces this period's net burn and improves liquidity, but it does not improve the economics. You have collected twelve months of cash against twelve months of delivery obligation. Track deferred revenue alongside burn so the board can see the difference between a collection event and an efficiency gain.

**Q:** Is runway the same thing as the going-concern assessment?

**A:** No. Going concern is an accounting disclosure test over the year following the issuance of financial statements. Runway is an operating forecast to a self-imposed cash floor. A company can pass the accounting test and still be too late to start a raise.

**Q:** What single number should a board see?

**A:** Not runway alone. Show deployable cash, net burn with its policy stated, the modelled floor date under base and downside, and the next trigger date. One of those four is a decision; the others are context.

## Related concepts

- [Fixed vs Variable Costs](/wiki/economics-for-founders/fixed-vs-variable-costs) — separate committed cost structure from adjustable spend.
- [Gross Margin](/wiki/unit-economics/gross-margin) — determine whether growth improves or worsens cash use.
- [Contribution Margin](/wiki/unit-economics/contribution-margin) — test whether each incremental unit funds or drains the burn.
- [CAC Payback Period](/wiki/unit-economics/cac-payback-period) — compare acquisition cash outlay with the timing of recovery.
- [Burn Multiple](/wiki/unit-economics/burn-multiple) — relate cash consumption to recurring-revenue growth.
- [Rule of 40](/wiki/unit-economics/rule-of-40) — connect the growth-versus-margin trade-off to the cash cost of it.
- [Bootstrapping vs Venture Capital](/fundraising/bootstrapping-vs-vc) — connect runway strategy to financing choice.
- [Build, Buy, or Partner](/wiki/strategy/build-buy-partner) — compare cash commitments and reversibility across operating choices.

## Sources

1. Carta, ["Burn rate: what it is and how to calculate your cash runway"](https://carta.com/learn/startups/metrics/burn-rate/), published 11 July 2025; accessed 13 August 2026. Source for the gross/net burn definitions and the $100,000 / $30,000 / $700,000 ten-month runway example.
2. Financial Accounting Standards Board, [Accounting Standards Update No. 2014-15, *Presentation of Financial Statements — Going Concern (Subtopic 205-40)*](https://storage.fasb.org/ASU%202014-15.pdf), issued August 2014. Source for the one-year-after-issuance evaluation window and the treatment of management's mitigation plans.
3. US Securities and Exchange Commission, Division of Corporation Finance, [Non-GAAP Financial Measures Compliance and Disclosure Interpretations](https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/non-gaap-financial-measures) (Question 102.07), last updated 13 December 2022. Source for the absence of a uniform free-cash-flow definition and the requirement to describe and reconcile it.
4. Blackbaud, Inc., [Fourth Quarter and Full Year 2025 Results](https://investor.blackbaud.com/news-releases/news-release-details/blackbaud-announces-2025-fourth-quarter-and-full-year-results), 10 February 2026. Source for the restricted-cash and due-to-customers balances at 31 December 2025 and the free-cash-flow reconciliation including capitalised software development.
5. Vertical Aerospace Ltd., [Form 20-F for the year ended 31 December 2025](https://www.sec.gov/Archives/edgar/data/1867102/000110465926033487/evtl-20251231x20f.htm), filed 2026. Source for a current, assumption-specific going-concern and financing-need disclosure by a listed pre-revenue issuer.

> **Note:** This page is educational and does not constitute accounting, tax, legal, or investment advice. Cash-flow classification, going-concern assessment, and the presentation of non-GAAP measures depend on your facts, jurisdiction, and reporting framework. Consult a qualified accountant or adviser before relying on any of this in financial statements or investor materials.
