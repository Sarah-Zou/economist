export type WikiHubPhase = 'P1' | 'P2' | 'P3'

export interface WikiHubTopic {
  title: string
  slug: string
  summary: string
  phase: WikiHubPhase
}

export interface WikiHubGroup {
  title: string
  description: string
  topicSlugs: string[]
}

export interface WikiHubConfig {
  slug:
    | 'business-models'
    | 'strategy'
    | 'go-to-market'
    | 'economics-for-founders'
    | 'ai-economics'
    | 'unit-economics'
  categorySlug: string
  basePath: string
  title: string
  shortTitle: string
  areaLabel: string
  description: string
  intro: string
  guidingQuestion: string
  lastUpdated: string
  heroImage?: string
  startHere: string[]
  topics: WikiHubTopic[]
  groups: WikiHubGroup[]
}

export const BUSINESS_MODELS_HUB: WikiHubConfig = {
  slug: 'business-models',
  categorySlug: 'business-models',
  basePath: '/wiki/business-models',
  title: 'Business Models Wiki',
  shortTitle: 'Business Models',
  areaLabel: 'Business model library',
  description:
    'A founder-focused guide to choosing how a company creates, delivers, and captures value—from services and APIs to platforms, marketplaces, and AI-native models.',
  intro:
    'Use this hub to compare operating models, understand where margin and defensibility come from, and choose an architecture that fits the product, customer, and cost structure.',
  guidingQuestion:
    'How should this company deliver value—and where should revenue and margin accrue?',
  lastUpdated: '2026-08-24',
  startHere: ['saas', 'managed-services', 'api-as-a-product', 'marketplace-model'],
  topics: [
    {
      title: 'Managed Services',
      slug: 'managed-services',
      summary:
        'When people, process, and expertise are part of the product—and how to protect margin.',
      phase: 'P1',
    },
    {
      title: 'API-as-a-Product',
      slug: 'api-as-a-product',
      summary:
        'Design a developer-facing product around integration value, usage, reliability, and scale.',
      phase: 'P1',
    },
    {
      title: 'Hardware-as-a-Service',
      slug: 'hardware-as-a-service',
      summary:
        'Turn equipment into a recurring offer while managing financing, service, and lifecycle risk.',
      phase: 'P1',
    },
    {
      title: 'Everything-as-a-Service (XaaS)',
      slug: 'everything-as-a-service',
      summary:
        'Understand the recurring-service pattern behind software, infrastructure, and connected products.',
      phase: 'P1',
    },
    {
      title: 'Marketplace Model',
      slug: 'marketplace-model',
      summary:
        'Create value by matching supply and demand—and build enough liquidity to make the market work.',
      phase: 'P1',
    },
    {
      title: 'Razor-and-Blades',
      slug: 'razor-and-blades',
      summary:
        'Pair a low-friction installed base with recurring, higher-margin consumables or usage.',
      phase: 'P2',
    },
    {
      title: 'Vertical SaaS',
      slug: 'vertical-saas',
      summary:
        'Build deep workflow software for one industry, then expand into payments, data, and services.',
      phase: 'P2',
    },
    {
      title: 'Open-Source Business Models',
      slug: 'open-source-business-models',
      summary:
        'Translate adoption and community trust into support, cloud, enterprise, or usage revenue.',
      phase: 'P2',
    },
    {
      title: 'AI-Native Business Models',
      slug: 'ai-native-business-models',
      summary:
        'Match automation, variable compute cost, and outcome value to a durable commercial model.',
      phase: 'P2',
    },
    {
      title: 'SaaS',
      slug: 'saas',
      summary:
        'Understand the recurring software model, its operating leverage, and its retention logic.',
      phase: 'P2',
    },
    {
      title: 'Platform vs. Pipeline',
      slug: 'platform-business-model',
      summary:
        'Compare linear value chains with ecosystems that enable interactions among participants.',
      phase: 'P2',
    },
    {
      title: 'Direct-to-Consumer (D2C)',
      slug: 'direct-to-consumer',
      summary:
        'Own the customer relationship while carrying acquisition, fulfillment, and retention risk.',
      phase: 'P3',
    },
    {
      title: 'Advertising Model',
      slug: 'advertising-model',
      summary:
        'Monetize attention or intent without losing sight of audience quality and advertiser outcomes.',
      phase: 'P3',
    },
  ],
  groups: [
    {
      title: 'Choose the delivery model',
      description:
        'Decide what the customer receives, who operates it, and where service responsibility sits.',
      topicSlugs: [
        'saas',
        'vertical-saas',
        'managed-services',
        'hardware-as-a-service',
        'everything-as-a-service',
      ],
    },
    {
      title: 'Choose the product boundary',
      description:
        'Decide whether the offer is a capability, an owned customer experience, a community asset, or an AI-native workflow.',
      topicSlugs: [
        'api-as-a-product',
        'direct-to-consumer',
        'open-source-business-models',
        'ai-native-business-models',
      ],
    },
    {
      title: 'Choose the revenue architecture',
      description:
        'Decide whether value moves through a pipeline, platform, marketplace, or installed base.',
      topicSlugs: [
        'marketplace-model',
        'platform-business-model',
        'razor-and-blades',
        'advertising-model',
      ],
    },
  ],
}

