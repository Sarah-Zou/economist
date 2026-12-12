import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import { generateBreadcrumbJsonLd } from '@/lib/generateJsonLd'
import { WIKI_AREAS } from '@/lib/wiki-areas'
import ResponsiveHeroImage from '@/components/ResponsiveHeroImage'

export const metadata: Metadata = {
  title: 'Open Research & Resources | Sarah Zou',
  description:
    'Open research on pricing, monetization, unit economics, business models, and startup fundraising for technical founders.',
  alternates: {
    canonical: 'https://sarahzou.com/free-tools',
  },
}

const resources = [
  {
    number: '01',
    type: 'Reference library',
    title: 'Pricing & Monetization Wiki',
    description:
      'Clear explanations of pricing architecture, value metrics, packaging, and monetization models for technical products.',
    href: '/wiki/pricing',
  },
  {
    number: '02',
    type: 'Reference library',
    title: 'Startup Fundraising',
    description:
      'Practical explanations of funding mechanics, instruments, valuation, dilution, and investor-facing decisions.',
    href: '/fundraising',
  },
  {
    number: '03',
    type: 'Selected writing',
    title: 'Research Notes',
    description:
      'Published analysis on pricing, unit economics, infrastructure businesses, and commercial strategy.',
    href: '/newsletter',
  },
]

export default function ResourcesPage() {
  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'Resources', url: '/free-tools' },
  ])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="resource-editorial min-h-screen bg-page text-text">
        {/* Hero */}
        <section
          className="relative isolate border-b border-border-soft bg-surface min-h-[500px] lg:min-h-[600px]"
          aria-labelledby="resources-hero-title"
        >
          <ResponsiveHeroImage
            baseName="free-tools-hero"
            alt="A clean digital workspace for open research and frameworks"
            className="object-cover object-[70%_center] lg:object-center"
            priority
          />
          <div
            className="absolute inset-0 bg-[linear-gradient(90deg,rgba(246,243,237,0.98)_0%,rgba(246,243,237,0.85)_45%,rgba(246,243,237,0.3)_75%,rgba(246,243,237,0)_100%)]"
            aria-hidden
          />
          <div
            className="absolute inset-0 bg-[linear-gradient(0deg,rgba(246,243,237,0.95)_0%,rgba(246,243,237,0)_30%)] sm:hidden"
            aria-hidden
          />

          <div className="section-shell relative z-10 flex min-h-[500px] items-center pb-16 pt-32 sm:min-h-[600px] sm:pb-24 sm:pt-40">
            <div className="max-w-[48rem]">
              <p className="kicker-accent">Open resources</p>
              <h1
                id="resources-hero-title"
                className="mt-6 max-w-[13ch] font-serif-playfair text-ink"
              >
                Research and frameworks, available without a gate.
              </h1>
              <p className="mt-7 max-w-[34rem] text-[17px] leading-[1.85] text-text-muted sm:text-[18px]">
                Explore how to price an API, measure AI delivery costs, choose a sales model or
                estimate dilution before a funding round.
              </p>
              <Link
                href="/wiki"
                className="group mt-7 inline-flex items-center gap-2 border-b border-brand-ink pb-1 text-[16px] font-semibold text-brand-ink"
              >
                Browse all {WIKI_AREAS.length} wiki areas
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
            <div className="grid gap-12 lg:grid-cols-[0.46fr_1.54fr] lg:gap-24">
              <div>
                <p className="kicker-muted">Browse the library</p>
                <p className="mt-5 max-w-xs text-[14px] leading-[1.75] text-text-muted">
                  Start with the area closest to the decision in front of you.
                </p>
              </div>
              <ul className="border-t border-border-soft">
                {resources.map((resource) => (
                  <li key={resource.href}>
                    <Link
                      href={resource.href}
                      className="group grid gap-5 border-b border-border-soft py-9 lg:grid-cols-[2.75rem_minmax(0,1fr)_minmax(15rem,0.72fr)_auto] lg:items-start lg:gap-8 lg:py-11"
                    >
                      <span className="pt-1 text-[12px] tracking-[0.14em] text-text-subtle">
                        {resource.number}
                      </span>
                      <div>
                        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-text-subtle">
                          {resource.type}
                        </p>
                        <h2 className="mt-3 font-serif-playfair text-ink">{resource.title}</h2>
                      </div>
                      <p className="max-w-[40rem] text-[15px] leading-[1.8] text-text-muted sm:text-[16px]">
                        {resource.description}
                      </p>
                      <ArrowRight
                        className="mt-1 hidden h-4 w-4 text-text-subtle transition-transform group-hover:translate-x-1 group-hover:text-ink lg:block"
                        aria-hidden
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-ink text-white">
          <div className="section-shell grid gap-10 py-16 sm:py-20 lg:grid-cols-[1.35fr_0.65fr] lg:items-end lg:gap-20">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/55">
                A live commercial decision
              </p>
              <h2 className="mt-5 max-w-[42rem] font-serif-playfair !text-white">
                Which pricing decision are you facing?
              </h2>
              <p className="mt-5 max-w-[38rem] text-[15px] leading-[1.8] text-white/65 sm:text-[16px]">
                Share your question and how you charge today. I&apos;ll send a one-page note with
                the issue I see and a practical next step within 1–2 business days.
              </p>
            </div>
            <div className="lg:text-right">
              <Link
                href="/diagnostic-note"
                className="group inline-flex items-center gap-2 border-b border-white/50 pb-1 text-[15px] font-medium text-white"
              >
                Request a free pricing note
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
