import type { Metadata } from 'next'
import { diagnostic } from '@/lib/consultingOffers'
import { samplePricingNote } from '@/lib/pricingNote'
import { ArrowDown, ArrowRight, ArrowUp } from 'lucide-react'
import { generateBreadcrumbJsonLd } from '@/lib/generateJsonLd'
import { OG_IMAGE_HOME } from '@/lib/seo'
import DiagnosticNoteForm from './DiagnosticNoteForm'

const sampleNote = [
  {
    number: '01',
    title: 'What changed',
    description:
      'The cost of delivering a successful task fell from 3.1¢ to 2.3¢ before fixed costs. After accounting for revenue per task, your contribution margin improved by 7 percentage points.',
  },
  {
    number: '02',
    title: 'What might reverse',
    description:
      'The remaining 0.9 points came from spreading fixed costs over more revenue. If usage falls, you still pay for that capacity and this part of the gain can disappear.',
  },
  {
    number: '03',
    title: 'One step this week',
    description:
      'Reprice the deal at the minimum volume the buyer will commit to. Include the cost of retries and check that task quality held steady before offering a discount.',
  },
]

const title = 'Free Pricing Note | Sarah Zou, PhD'
const description =
  'Ask one pricing question about your AI infrastructure, API or data platform. Get a free one-page pricing note with a practical next step in 1–2 business days.'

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
  alternates: {
    canonical: 'https://sarahzou.com/diagnostic-note',
  },
  openGraph: {
    title,
    description,
    type: 'website',
    url: 'https://sarahzou.com/diagnostic-note',
    images: [OG_IMAGE_HOME],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [OG_IMAGE_HOME],
  },
}

export default function DiagnosticNotePage() {
  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'Free Pricing Note', url: '/diagnostic-note' },
  ])

  return (
    <>
      <div id="diagnostic-editorial" className="bg-page text-text">
        <div className="section-shell grid items-start gap-5 pb-14 pt-7 sm:gap-10 sm:py-12 lg:grid-cols-[0.8fr_1.2fr] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-6 lg:py-16 xl:gap-x-20">
          <header>
            <p className="kicker-accent">One page · 1–2 business days</p>
            <h1
              id="diagnostic-hero-title"
              className="mt-3 font-serif-playfair text-[36px] text-ink sm:text-[clamp(2.5rem,4.4vw,4rem)]"
            >
              Request a free pricing note
            </h1>
            <p className="mt-4 max-w-[36rem] text-[16px] leading-[1.6] text-text-muted sm:text-[18px]">
              Ask one pricing question about your AI infrastructure, API or data platform. I’ll
              email you a useful comparison and one step to try this week.
            </p>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
              <a href="#request" className="display-link min-h-11 lg:hidden">
                Start my request <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="#sample-note" className="display-link min-h-11">
                Read a sample <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <p className="mt-2 text-[14px] text-text-muted">No call or purchase required.</p>
          </header>

          <section
            id="request"
            tabIndex={-1}
            aria-labelledby="diagnostic-form-title"
            className="min-w-0 scroll-mt-24 border-t border-border pt-5 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0 xl:pl-16"
          >
            <h2 id="diagnostic-form-title" className="sr-only">
              Your pricing question and contact details
            </h2>
            <DiagnosticNoteForm />
          </section>
          <p className="max-w-[31rem] border-t border-border pt-5 text-[14px] leading-[1.7] text-text-muted lg:col-start-1 lg:row-start-2">
            For a deeper review, the{' '}
            <a href={diagnostic.href} className="text-ink underline underline-offset-4">
              {diagnostic.name}
            </a>{' '}
            is a separate, optional paid engagement.
          </p>
        </div>

        <section
          id="sample-note"
          tabIndex={-1}
          aria-labelledby="diagnostic-process-title"
          className="scroll-mt-20 bg-ink text-white"
        >
          <div className="section-shell py-14 sm:py-20">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-soft">
              Sample pricing note · Illustrative example
            </p>
            <h2 id="diagnostic-process-title" className="mt-5 max-w-[48rem] text-white">
              {samplePricingNote.question}
            </h2>
            <ol className="mt-9 grid border-y border-white/20 lg:grid-cols-3">
              {sampleNote.map((item) => (
                <li
                  key={item.number}
                  className="border-t border-white/20 py-7 first:border-t-0 lg:border-l lg:border-t-0 lg:px-8 lg:py-9 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0"
                >
                  <h3 className="flex items-baseline gap-4 text-[18px] font-medium text-white">
                    <span
                      aria-hidden="true"
                      className="text-[12px] tracking-[0.12em] text-brand-soft"
                    >
                      {item.number}
                    </span>
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[16px] leading-[1.7] text-white/85">{item.description}</p>
                </li>
              ))}
            </ol>
            <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-5">
              <a href="#request" className="btn-primary">
                Request a free pricing note <ArrowUp className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={samplePricingNote.calculation}
                className="display-link min-h-11 text-white hover:text-brand-soft"
              >
                See the full calculation <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </>
  )
}