export const STRATEGY_HUB: WikiHubConfig = {
  slug: 'strategy',
  categorySlug: 'strategy',
  basePath: '/wiki/strategy',
  title: 'Strategy Wiki',
  shortTitle: 'Strategy',
  areaLabel: 'Strategy library',
  description:
    'A founder-focused guide to choosing where to compete, what to own, and which mechanisms can turn an early advantage into a durable position.',
  intro:
    'Use this hub to connect market entry, company boundaries, ecosystem choices, growth loops, and defensibility into one coherent set of strategic decisions.',
  guidingQuestion:
    'Where should this company compete—and what must become difficult for a rival to reproduce?',
  lastUpdated: '2026-08-24',
  heroImage: '/images/wiki-hub-hero.webp',
  startHere: ['moats', 'crossing-the-chasm', 'build-buy-partner', 'flywheel-effects'],
  topics: [
    {
      title: 'Competitive Advantage & Moats',
      slug: 'moats',
      summary:
        'Separate superior economics from the mechanism that prevents rivals from quickly eroding them.',
      phase: 'P2',
    },
    {
      title: 'Crossing the Chasm',
      slug: 'crossing-the-chasm',
      summary:
        'Move from visionary early adopters to a pragmatic beachhead that expects a complete, referenced solution.',
      phase: 'P2',
    },
    {
      title: 'Blue Ocean Strategy',
      slug: 'blue-ocean-strategy',
      summary:
        'Test new demand through coordinated changes in buyer utility, price, and cost—not novelty alone.',
      phase: 'P3',
    },
    {
      title: 'First-Mover Advantage',
      slug: 'first-mover-advantage',
      summary:
        'Ask whether early action creates an asset, position, or learning loop that followers cannot cheaply reproduce.',
      phase: 'P2',
    },
    {
      title: 'Build vs. Buy vs. Partner',
      slug: 'build-buy-partner',
      summary:
        'Choose the governance mode that preserves control of distinctive capabilities at the lowest lifecycle risk.',
      phase: 'P2',
    },
    {
      title: 'Vertical Integration',
      slug: 'vertical-integration',
      summary:
        'Own another stage of the value chain only when coordination and control outweigh market flexibility.',
      phase: 'P2',
    },
    {
      title: 'Platform Strategy & Ecosystems',
      slug: 'platform-strategy',
      summary:
        'Set openness, governance, and pricing rules that make third-party participation worth the control exchanged.',
      phase: 'P2',
    },
    {
      title: 'Flywheel Effects',
      slug: 'flywheel-effects',
      summary:
        'Design and measure a reinforcing loop in which one cycle improves an input to the next.',
      phase: 'P2',
    },
  ],
  groups: [
    {
      title: 'Choose the market position',
      description:
        'Decide where to concentrate, how to move beyond early enthusiasm, and whether timing or market creation changes the odds.',
      topicSlugs: ['crossing-the-chasm', 'blue-ocean-strategy', 'first-mover-advantage'],
    },
    {
      title: 'Choose the company boundary',
      description:
        'Decide which capabilities and value-chain stages to own and where an ecosystem creates more value than control.',
      topicSlugs: ['build-buy-partner', 'vertical-integration', 'platform-strategy'],
    },
    {
      title: 'Build a durable advantage',
      description:
        'Name the defensibility mechanism and test whether the reinforcing loop is measurable and hard to copy.',
      topicSlugs: ['moats', 'flywheel-effects'],
    },
  ],
}

