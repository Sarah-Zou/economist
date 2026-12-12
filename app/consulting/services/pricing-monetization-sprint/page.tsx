import Link from 'next/link'
import Image from 'next/image'
import { Metadata } from 'next'
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react'
import FAQSection, { faqs } from './FAQSection'
import { diagnostic, pricingBuild } from '@/lib/consultingOffers'
import { SITE_BASE_URL } from '@/lib/seo'
import {
  generateServiceWithOffersJsonLd,
  generateBreadcrumbJsonLd,
  generateFAQJsonLd,
} from '@/lib/generateJsonLd'
import { outlineButton, primaryButtonLg } from '@/lib/brandStyles'

const SERVICE_URL = `${SITE_BASE_URL}${pricingBuild.href}`
const title = `${pricingBuild.name} for AI-Infrastructure & Data Platforms | Sarah Zou`
const description = `The ${pricingBuild.name} covers pricing, value metrics, packaging and rollout for infrastructure and data platform founders over ${pricingBuild.duration}.`

export const metadata: Metadata = {
  title,
  description,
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
  alternates: { canonical: SERVICE_URL },
  openGraph: { title, description, type: 'website', url: SERVICE_URL },
  twitter: { card: 'summary_large_image', title, description },
}

const PRIMARY_CTA_HREF = '/diagnostic-note'
const SECONDARY_CTA_HREF = '#pricing'

const WHAT_YOU_GET = [
  { lead: 'A pricing model recommendation', rest: 'and the logic behind it' },
  { lead: 'A stronger value metric', rest: 'or meter' },
  { lead: 'A clearer package structure', rest: 'with better upgrade logic' },
  { lead: 'Initial price-point guidance', rest: 'and discount guardrails' },
  { lead: 'A rollout plan', rest: 'with priorities, risks, and next actions' },
  { lead: 'A stronger pricing story', rest: 'for customers, investors, or your team' },
]

const DELIVERABLES = [
  'Pricing recommendation report',
  'Package / tier architecture',
  'Value metric recommendation',
  'Initial price-point guidance',
  'Rollout and experiment plan',
  'Readout with decisions, tradeoffs, and next steps',
]

const WHEN_FOUNDERS_HIRE = [
  {
    lead: 'You are launching',
    rest: 'and need a first pricing architecture — usage-based, credit-based, committed-use, or hybrid — built on your actual cost structure',
  },
  {
    lead: 'You have traction',
    rest: 'but your pricing model is misaligned with how technical buyers evaluate and adopt your product',
  },
  {
    lead: 'Your packaging is unclear',
    rest: 'and you need a paid-pilot or expansion structure that works for infrastructure buyers',
  },
  {
    lead: 'You are debating',
    rest: 'usage-based vs credit-based vs committed-use vs hybrid — and need cost-floor logic, not a template',
  },
  {
    lead: 'Your current pricing',
    rest: 'was designed for SaaS but your product is infrastructure or a data platform — the model needs to match',
  },
  {
    lead: 'You need clearer pricing logic',
    rest: 'for investors, customers, or internal alignment on a technically complex product',
  },
]

