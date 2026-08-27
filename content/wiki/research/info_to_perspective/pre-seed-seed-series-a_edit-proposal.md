# Edit Proposal — `pre-seed-seed-series-a.md`

**Reviewed:** 2026-08-26 | **Draft version:** lastUpdated 2026-07-14
**Verdict:** structurally sound, legally careful, and under-loaded. It is a good definitional page that a reader cannot calibrate against. Two fixes: add the numbers, and stop repeating the thesis.

---

## A. The one structural problem

The page's central claim — *stage labels are conventions, not gates* — is asserted **four times**, in four places, at roughly equal strength:

| Location | Text |
|---|---|
| Snapshot, "Core rule" | "Define the round by the risk the money will retire… not by the amount" |
| After stage table (L39) | "The table describes common patterns, not gates." |
| Mistakes (L74) | "Defining the stage by check size… Amount alone does not tell you what risk is being financed." |
| FAQ (L93–95) | "Can I skip a stage… The sequence is a convention, not a requirement." |

Each restatement costs 30–60 words and adds nothing. **Say it once, hard, in the Snapshot; delete the other three; spend the reclaimed ~150 words on data.** Same problem with the SEC convertible-instrument definitions, which appear at L45, L61 and L73 — consolidate to L45, since `/fundraising/safe-notes` and `/fundraising/convertible-notes` carry the detail.

Second density problem: **§"Why does the distinction matter to founders?"** is ~280 words of prose making three points that are already implicit in the table above it. Convert to three tight lines or fold into the table as a fourth column.

Third: **"Key Facts"** (L65–69) is an orphan — three bullets stranded between the sizing framework and the mistakes list. Dissolve it; each fact belongs next to the claim it supports.

---

## B. New numbers to add

All figures below are sourced and dated. Full provenance in the two workup files.

### B1. Replace the stage table's missing quantitative row — **add a benchmark table**

Drop in immediately after the existing stage table, replacing the orphaned "Key Facts" section:

> ### What do these rounds actually look like in 2026?
>
> | | Pre-seed | Seed | Series A |
> |---|---|---|---|
> | Median US round | ~$1M (avg *instrument* $276K) | ~$3M | $15M |
> | Interquartile range | most deals under $2.5M | $1M – $5.6M | $7M – $25M |
> | Instrument | 93% SAFE; 91% of those post-money; 94% capped | SAFE or priced | priced preferred |
> | Median founder ownership after | — | ~56% | 36% |
> | Time to next round | *no reliable public figure* | **>2 years** to Series A |  |
> | Odds of reaching the next priced round | — | **16–24%** (2024 / 2023 cohorts) | — |
>
> Sources: round sizes and graduation — Crunchbase (Gené Teare, 2026-05-26); instruments — Carta *State of Pre-Seed Q2 2026* (2026-08-13) and *SAFE valuation caps* (2026-08-25); ownership — Carta *Founder Ownership Report 2026* (2026-03-12).
>
> **Read the spread, not the median.** In Q1 2026 the 90th-percentile seed valuation was ~4x the median, and the top-decile Series A was ~5x the median (Carta). A median is the midpoint of two markets that barely touch: an AI foundational-model Series A priced at a ~$300M median against ~$55M for a non-AI Series A. Carta's own language is that these "are not comparable markets."

*Why this matters:* the existing page tells a founder how to think but gives them nothing to check themselves against. This table is the single highest-value addition.

### B2. New section — the graduation collapse (currently absent entirely)

The page never mentions **how long stages last or how often companies advance**. This is a real gap for a page organized around stages. Insert after the sizing framework:

> ### How long does a stage last, and what are the odds?
>
> Through 2020, a majority of US startups raising a $1M+ seed went on to a later round or an exit — Crunchbase puts the typical graduation rate at **55% or higher**. For the 2023 seed cohort it is **24%**. For 2024, **16%**. Some of that decline is measurement artifact — recent cohorts have had less time — but the interval itself has stretched past **two years**, so the censoring and the deterioration compound rather than cancel.
>
> Two consequences for round sizing:
>
> 1. **The standard "raise 18–24 months of runway" heuristic is now shorter than the median seed-to-Series-A interval.** Following it is, arithmetically, a plan to run out of money mid-process.
> 2. **The Series A evidence bar moved.** The $1M ARR convention is out of date; Andy McLoughlin of Uncork Capital, whose own average seed check grew from ≤$2.5M to $4.5M over roughly 18 months, puts the current bar at **$2–4M ARR** (Crunchbase, 2026-05-26).