export const GO_TO_MARKET_HUB: WikiHubConfig = {
  slug: 'go-to-market',
  categorySlug: 'go-to-market',
  basePath: '/wiki/go-to-market',
  title: 'Go-to-Market Wiki',
  shortTitle: 'Go-to-Market',
  areaLabel: 'GTM library',
  description:
    'A practical guide to defining a market, earning initial traction, choosing a distribution motion, and building a repeatable path from demand to retained revenue.',
  intro:
    'Use this hub to connect market selection, positioning, channels, sales mechanics, and customer success into one coherent growth system.',
  guidingQuestion:
    'Which customers should we reach, with what promise, through which repeatable motion?',
  lastUpdated: '2026-08-24',
  startHere: ['tam-sam-som', 'product-market-fit', 'positioning', 'distribution-channels'],
  topics: [
    {
      title: 'TAM, SAM, SOM',
      slug: 'tam-sam-som',
      summary:
        'Size the full opportunity, the market your offer can serve, and the share you can plausibly win.',
      phase: 'P1',
    },
    {
      title: 'Product-Market Fit',
      slug: 'product-market-fit',
      summary:
        'Recognize when a defined market pulls the product—and what evidence is stronger than enthusiasm.',
      phase: 'P2',
    },
    {
      title: 'Positioning',
      slug: 'positioning',
      summary:
        'Frame the product around the customer, alternative, differentiated value, and buying context.',
      phase: 'P2',
    },
    {
      title: 'Distribution Channels',
      slug: 'distribution-channels',
      summary:
        'Choose direct, partner, product-led, marketplace, and ecosystem paths that fit the deal.',
      phase: 'P2',
    },
    {
      title: 'Sales Funnel & Pipeline Metrics',
      slug: 'sales-funnel-metrics',
      summary:
        'Turn the revenue process into measurable stages, conversion rates, velocity, and coverage.',
      phase: 'P2',
    },
    {
      title: 'Cloud Marketplaces',
      slug: 'cloud-marketplaces',
      summary:
        'Use committed cloud spend, procurement shortcuts, and co-sell motions without surrendering control.',
      phase: 'P2',
    },
    {
      title: 'Product-Led Growth',
      slug: 'product-led-growth',
      summary:
        'Let product experience drive acquisition and expansion while preserving a sound revenue model.',
      phase: 'P2',
    },
    {
      title: 'Sales-Led vs. Product-Led',
      slug: 'sales-led-vs-product-led',
      summary:
        'Compare motions by buyer complexity, contract value, time-to-value, and implementation burden.',
      phase: 'P2',
    },
    {
      title: 'Land-and-Expand',
      slug: 'land-and-expand',
      summary:
        'Start with a credible wedge, prove value, and grow through teams, use cases, volume, or products.',
      phase: 'P2',
    },
    {
      title: 'Customer Success',
      slug: 'customer-success',
      summary:
        'Design adoption, outcomes, renewal, and expansion as part of the commercial system.',
      phase: 'P2',
    },
  ],
  groups: [
    {
      title: 'Choose the market',
      description: 'Define the opportunity and establish why this product belongs in it.',
      topicSlugs: ['tam-sam-som', 'product-market-fit', 'positioning'],
    },
    {
      title: 'Design the motion',
      description: 'Match distribution to how the customer discovers, evaluates, and buys.',
      topicSlugs: [
        'distribution-channels',
        'cloud-marketplaces',
        'product-led-growth',
        'sales-led-vs-product-led',
      ],
    },
    {
      title: 'Make growth repeatable',
      description: 'Measure the revenue engine and build retention and expansion into the path.',
      topicSlugs: ['sales-funnel-metrics', 'land-and-expand', 'customer-success'],
    },
  ],
}