const WORKSTREAMS = [
  {
    lead: 'Choose the right pricing model',
    rest: 'for your product and buyers',
    href: '/wiki/pricing/models-and-metering/monetization-model',
    linkLabel: 'pricing model',
  },
  {
    lead: 'Define a value metric',
    rest: 'customers can understand and your team can operate',
    href: '/wiki/pricing/models-and-metering/pricing-metric-value-metric',
    linkLabel: 'value metric',
  },
  {
    lead: 'Structure packages',
    rest: 'and upgrade paths more clearly',
    href: '/wiki/pricing/packaging-and-bundling/packaging',
    linkLabel: 'packaging',
  },
  {
    lead: 'Design good / better / best tiers',
    rest: 'or hybrid monetization logic',
    href: '/wiki/pricing/packaging-and-bundling/good-better-best',
    linkLabel: 'good / better / best',
  },
  {
    lead: 'Set initial price logic',
    rest: 'and discount guardrails',
    href: '/wiki/pricing/value-and-customers/price-fences-price-discrimination',
    linkLabel: 'price fences',
  },
  {
    lead: 'Improve entry-point',
    rest: 'and expansion logic',
    href: '/wiki/pricing/models-and-metering/freemium-model',
    linkLabel: 'freemium entry points',
  },
  {
    lead: 'Plan a re-pricing move',
    rest: 'with less chaos',
    href: '/wiki/pricing/foundations/strategic-pricing',
    linkLabel: 'strategic pricing',
  },
  {
    lead: 'Build a rollout plan',
    rest: 'with risks, priorities, and next steps',
    href: '/wiki/pricing/foundations/maximization',
    linkLabel: 'decision framework',
  },
  {
    lead: 'Strengthen the monetization story',
    rest: 'for investors, leadership, or internal alignment',
    href: '/wiki/pricing/value-and-customers/economic-value-estimation',
    linkLabel: 'economic value logic',
  },
]

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Diagnose the real problem',
    desc: 'I review your product, current pricing, goals, and monetization context to identify where the issue really sits.',
  },
  {
    num: '02',
    title: 'Design the structure',
    desc: 'We work through model, value metric, packaging, price logic, and tradeoffs as one connected system.',
  },
  {
    num: '03',
    title: 'Test the decisions',
    desc: 'I stress-test the recommendations against buyer behavior, business-model realities, and likely implementation risks.',
  },
  {
    num: '04',
    title: 'Hand off the plan',
    desc: 'You leave with clear recommendations, implementation priorities, and a practical roadmap for what to do next.',
  },
]