This also gives the §5 sizing framework something it currently lacks — a reason the "cash buffer" term is not optional.

### B3. Upgrade the SAFE-dilution mistake from assertion to mechanism

Current bullet (L76) says cumulative SAFE dilution is easy to miss. True but generic. Replace with the mechanism:

> - **Ignoring cumulative SAFE dilution.** The mechanism is specific: **post-money SAFEs do not dilute each other.** Each new SAFE's ownership is fixed at signing, so the dilution lands on founders and the option pool, not on prior SAFE holders. Because 93% of pre-seed rounds are SAFEs and 91% of those are post-money (Carta, Q2 2026), this is now the default case, not an edge case — and Carta notes that pre-seed rounds above $2.5M "typically involve ten or more instruments stacked together." Ten instruments at rising caps is ten separate claims on the founders' stake, none of which appears on the cap table until the priced round. Median valuation caps on SAFEs above $2.5M reached **$35M in Q2 2026, up 40% year over year**, with the 90th percentile reaching **$100M**. A cap is a promise to grow into a number; model the conversion before you sign, not at the term sheet.

### B4. Put a number on the "capital-intensive companies" breakdown

The §"When does the stage framework break down?" bullet on capital-intensive companies is currently qualitative. Carta has published the quantitative version:

> - **Capital-intensive and regulated companies.** Biotech, climate, hardware, and infrastructure can raise large rounds pre-revenue because technical or regulatory proof is the relevant milestone — a software ARR threshold misclassifies them. The cost shows up in ownership: at Series A, founders in **physical industries hold a median 30.5% of their company, against 37.5% for digital industries** (Carta, *Founder Ownership Report 2026*). Seven percentage points is not a rounding error, and round sizes alone do not explain it.

### B5. Two smaller factual upgrades

- **L67 is stale.** The page cites Carta's *State of Pre-Seed Q1 2026*. Q2 2026 published 2026-08-13 and tells a sharper story: **$3.19B across 11,500+ instruments, against $3.22B across 14,825 a year earlier** — flat dollars, ~22% fewer deals, and a record average instrument size of $276K. The pre-seed market is concentrating, not growing. Also worth noting: AI's share of pre-seed dollars is **flat at 49% in H1 2026** vs 50% for full-year 2025 — Carta's read is that it is "perhaps plateauing." That is a more useful fact than "60% of all venture dollars went to AI," because it tells a pre-seed founder the tailwind has stopped accelerating.
- **FAQ, "Does a higher valuation always help founders?"** — anchor the down-round warning: the down-round rate fell to **11.4% in Q1 2026**, back to 2019–20 levels (Carta). Down rounds are currently *rare*, which makes a high cap feel safer than it is; the risk of over-pricing right now is not a down round, it is arriving at a priced round with a cap table too crowded to clear.

---

## C. The argument the page is missing

Everything above sharpens what the draft already says. This is the one genuinely new argument, and it is the piece only Sarah can write.

The page treats capital-intensive companies as an **exception to the stage framework**. The stronger claim is that they are subject to a **different financing architecture entirely** — and that the ladder is optional, not merely ill-fitting.

Proposed new section, placed after "When does the stage framework break down?":