export const ECONOMICS_FOR_FOUNDERS_HUB: WikiHubConfig = {
  slug: 'economics-for-founders',
  categorySlug: 'economics-for-founders',
  basePath: '/wiki/economics-for-founders',
  title: 'Economics for Founders Wiki',
  shortTitle: 'Economics for Founders',
  areaLabel: 'Applied economics library',
  description:
    'Economic frameworks for market design, incentives, network effects, competition, and the operating choices founders make.',
  intro:
    'Use this hub to understand how participants respond to one another, where feedback loops emerge, and which rules make a market more useful and durable.',
  guidingQuestion:
    'How will customers, suppliers, and competitors respond when we change the rules or the price?',
  lastUpdated: '2026-08-24',
  heroImage: '/images/editorial-analysis.webp',
  startHere: [
    'opportunity-cost',
    'marginal-cost-marginal-revenue',
    'price-elasticity',
    'network-effects',
  ],
  topics: [
    {
      title: 'Opportunity Cost',
      slug: 'opportunity-cost',
      summary:
        'Value the best alternative forgone when scarce founder time, cash, or capacity is committed.',
      phase: 'P3',
    },
    {
      title: 'Sunk Cost Fallacy',
      slug: 'sunk-cost-fallacy',
      summary:
        'Separate unrecoverable past spending from the future costs and benefits that should drive the next decision.',
      phase: 'P3',
    },
    {
      title: 'Fixed vs. Variable Costs',
      slug: 'fixed-vs-variable-costs',
      summary:
        'Classify costs by how they respond to an activity driver over a defined range and horizon.',
      phase: 'P2',
    },
    {
      title: 'Marginal Cost & Marginal Revenue',
      slug: 'marginal-cost-marginal-revenue',
      summary:
        'Compare the incremental revenue and cost caused by the next customer, workload, or capacity block.',
      phase: 'P2',
    },
    {
      title: 'Transaction Costs',
      slug: 'transaction-costs',
      summary:
        'Account for the cost of finding, negotiating, coordinating, enforcing, and exiting an exchange.',
      phase: 'P3',
    },
    {
      title: 'Price Elasticity of Demand',
      slug: 'price-elasticity',
      summary:
        'Measure how quantity demanded responds to a price change over a defined interval and market.',
      phase: 'P2',
    },
    {
      title: 'Information Asymmetry',
      slug: 'information-asymmetry',
      summary:
        'Design signals, screening, and governance when one party knows something the other cannot cheaply verify.',
      phase: 'P2',
    },
    {
      title: 'Behavioral Economics for Founders',
      slug: 'behavioral-economics',
      summary:
        'Design choices for real human attention and judgment while treating behavioral claims as testable hypotheses.',
      phase: 'P2',
    },
    {
      title: 'Game Theory & Price Wars',
      slug: 'game-theory-price-wars',
      summary:
        'Evaluate a competitive move after likely rival responses, contribution effects, and runway risk.',
      phase: 'P2',
    },
    {
      title: 'Economies of Scale',
      slug: 'economies-of-scale',
      summary:
        'Test whether producing more quality-adjusted output actually lowers long-run average cost.',
      phase: 'P2',
    },
    {
      title: 'Switching Costs & Lock-In',
      slug: 'switching-costs',
      summary:
        'Measure the loss, effort, delay, or risk customers expect when replacing one solution with another.',
      phase: 'P2',
    },
    {
      title: 'Network Effects',
      slug: 'network-effects',
      summary:
        'Identify when another relevant participant changes user value—and when the loop saturates or turns negative.',
      phase: 'P2',
    },
    {
      title: 'Two-Sided Markets',
      slug: 'two-sided-markets',
      summary:
        'Design for cross-side network effects, liquidity, price allocation, and marketplace governance.',
      phase: 'P1',
    },
    {
      title: 'Winner-Take-All Dynamics',
      slug: 'winner-take-all-dynamics',
      summary:
        'Test whether feedback loops are strong, global, and protected from multi-homing enough for a market to tip.',
      phase: 'P2',
    },
  ],
  groups: [
    {
      title: 'Make the next decision',
      description:
        'Put scarce resources, future trade-offs, and the economics of the next unit on the same decision frame.',
      topicSlugs: [
        'opportunity-cost',
        'sunk-cost-fallacy',
        'fixed-vs-variable-costs',
        'marginal-cost-marginal-revenue',
        'transaction-costs',
      ],
    },
    {
      title: 'Predict market response',
      description:
        'Understand how buyers and competitors react when information, choice architecture, or price changes.',
      topicSlugs: [
        'price-elasticity',
        'information-asymmetry',
        'behavioral-economics',
        'game-theory-price-wars',
      ],
    },
    {
      title: 'Design for scale and feedback',
      description:
        'Test the cost, retention, and participation mechanisms that can make an advantage compound.',
      topicSlugs: [
        'economies-of-scale',
        'switching-costs',
        'network-effects',
        'two-sided-markets',
        'winner-take-all-dynamics',
      ],
    },
  ],
}

