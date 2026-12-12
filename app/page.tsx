import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import {
  advisory,
  buildCredit,
  diagnostic,
  growthBuild,
  pricingBuild,
} from '@/lib/consultingOffers'
import FAQList from '@/components/FAQList'
import { samplePricingNote } from '@/lib/pricingNote'

const PRIMARY_CTA_HREF = '/diagnostic-note'
const SECONDARY_CTA_HREF = '/book'
const HOME_SOCIAL_IMAGE = 'https://sarahzou.com/images/og-home-norm.png'

const credentials = [
  {
    number: '01',
    category: 'Academic training',
    title: 'PhD, Economics',
    detail: 'Rutgers University',
  },
  {
    number: '02',
    category: 'Economic research',
    title: 'NBER & World Bank',
    detail: 'Applied research across markets and institutions',
  },
  {
    number: '03',
    category: 'Operating perspective',
    title: 'Infrastructure, finance & consulting',
    detail: 'Operator experience; formerly Citigroup and Capgemini',
  },
]

const decisionFocus = [
  {
    number: '01',
    title: 'Pricing architecture',
    description:
      'A model that reflects how customers receive value and how the product creates cost.',
  },
  {
    number: '02',
    title: 'Value metric selection',
    description:
      'A clear basis for charging across usage, credits, capacity, outcomes, or hybrid models.',
  },
  {
    number: '03',
    title: 'Packaging and GTM',
    description:
      'Offers that technical buyers can evaluate, adopt, and expand without unnecessary friction.',
  },
  {
    number: '04',
    title: 'Unit economics',
    description: 'Cost floors, margin logic, and commercial assumptions that hold up in diligence.',
  },
]

const engagementOutputs = [
  'A defensible value metric',
  'Pricing and packaging recommendation',
  'Unit-economics and cost-floor view',
  'Prioritized commercial decisions',
]

const otherEngagements = [
  { ...pricingBuild, sub: 'Pricing structure, packaging and rollout plan' },
  { ...growthBuild, sub: 'Unit economics, forecasts and metrics for investor conversations' },
  { ...advisory, sub: 'Ongoing support for pricing, forecasting and board decisions' },
]

const publishedWork = [
  {
    label: 'Pricing & Monetization Wiki',
    sub: 'An open reference library for pricing, packaging, and monetization decisions.',
    href: '/wiki/pricing',
    type: 'Reference library',
  },
  {
    label: 'Startup Fundraising Library',
    sub: 'Clear explanations of funding mechanics, instruments, valuation, and dilution.',
    href: '/fundraising',
    type: 'Reference library',
  },
  {
    label: 'Research Notes',
    sub: 'Published analysis on pricing, unit economics, and commercial strategy for infrastructure founders.',
    href: '/newsletter',
    type: 'Selected writing',
  },
]

const faqItems = [
  {
    q: 'What kinds of commercial questions do you work on?',
    a: 'I help founders decide what to charge for, how to package usage or credits, and when a paid pilot makes sense. I also model delivery costs, margins and growth so you can explain those decisions to buyers and investors.',
  },
  {
    q: 'How should I start?',
    a: 'Send me one pricing question. I’ll reply with a free one-page pricing note in 1–2 business days. You can act on it yourself or ask about a paid engagement.',
  },
  {
    q: 'What does it cost?',
    a: `The pricing note is free. The ${diagnostic.name} costs ${diagnostic.fee} for ${diagnostic.duration}. ${buildCredit} The ${pricingBuild.name} costs ${pricingBuild.fee} and the ${growthBuild.name} costs ${growthBuild.fee}. ${advisory.name} is ${advisory.fee} per month with a ${advisory.minimum}.`,
  },
]

export const metadata: Metadata = {
  title:
    'Pricing & Commercial Strategy for AI-Infrastructure & Data-Platform Companies | Sarah Zou, PhD',
  description:
    'Pricing, packaging, and unit-economics strategy for AI-infrastructure, API, and data-platform founders (Seed-Series B). Start with a free one-page pricing note.',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://sarahzou.com',
  },
  openGraph: {
    title:
      'Pricing & Commercial Strategy for AI-Infrastructure & Data-Platform Companies | Sarah Zou, PhD',
    description:
      'Pricing, packaging, and unit-economics strategy for AI-infrastructure, API, and data-platform founders (Seed-Series B). Start with a free one-page pricing note.',
    type: 'website',
    url: 'https://sarahzou.com',
    images: [HOME_SOCIAL_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'Pricing & Commercial Strategy for AI-Infrastructure & Data-Platform Companies | Sarah Zou, PhD',
    description:
      'Pricing, packaging, and unit-economics strategy for AI-infrastructure, API, and data-platform founders (Seed-Series B). Start with a free one-page pricing note.',
    images: [HOME_SOCIAL_IMAGE],
  },
}