> ### Not every cost should be financed with equity
>
> The stage ladder was built for businesses whose marginal cost is near zero. For a company that must buy, install, or operate physical assets, it prices two very different risks identically.
>
> Split the next round's spend into two buckets:
>
> - **Uncollateralizable** — the physics, the algorithms, the first reference deployment, the team. Nobody will lend against this. Venture equity is correctly priced for it.
> - **Collateralizable** — everything downstream of a signed offtake or a contracted deployment. This is an asset with a cash-flow profile a lender can underwrite. Paying venture prices for it is a category error.
>
> The evidence that this is not theoretical: Carta's Q1 2026 market review singles out hardware as "the quiet winner," observing that **non-dilutive debt is letting hardware founders build before they raise, arriving at institutional rounds with sophisticated cap tables and less dilution than prior generations.** The structure is visible in the market — ai&, an AI infrastructure platform, launched in March 2026 with **$50M of seed equity alongside more than $2B of separately committed data-center capital**, with operational assets already serving design partners.
>
> The practical question is therefore not *"what stage am I?"* but *"what fraction of my next 24 months of spend is uncollateralizable?"* — then raise the smallest equity round that covers only that, and finance the rest against contracted cash flows.
>
> Two honest caveats. First, the threshold matters: a deployment becomes financeable at a specific combination of contract length and counterparty credit quality, and below that line the debt simply is not available at any sane price. Second, investor psychology cuts both ways — some read a smaller equity round plus structured debt as capital discipline, others read it as insufficient conviction.

**Before publishing this section, you need to answer from your own operating experience:** at what contract size and counterparty quality does a fiber-sensing deployment actually become financeable, and what did you in fact pay in dilution for capex-adjacent spend versus what the same dollars would have cost as debt? A concrete before/after is what makes this section unlike every other funding-stages explainer on the internet.

---

## D. Density edits, line by line

| Line(s) | Action | Words saved |
|---|---|---|
| L39 | Delete "The table describes common patterns, not gates." — redundant with Core rule | ~10 |
| L41–47 | Compress §"Why does the distinction matter" from 3 prose paragraphs to 3 lines, or fold into stage table as a column | ~180 |
| L61 | Cut the securities-law restatement to one sentence + link; it repeats L73 | ~40 |
| L65–69 | Dissolve "Key Facts"; relocate each fact to the claim it supports | ~0 (redistributed) |
| L74 | Delete "Defining the stage by check size" bullet — now covered by the benchmark table's spread commentary | ~35 |
| L93–95 | Delete "Can I skip a stage" FAQ — fourth restatement of the thesis | ~45 |
| — | **Reclaimed budget for new material** | **~310 words** |

Additional density notes:

- **Cut hedges.** "usually," "commonly," "can," and "may" appear ~20 times. Legal caution belongs in the educational note at the bottom, which already does that job well. In the body, a hedged sentence with a source is weaker than an unhedged sentence with a source and a date.
- **Every number needs a date inline**, not just a link. "Median seed $3M" is meaningless in eighteen months; "median US seed ~$3M (Crunchbase, May 2026)" ages gracefully.
- **Front-load the FAQ answers.** "How much should I raise?" currently opens with a definition and lands the answer in sentence two.

---

## E. Frontmatter

```yaml
lastUpdated: "2026-08-26"
readingTime: 13
```

Consider adding `pre-seed` benchmark keywords to `tags` — the benchmark table is the part of this page most likely to earn links.

---

## F. Do not use

Searches on AI-infrastructure seed benchmarks surface `cyberventuresignal.com`, which publishes precise, plausible, entirely uncorroborated funding rounds ("NovusCompute, $6.5M from Greylock, $2.1M ARR"). No trace in TechCrunch, Crunchbase, or the firms' own sites. Almost certainly synthetic. Several other 2026 "benchmark" sites in this niche have the same smell — if a figure appears only on a domain you have never heard of, it is not a figure.

---

## Sources for all proposed additions

- [Carta, *State of Pre-Seed: Q2 2026*](https://carta.com/data/state-of-pre-seed-q2-2026/) — 2026-08-13
- [Carta, *Founder Ownership Report 2026*](https://carta.com/data/founder-ownership-2026/) — 2026-03-12
- [Carta, *SAFE valuation caps, Q2 2026*](https://carta.com/data/safe-valuation-caps-q2-2026/) — 2026-08-25
- [Carta, *State of Private Markets: Q1 2026*](https://carta.com/data/state-of-private-markets-q1-2026/) — 2026-05-29
- [Crunchbase News, Gené Teare, *Seed Deals Keep Getting Bigger As Odds Of Reaching Series A Fall*](https://news.crunchbase.com/seed/data-bigger-deals-longer-seriesa-2026/) — 2026-05-26
- [ai& launch, $50M seed + $2B infrastructure capital](https://natlawreview.com/press-releases/ai-launches-50m-seed-round-2b-infrastructure-capital-scale-vertically) — Mar 2026