export const AI_ECONOMICS_HUB: WikiHubConfig = {
  slug: 'ai-economics',
  categorySlug: 'ai-economics',
  basePath: '/wiki/ai-economics',
  title: 'AI Economics Wiki',
  shortTitle: 'AI Economics',
  areaLabel: 'AI economics library',
  description:
    'A founder-focused guide to AI product boundaries, compute costs, metering, margins, and the evidence required for a defensible data advantage.',
  intro:
    'Use this hub to connect model architecture and product behavior to cost per successful outcome, pricing, gross margin, and long-run defensibility.',
  guidingQuestion:
    'What does each successful AI outcome cost—and which part of the system can improve faster than rivals can copy it?',
  lastUpdated: '2026-08-24',
  heroImage: '/images/editorial-analysis.webp',
  startHere: [
    'inference-vs-training-costs',
    'gpu-compute-economics',
    'token-economics',
    'ai-unit-economics',
  ],
  topics: [
    {
      title: 'Copilots vs. Agents',
      slug: 'copilots-vs-agents',
      summary:
        'Choose whether AI advises a responsible human or acts inside a defined authority boundary.',
      phase: 'P2',
    },
    {
      title: 'AI-as-a-Service',
      slug: 'ai-as-a-service',
      summary:
        'Give customers managed access to AI capability without making them own the model and serving stack.',
      phase: 'P2',
    },
    {
      title: 'Inference vs. Training Costs',
      slug: 'inference-vs-training-costs',
      summary:
        'Separate periodic investment in model capability from the compute spent each time that capability is used.',
      phase: 'P2',
    },
    {
      title: 'GPU & Compute Economics',
      slug: 'gpu-compute-economics',
      summary:
        'Translate capacity, utilization, throughput, and reliability into cost per successful customer outcome.',
      phase: 'P2',
    },
    {
      title: 'Token Economics & Metering',
      slug: 'token-economics',
      summary:
        'Connect provider usage, successful customer work, price, and margin through auditable metering.',
      phase: 'P2',
    },
    {
      title: 'AI Unit Economics & Gross Margins',
      slug: 'ai-unit-economics',
      summary:
        'Measure the revenue and directly attributable cost of delivering one successful AI outcome.',
      phase: 'P2',
    },
    {
      title: 'Data Moats',
      slug: 'data-moats',
      summary:
        'Test whether lawful, hard-to-replicate data creates better outcomes and a repeatable acquisition loop.',
      phase: 'P1',
    },
  ],
  groups: [
    {
      title: 'Choose the product boundary',
      description:
        'Decide how much autonomy the product should have and how customers consume the underlying capability.',
      topicSlugs: ['copilots-vs-agents', 'ai-as-a-service'],
    },
    {
      title: 'Model compute and metering',
      description:
        'Trace training, inference, capacity, and usage units from infrastructure through the customer bill.',
      topicSlugs: ['inference-vs-training-costs', 'gpu-compute-economics', 'token-economics'],
    },
    {
      title: 'Protect margin and advantage',
      description:
        'Measure cost per outcome, then test whether proprietary data creates an improvement loop rivals cannot cheaply reproduce.',
      topicSlugs: ['ai-unit-economics', 'data-moats'],
    },
  ],
}