export default function PricingDiagnosticRevenueBoost() {
  const serviceJsonLd = generateServiceWithOffersJsonLd({
    name: pricingBuild.name,
    description,
    url: SERVICE_URL,
    offers: [
      {
        name: pricingBuild.name,
        price: pricingBuild.price,
        description:
          'Pricing model, value metric, packaging architecture, price logic, discount guardrails, and rollout plan.',
      },
    ],
  })
  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'Consulting', url: '/consulting' },
    {
      name: pricingBuild.name,
      url: pricingBuild.href,
    },
  ])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="consulting-editorial bg-page text-text">
        <div>
          {/* Hero */}
          <section
            className="relative isolate min-h-[760px] overflow-hidden border-b border-border-soft bg-surface lg:min-h-[820px]"
            aria-labelledby="pricing-build-hero-title"
          >
            <Image
              src="/images/pricing-monetization-build-hero.webp"
              alt="A pricing worktable with Starter, Growth, and Enterprise package proposals, a spreadsheet, and a calculator"
              fill
              sizes="100vw"
              className="object-cover object-[68%_center] lg:object-center"
              priority
            />
            <div
              className="absolute inset-0 bg-[linear-gradient(90deg,rgba(246,243,237,0.99)_0%,rgba(246,243,237,0.96)_42%,rgba(246,243,237,0.78)_62%,rgba(246,243,237,0.18)_88%,rgba(246,243,237,0)_100%)]"
              aria-hidden
            />
            <div
              className="absolute inset-0 bg-[linear-gradient(0deg,rgba(246,243,237,0.96)_0%,rgba(246,243,237,0.25)_48%,rgba(246,243,237,0)_100%)] lg:hidden"
              aria-hidden
            />
            <div className="section-shell relative z-10 flex min-h-[760px] items-center pb-16 pt-32 sm:pb-20 sm:pt-36 lg:min-h-[820px] lg:pb-24 lg:pt-40">
              <div className="max-w-[48rem]">
                <span className="kicker-accent">{pricingBuild.name}</span>
                <h1 id="pricing-build-hero-title" className="mt-5 font-serif-playfair text-ink">
                  Build a pricing architecture your technical buyers can adopt and your investors
                  can underwrite
                </h1>
                <p className="mt-6 max-w-2xl text-[17px] leading-[1.8] text-text-muted sm:text-[19px]">
                  For founders of AI-infrastructure, API, and data-platform companies (Seed–Series
                  B) who need more than a quick opinion. We work across pricing model, value metric,
                  packaging, price logic, and rollout — built for products where generic SaaS
                  frameworks fall short.
                </p>
                <p className="meta-note mt-6">
                  Start with a free one-page pricing note if you’re deciding which service fits.
                </p>
                <div className="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
                  <Link
                    href={PRIMARY_CTA_HREF}
                    className={`${primaryButtonLg} w-full max-w-[360px] sm:w-auto`}
                  >
                    Request a free pricing note
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                  <Link href={SECONDARY_CTA_HREF} className="display-link">
                    See pricing and scope
                  </Link>
                </div>
                <dl className="mt-14 grid max-w-3xl grid-cols-1 gap-x-10 gap-y-6 border-t border-border-soft pt-8 text-left sm:grid-cols-3">
                  <div>
                    <dt className="kicker-muted">Best for</dt>
                    <dd className="mt-2 text-[15px] leading-[1.55] text-ink">
                      Launch, re-pricing, weak monetization, or investor decisions
                    </dd>
                  </div>
                  <div>
                    <dt className="kicker-muted">Typical scope</dt>
                    <dd className="mt-2 text-[15px] leading-[1.55] text-ink">
                      {pricingBuild.durationLabel}
                    </dd>
                  </div>
                  <div>
                    <dt className="kicker-muted">Fixed fee</dt>
                    <dd className="mt-2 text-[15px] font-semibold leading-[1.55] text-brand-ink">
                      {pricingBuild.fee} fixed
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </section>

          {/* What you get */}
          <section className="section section-alt">
            <div className="mx-auto w-full max-w-container px-4 sm:px-6 lg:px-8">
              <div className="mx-auto max-w-3xl text-center">
                <span className="kicker">What you get</span>
                <h2 className="mt-3 font-serif-playfair">
                  Focused pricing work that produces decisions you can use
                </h2>
              </div>

              <div className="mt-12 grid gap-6 lg:grid-cols-2">
                <div className="card">
                  <h3 className="font-serif-playfair text-[24px] font-semibold leading-[1.2] text-ink sm:text-[26px]">
                    You leave with
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {WHAT_YOU_GET.map((item) => (
                      <li key={item.lead} className="flex items-start gap-3">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand"
                          aria-hidden
                        />
                        <span className="text-[15px] leading-[1.65] text-text">
                          <strong className="text-ink">{item.lead}</strong> {item.rest}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="card">
                  <h3 className="font-serif-playfair text-[24px] font-semibold leading-[1.2] text-ink sm:text-[26px]">
                    Typical deliverables
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {DELIVERABLES.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span
                          className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand"
                          aria-hidden
                        />
                        <span className="text-[15px] font-semibold leading-[1.6] text-ink">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 border-t border-border-soft pt-5 text-[13px] leading-[1.7] text-text-muted">
                    <strong className="text-ink">Note:</strong> Exact deliverables depend on scope.
                    Some projects are narrower. Some require deeper research.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Diagnostic or Build */}
          <section className="section">
            <div className="mx-auto w-full max-w-container px-4 sm:px-6 lg:px-8">
              <div className="mx-auto max-w-3xl text-center">
                <span className="kicker">Diagnostic or Build?</span>
                <h2 className="mt-3 font-serif-playfair">Which engagement fits your decision?</h2>
                <p className="mx-auto mt-5 max-w-2xl text-[16px] leading-[1.7] text-text-muted sm:text-[17px]">
                  The paid{' '}
                  <a
                    href={diagnostic.href}
                    className="font-semibold text-brand-ink underline decoration-brand/40 underline-offset-4 hover:text-brand-dark"
                  >
                    {diagnostic.name}
                  </a>{' '}
                  takes {diagnostic.duration} and resolves a specific question. The Build gives you
                  the full pricing structure and rollout plan.
                </p>
              </div>

              <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
                <div className="card">
                  <h3 className="font-serif-playfair text-[22px] font-semibold leading-[1.2] text-ink">
                    Start with the Diagnostic if you need
                  </h3>
                  <ul className="mt-5 space-y-3 border-t border-border-soft pt-5">
                    {[
                      'Direction on value metric, pricing, and unit economics',
                      'A prioritized action list of what to fix first',
                      'A lower-risk way to see how I think before a larger build',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand" />
                        <span className="text-[15px] leading-[1.6] text-text">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="card-dark">
                  <h3 className="font-serif-playfair text-[22px] font-semibold leading-[1.2] text-white">
                    Move into this Build if you need
                  </h3>
                  <ul className="mt-5 space-y-3 border-t border-white/10 pt-5">
                    {[
                      'The full pricing structure built, not just the direction set',
                      'Model, metric, packaging, and pricing to work together',
                      'A structure you can actually take to market',
                      'A stronger monetization story before launch or fundraise',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand" />
                        <span className="text-[15px] leading-[1.6] text-white/85">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="mx-auto mt-10 max-w-3xl rounded-card border border-brand/20 bg-brand-soft p-5 text-center text-[14px] font-medium leading-[1.65] text-brand-ink">
                Still deciding?{' '}
                <Link href={PRIMARY_CTA_HREF} className="underline underline-offset-4">
                  Request a free pricing note
                </Link>{' '}
                for my take on one question.
              </p>
            </div>
          </section>

          {/* Investment */}
          <section id="pricing" className="section section-alt scroll-mt-24">
            <div className="mx-auto w-full max-w-container px-4 sm:px-6 lg:px-8">
              <div className="mx-auto max-w-3xl text-center">
                <span className="kicker">Investment</span>
                <h2 className="mt-3 font-serif-playfair">Fixed fee of {pricingBuild.fee}</h2>
                <p className="mx-auto mt-5 max-w-3xl text-[16px] leading-[1.7] text-text-muted">
                  Over {pricingBuild.duration}, I’ll design your pricing model, value metric,
                  packages, discount rules and rollout plan. We agree on the scope before work
                  begins.
                </p>
              </div>
            </div>
          </section>

          {/* When founders hire */}
          <section className="section">
            <div className="mx-auto w-full max-w-container px-4 sm:px-6 lg:px-8">
              <div className="grid items-start gap-12 md:grid-cols-[1fr_1.4fr] lg:gap-16">
                <div>
                  <span className="kicker">The trigger</span>
                  <h2 className="mt-3 font-serif-playfair">When founders hire me for this</h2>
                  <p className="mt-5 max-w-md text-[16px] leading-[1.75] text-text-muted sm:text-[17px]">
                    Pricing problems usually show up in one of two ways: the structure was never
                    strong to begin with, or the company has outgrown something that used to be good
                    enough.
                  </p>
                  <figure className="mt-8 max-w-[480px]">
                    <div className="relative aspect-[3/2] overflow-hidden bg-page">
                      <Image
                        src="/images/service-pricing-client-discussion-v8.webp"
                        alt="An East Asian woman and a founder discussing pricing architecture in a boutique consulting office"
                        fill
                        sizes="(min-width: 768px) 420px, 100vw"
                        className="object-cover"
                      />
                    </div>
                  </figure>
                </div>
                <div>
                  <p className="kicker-muted mb-5">Common situations</p>
                  <ul className="space-y-4">
                    {WHEN_FOUNDERS_HIRE.map((item) => (
                      <li key={item.lead} className="flex items-start gap-3">
                        <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand" />
                        <span className="text-[15px] leading-[1.6] text-text">
                          <strong className="text-ink">{item.lead}</strong> {item.rest}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Workstreams */}
          <section className="section section-alt">
            <div className="mx-auto w-full max-w-container px-4 sm:px-6 lg:px-8">
              <div className="grid items-start gap-12 md:grid-cols-[1fr_1.8fr] lg:gap-16">
                <div>
                  <span className="kicker">Scope</span>
                  <h2 className="mt-3 font-serif-playfair">What we can work on</h2>
                  <p className="mt-5 max-w-md text-[16px] leading-[1.75] text-text-muted sm:text-[17px]">
                    The Build is focused on the highest-leverage monetization decisions.
                  </p>
                </div>
                <ul className="grid gap-x-8 gap-y-0 sm:grid-cols-2">
                  {WORKSTREAMS.map((item) => (
                    <li
                      key={item.lead}
                      className="flex items-start gap-3 border-b border-border-soft py-3.5"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand" />
                      <span className="text-[14px] leading-[1.55] text-text">
                        <strong className="text-ink">{item.lead}</strong> {item.rest}
                        <Link
                          href={item.href}
                          className="ml-1 inline-flex align-middle text-text-subtle transition-colors hover:text-brand-ink"
                          aria-label={`Read more about ${item.linkLabel}`}
                        >
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                        </Link>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Process */}
          <section className="section">
            <div className="mx-auto w-full max-w-container px-4 sm:px-6 lg:px-8">
              <div className="mx-auto max-w-3xl text-center">
                <span className="kicker">How the Build works</span>
                <h2 className="mt-3 font-serif-playfair">
                  Focused enough to move quickly, rigorous enough not to be vague
                </h2>
              </div>
              <div className="mx-auto mt-14 grid max-w-5xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
                {PROCESS_STEPS.map((step) => (
                  <div key={step.title}>
                    <p className="font-serif-playfair text-[40px] font-semibold leading-none text-brand/30">
                      {step.num}
                    </p>
                    <h3 className="mt-4 text-[17px] font-semibold leading-[1.3] text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.65] text-text-muted">{step.desc}</p>
                  </div>
                ))}
              </div>
              <p className="mx-auto mt-10 inline-flex max-w-fit rounded-full border border-brand/20 bg-brand-soft px-4 py-2 text-center text-[13px] font-semibold text-brand-ink">
                Project timeline · {pricingBuild.durationLabel}
              </p>
            </div>
          </section>

          {/* Why hire */}
          <section className="section section-alt">
            <div className="mx-auto w-full max-w-container px-4 sm:px-6 lg:px-8">
              <div className="mx-auto max-w-3xl">
                <span className="kicker">The approach</span>
                <h2 className="mt-3 font-serif-playfair">Why founders hire me for this work</h2>
                <p className="mt-6 text-[16px] leading-[1.75] text-text-muted sm:text-[17px]">
                  I operate the same kind of company I advise — COO of an infrastructure data
                  platform, pricing against real cost floors and building diligence-ready models. So
                  the work is rigorous without academic abstraction, the recommendations are
                  practical and founder-facing, and the outputs are designed to be used — not
                  admired.
                </p>
                {/* TODO(Sarah): add named, linkable client testimonials here when available. */}
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section id="faq" className="section">
            <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
              <div>
                <span className="kicker">FAQ</span>
                <h2 className="mt-3 font-serif-playfair">Frequently asked questions</h2>
              </div>
              <div className="mt-10">
                <FAQSection />
              </div>
            </div>
          </section>

          {/* Closing CTA */}
          <section className="section-sm">
            <div className="section-shell max-w-4xl">
              <div className="cta-panel">
                <h2 className="font-serif-playfair text-ink">Ready to build the full structure?</h2>
                <p className="mx-auto mt-5 max-w-xl text-[16px] leading-[1.8] text-text-muted sm:text-[17px]">
                  Request a free one-page pricing note on a specific question or book a call to
                  discuss the Build.
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                  <Link href={PRIMARY_CTA_HREF} className={primaryButtonLg}>
                    Request a free pricing note
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                  <Link href="/book" className={outlineButton}>
                    Book a free 15-min consult
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateFAQJsonLd({
              url: SERVICE_URL,
              faqItems: faqs.map(({ q, a }) => ({ question: q, answer: a })),
            })
          ),
        }}
      />
    </>
  )
}