export default function Home() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    url: 'https://sarahzou.com',
    mainEntity: faqItems.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }

  return (
    <>
      <div id="home-norm" className="overflow-hidden bg-page text-text">
        <section
          className="relative isolate overflow-hidden bg-[#09161e]"
          aria-labelledby="home-hero-title"
        >
          <div className="absolute inset-x-0 top-[15px] h-[310px] sm:top-0 sm:h-full">
            <Image
              src="/images/hero-social-card-style-v4.webp"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-[94%_center] sm:object-[69%_center] md:object-[62%_center] lg:object-[52%_center]"
              priority
            />
            <div
              className="absolute inset-0 bg-[linear-gradient(0deg,#09161e_0%,rgba(9,22,30,0.94)_21%,transparent_47%,transparent_72%,rgba(9,22,30,1)_100%)] sm:bg-[linear-gradient(90deg,rgba(9,22,30,0.85)_0%,rgba(9,22,30,0.58)_41%,transparent_72%)]"
              aria-hidden
            />
            <div
              className="absolute inset-0 hidden bg-[linear-gradient(180deg,rgba(9,22,30,0.7),transparent_25%,transparent_65%,rgba(9,22,30,0.4))] sm:block"
              aria-hidden
            />
          </div>

          <div className="section-shell relative flex items-center pb-9 pt-[216px] sm:min-h-[620px] sm:pb-16 sm:pt-32 lg:min-h-[clamp(660px,54vw,840px)] lg:pb-20 lg:pt-40">
            <div className="text-white sm:w-[60%] lg:max-w-[41rem]">
              <p className="hidden text-[11px] font-medium uppercase tracking-[0.2em] text-white/80 sm:block">
                Sarah Zou, PhD &middot; Economist &amp; operator
              </p>
              <h1
                id="home-hero-title"
                className="max-w-[30rem] font-serif-playfair text-[clamp(2rem,9.2vw,2.6rem)] text-white sm:mt-6 sm:max-w-none sm:text-[clamp(2.4rem,4.55vw,4.25rem)]"
              >
                Pricing and packaging for AI infrastructure, APIs and data platforms.
              </h1>
              <p className="mt-4 max-w-[31rem] text-[16px] leading-[1.55] text-white/90 sm:mt-6 sm:text-[18px] sm:leading-[1.7]">
                I help founders choose what to charge for, set usage limits and protect margins as
                customers grow.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3 sm:mt-8">
                <Link
                  href={PRIMARY_CTA_HREF}
                  className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-control bg-page px-5 py-3 text-[15px] font-semibold text-ink transition-colors hover:bg-white focus-visible:outline-offset-4"
                >
                  Request a free pricing note
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </Link>
                <Link
                  href="/consulting"
                  className="inline-flex min-h-11 items-center text-[15px] font-medium text-white underline decoration-white/60 underline-offset-8 hover:decoration-white"
                >
                  View services and fees
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-border-soft" aria-labelledby="free-note-title">
          <div className="section-shell grid gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="kicker-accent">Free pricing note</p>
              <h2 id="free-note-title" className="mt-4">
                One question, one page.
              </h2>
              <p className="mt-5 max-w-[30rem] copy">
                Send me the pricing decision you’re weighing. In 1–2 business days, I’ll email you
                what stands out, a useful comparison and one step to try. No call or purchase
                required.
              </p>
              <Link href={PRIMARY_CTA_HREF} className="display-link mt-5 min-h-11">
                Send my question <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <div className="border-t border-border pt-9 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0">
              <p className="kicker">Illustrative example</p>
              <h3 className="mt-4 font-serif-playfair text-[27px] font-medium leading-tight tracking-normal sm:text-[30px]">
                “{samplePricingNote.question}”
              </h3>
              <p className="mt-4 text-[16px] leading-[1.7] text-text-muted">
                About seven points came from better contribution margins. The rest depends on
                volume. I’d test the discount at the minimum usage the buyer will commit to.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-6">
                {/* Native links preserve the section when Next has prefetched the page without a hash. */}
                <a href={samplePricingNote.href} className="display-link min-h-11">
                  Read the sample note <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
                <a
                  href={samplePricingNote.calculation}
                  className="text-link inline-flex min-h-11 items-center"
                >
                  See the calculation
                </a>
              </div>
            </div>
          </div>
        </section>

        <section
          className="border-b border-border-soft"
          aria-labelledby="selected-credentials-title"
        >
          <div className="section-shell py-16 sm:py-20 lg:py-24">
            <div className="grid gap-8 border-b border-border-soft pb-12 lg:grid-cols-[0.55fr_1.45fr] lg:gap-20">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-text-subtle">
                Selected credentials
              </p>
              <div>
                <h2
                  id="selected-credentials-title"
                  className="max-w-[43rem] font-serif-playfair text-ink"
                >
                  Research depth, quantitative training, and operating context.
                </h2>
                <p className="mt-5 max-w-[40rem] text-[15px] leading-[1.8] text-text-muted sm:text-[16px]">
                  A background built to connect economic reasoning with the commercial decisions
                  technical companies face in practice.
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-3">
              {credentials.map((credential, index) => (
                <article
                  key={credential.title}
                  className={`py-8 sm:px-6 lg:py-10 ${
                    index > 0 ? 'border-t border-border-soft sm:border-l sm:border-t-0' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-text-subtle">
                      {credential.category}
                    </p>
                    <span className="text-[11px] tracking-[0.14em] text-text-subtle">
                      {credential.number}
                    </span>
                  </div>
                  <h3 className="mt-7 font-serif-playfair text-[23px] font-medium leading-[1.18] tracking-[-0.01em] text-ink">
                    {credential.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.7] text-text-muted">
                    {credential.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-ink text-white">
          <div className="grid lg:grid-cols-[0.78fr_1.22fr]">
            <figure className="relative min-h-[420px] overflow-hidden lg:min-h-full">
              <Image
                src="/images/editorial-infrastructure.webp"
                alt="Architectural detail of modern data infrastructure and cooling systems"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0 bg-[linear-gradient(0deg,rgba(12,25,32,0.38),rgba(12,25,32,0.02))]"
                aria-hidden
              />
              <figcaption className="absolute bottom-5 left-5 right-5 border-t border-white/30 pt-3 text-[11px] uppercase tracking-[0.16em] text-white/[0.65]">
                The economics begin at the physical layer
              </figcaption>
            </figure>

            <div className="px-5 py-20 sm:px-7 sm:py-24 lg:px-16 lg:py-28 xl:px-20">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/[0.55]">
                Paid engagement
              </p>
              <h2 className="mt-5 font-serif-playfair text-white">The {diagnostic.name}</h2>
              <p className="mt-6 max-w-[35rem] text-[16px] leading-[1.8] text-white/80 sm:text-[17px]">
                I’ll review your costs and how customers use your product, then recommend a pricing
                and packaging model your team can put into practice.
              </p>
              <p className="mt-7 font-serif-playfair text-[28px]">
                {diagnostic.fee} fixed fee &middot; {diagnostic.duration}
              </p>
              <p className="mt-2 max-w-[32rem] text-[15px] leading-[1.7] text-white/80">
                {buildCredit}
              </p>
              <a
                href={diagnostic.href}
                className="display-link mt-5 min-h-11 text-white hover:text-brand-soft"
              >
                Explore the paid diagnostic <ArrowRight className="h-4 w-4" aria-hidden />
              </a>

              <ol className="mt-8 border-t border-white/[0.18]">
                {engagementOutputs.map((item, index) => (
                  <li
                    key={item}
                    className="flex items-center justify-between gap-8 border-b border-white/[0.18] py-5"
                  >
                    <span className="text-[16px] leading-[1.5] text-white/[0.85]">{item}</span>
                    <span className="text-[12px] tracking-[0.16em] text-white/[0.38]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section>
          <div className="section-shell py-20 sm:py-24 lg:py-32">
            <div className="grid gap-10 border-b border-border-soft pb-14 lg:grid-cols-[0.55fr_1.45fr] lg:gap-20">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-text-subtle">
                Decisions I help with
              </p>
              <h2 className="max-w-[45rem] font-serif-playfair text-ink">
                The commercial layer should be as carefully engineered as the product.
              </h2>
            </div>

            <div className="grid sm:grid-cols-2">
              {decisionFocus.map((item, index) => (
                <article
                  key={item.number}
                  className={`grid grid-cols-[2.5rem_1fr] gap-4 py-9 sm:gap-6 sm:px-7 lg:py-11 ${
                    index > 0 ? 'border-t border-border-soft sm:border-t-0' : ''
                  } ${index % 2 === 1 ? 'sm:border-l sm:border-border-soft' : ''} ${
                    index > 1 ? 'sm:border-t sm:border-border-soft' : ''
                  }`}
                >
                  <span className="text-[12px] tracking-[0.14em] text-text-subtle">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="text-[18px] font-medium text-ink">{item.title}</h3>
                    <p className="mt-3 max-w-[30rem] text-[15px] leading-[1.75] text-text-muted">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-surface">
          <div className="section-shell grid gap-14 py-20 sm:py-24 lg:grid-cols-[0.78fr_1.22fr] lg:gap-24 lg:py-32">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-text-subtle">
                Why this practice
              </p>
              <h2 className="mt-5 font-serif-playfair text-ink">
                I work through these decisions as an operator.
              </h2>
              <figure className="mt-10">
                <div className="relative aspect-[3/2] overflow-hidden">
                  <Image
                    src="/images/editorial-analysis.webp"
                    alt="Analytical work in progress with models, charts, and written annotations"
                    fill
                    sizes="(min-width: 1024px) 430px, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-4 border-t border-border-subtle pt-3 text-[11px] uppercase tracking-[0.16em] text-text-subtle">
                  Recommendations grounded in the model, not a template
                </figcaption>
              </figure>
            </div>
            <div className="max-w-[43rem]">
              <p className="text-[17px] leading-[1.85] text-text sm:text-[18px]">
                I operate the same kind of company I advise: an infrastructure data platform,
                pricing against real cost floors and building diligence-ready models.
              </p>
              <p className="mt-7 text-[16px] leading-[1.85] text-text-muted">
                My background spans economic research, finance, consulting, and operating work. That
                combination makes it possible to move between the product, the model, and the
                board-level commercial narrative without losing the underlying economics.
              </p>
              <Link
                href="/about"
                className="group mt-9 inline-flex items-center gap-2 border-b border-ink pb-1 text-[15px] font-medium text-ink"
              >
                About Sarah
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
            </div>
          </div>
        </section>

        <section>
          <div className="section-shell py-20 sm:py-24 lg:py-32">
            <div className="grid gap-10 lg:grid-cols-[0.55fr_1.45fr] lg:gap-20">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-text-subtle">
                Other engagements
              </p>
              <div>
                <h2 className="max-w-[45rem] font-serif-playfair text-ink">
                  Deeper and ongoing commercial strategy support.
                </h2>
                <ul className="mt-12 border-t border-border-soft">
                  {otherEngagements.map((item, index) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="group grid gap-3 border-b border-border-soft py-7 sm:grid-cols-[2.5rem_1fr_auto] sm:items-start sm:gap-6"
                      >
                        <span className="text-[12px] tracking-[0.14em] text-text-subtle">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <div>
                          <p className="text-[17px] font-medium text-ink">{item.name}</p>
                          <p className="mt-2 max-w-[38rem] text-[15px] leading-[1.7] text-text-muted">
                            {item.sub}
                          </p>
                        </div>
                        <ArrowRight
                          className="mt-1 hidden h-4 w-4 text-text-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-ink sm:block"
                          aria-hidden
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-border-soft">
          <div className="section-shell py-20 sm:py-24 lg:py-32">
            <div className="grid gap-10 lg:grid-cols-[0.55fr_1.45fr] lg:gap-20">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-text-subtle">
                Published work
              </p>
              <div>
                <h2 className="max-w-[45rem] font-serif-playfair text-ink">
                  The methodology is open.
                </h2>
                <p className="mt-6 max-w-[39rem] text-[16px] leading-[1.8] text-text-muted">
                  Explore the models, compare pricing options and bring a specific question back to
                  your team.
                </p>
              </div>
            </div>

            <div className="mt-14 grid gap-px bg-border-soft lg:grid-cols-3">
              {publishedWork.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex min-h-[260px] flex-col justify-between bg-page p-7 transition-colors hover:bg-surface sm:p-9"
                >
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-text-subtle">
                    {item.type}
                  </p>
                  <div className="mt-16">
                    <h3 className="text-[19px] font-medium text-ink">{item.label}</h3>
                    <p className="mt-3 text-[15px] leading-[1.7] text-text-muted">{item.sub}</p>
                    <ArrowRight
                      className="mt-6 h-4 w-4 text-text-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-ink"
                      aria-hidden
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="section-shell grid gap-10 py-20 sm:py-24 lg:grid-cols-[0.55fr_1.45fr] lg:gap-20 lg:py-32">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-text-subtle">
                FAQ
              </p>
              <h2 className="mt-5 font-serif-playfair text-ink">Before we begin.</h2>
            </div>
            <FAQList items={faqItems} />
          </div>
        </section>

        <section className="bg-surface">
          <div className="section-shell py-20 sm:py-24 lg:py-28">
            <div className="grid gap-9 lg:grid-cols-[1.35fr_0.65fr] lg:items-end lg:gap-20">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-text-subtle">
                  A useful first step
                </p>
                <h2 className="mt-5 max-w-[48rem] font-serif-playfair text-ink">
                  Bring me the commercial decision you cannot yet defend.
                </h2>
              </div>
              <div className="lg:text-right">
                <Link
                  href={PRIMARY_CTA_HREF}
                  className="group inline-flex items-center gap-2 border-b border-ink pb-1 text-[15px] font-medium text-ink"
                >
                  Request a free pricing note
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </Link>
                <p className="mt-4 text-[13px] leading-[1.65] text-text-subtle">
                  No commitment. No pitch.
                  <br />
                  Prefer a conversation?{' '}
                  <Link href={SECONDARY_CTA_HREF} className="underline underline-offset-4">
                    Book 15 minutes.
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  )
}