export const UNIT_ECONOMICS_HUB: WikiHubConfig = {
  slug: 'unit-economics',
  categorySlug: 'unit-economics',
  basePath: '/wiki/unit-economics',
  title: 'Unit Economics Wiki',
  shortTitle: 'Unit Economics',
  areaLabel: 'Unit economics library',
  description:
    'A founder-focused guide to acquisition, retention, margin, and capital-efficiency metrics—from CAC and LTV to burn multiple and the Rule of 40.',
  intro:
    'Use this hub to connect customer-level economics to company-level growth, then test whether scale improves or weakens the business.',
  guidingQuestion:
    'Does each unit of growth create durable gross profit—and can the company fund the path?',
  lastUpdated: '2026-08-24',
  startHere: [
    'customer-acquisition-cost',
    'customer-lifetime-value',
    'ltv-cac-ratio',
    'cac-payback-period',
  ],
  topics: [
    {
      title: 'Cohort Analysis',
      slug: 'cohort-analysis',
      summary:
        'Separate customers by start period or behavior to see retention, spend, and margin clearly.',
      phase: 'P2',
    },
    {
      title: 'Customer Acquisition Cost (CAC)',
      slug: 'customer-acquisition-cost',
      summary:
        'Measure the fully loaded cost of acquiring a new customer for a defined segment and period.',
      phase: 'P3',
    },
    {
      title: 'Customer Lifetime Value (LTV / CLV)',
      slug: 'customer-lifetime-value',
      summary:
        'Estimate the gross profit a customer contributes over the economically relevant relationship.',
      phase: 'P3',
    },
    {
      title: 'LTV:CAC Ratio',
      slug: 'ltv-cac-ratio',
      summary:
        'Compare customer value with acquisition cost without hiding timing, segment, or model risk.',
      phase: 'P3',
    },
    {
      title: 'CAC Payback Period',
      slug: 'cac-payback-period',
      summary: 'Calculate how long contribution margin takes to recover acquisition spend.',
      phase: 'P3',
    },
    {
      title: 'ARR & MRR',
      slug: 'arr-mrr',
      summary:
        'Normalize recurring revenue while keeping bookings, usage, services, and one-time fees separate.',
      phase: 'P3',
    },
    {
      title: 'Churn Rate',
      slug: 'churn-rate',
      summary:
        'Measure lost customers or revenue with the right denominator, interval, and cohort context.',
      phase: 'P3',
    },
    {
      title: 'Gross Margin',
      slug: 'gross-margin',
      summary:
        'Identify the direct cost of delivering revenue and the operating leverage available at scale.',
      phase: 'P3',
    },
    {
      title: 'Contribution Margin',
      slug: 'contribution-margin',
      summary:
        'Understand what remains after the variable costs tied to serving and growing a unit.',
      phase: 'P3',
    },
    {
      title: 'NRR & GRR',
      slug: 'net-revenue-retention',
      summary:
        'Separate retained revenue from expansion to understand the health of the installed base.',
      phase: 'P3',
    },
    {
      title: 'Burn Rate & Runway',
      slug: 'burn-rate-runway',
      summary: 'Translate cash consumption into decision time under a stated operating plan.',
      phase: 'P3',
    },
    {
      title: 'Rule of 40',
      slug: 'rule-of-40',
      summary:
        'Use a growth-plus-profitability heuristic with careful definitions and stage context.',
      phase: 'P3',
    },
    {
      title: 'Burn Multiple',
      slug: 'burn-multiple',
      summary: 'Compare net cash burn with new recurring revenue to assess growth efficiency.',
      phase: 'P3',
    },
    {
      title: 'Magic Number',
      slug: 'magic-number',
      summary: 'Relate sales and marketing spend to the recurring revenue it appears to create.',
      phase: 'P3',
    },
  ],
  groups: [
    {
      title: 'Read the customer base',
      description:
        'Use recurring-revenue and cohort measures to see retention, contraction, and expansion clearly.',
      topicSlugs: ['cohort-analysis', 'arr-mrr', 'churn-rate', 'net-revenue-retention'],
    },
    {
      title: 'Measure the unit',
      description:
        'Connect acquisition cost and customer value to the margins and timing that make growth economic.',
      topicSlugs: [
        'customer-acquisition-cost',
        'customer-lifetime-value',
        'ltv-cac-ratio',
        'cac-payback-period',
        'gross-margin',
        'contribution-margin',
      ],
    },
    {
      title: 'Capital efficiency',
      description: 'Judge whether the pace and quality of growth justify the cash required.',
      topicSlugs: ['burn-rate-runway', 'burn-multiple', 'magic-number', 'rule-of-40'],
    },
  ],
}

export const WIKI_HUB_CONFIGS = [
  BUSINESS_MODELS_HUB,
  STRATEGY_HUB,
  GO_TO_MARKET_HUB,
  ECONOMICS_FOR_FOUNDERS_HUB,
  AI_ECONOMICS_HUB,
  UNIT_ECONOMICS_HUB,
]

export function getWikiHubConfig(slug: string): WikiHubConfig | undefined {
  return WIKI_HUB_CONFIGS.find((hub) => hub.slug === slug)
}
