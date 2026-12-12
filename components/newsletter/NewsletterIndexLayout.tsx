import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { getConceptBySlug } from '@/lib/mdx'
import ResponsiveHeroImage from '@/components/ResponsiveHeroImage'

type NewsletterIndexLayoutProps = {
  children: ReactNode
}

export default function NewsletterIndexLayout({ children }: NewsletterIndexLayoutProps) {
  const guide = getConceptBySlug('ai-economics', 'ai-unit-economics', { includeNonPublished: true })

  return (
    <div className="resource-editorial min-h-screen bg-page text-text">
      {/* Hero */}
      <section
        className="relative isolate border-b border-border-soft bg-surface sm:min-h-[560px]"
        aria-labelledby="newsletter-hero-title"
      >
        <div className="relative h-[250px] bg-ink sm:absolute sm:inset-0 sm:h-auto">
          <ResponsiveHeroImage
            baseName="newsletter-hero"
            alt="Printed field notes and research journals"
            className="object-cover object-[68%_center] lg:object-center"
            priority
          />
          <div
            className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(8,19,27,0.82)_0%,rgba(8,19,27,0.6)_44%,rgba(8,19,27,0.12)_78%,rgba(8,19,27,0.02)_100%)] sm:block"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 bg-surface px-5 py-10 sm:flex sm:min-h-[560px] sm:items-end sm:bg-transparent sm:px-7 sm:py-14 lg:px-8 lg:py-16">
          <div className="mx-auto w-full max-w-container">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-ink sm:text-white/75">
              Newsletter
            </p>
            <h1
              id="newsletter-hero-title"
              className="mt-5 max-w-[15ch] font-serif-playfair text-[40px] font-medium leading-[1.06] text-ink sm:text-[clamp(3.25rem,4.8vw,4.5rem)] sm:font-normal sm:text-white"
            >
              Pricing research for technical founders
            </h1>
            <p className="mt-6 max-w-[33rem] text-[17px] leading-[1.75] text-text-muted sm:text-[19px] sm:text-white/90">
              Selected essays on how infrastructure, hardware and data companies choose what to
              charge for and protect their margins.
            </p>
            <a
              href="https://sarahzou.substack.com"
              className="mt-7 inline-flex items-center gap-2 border-b border-current pb-1 text-[16px] font-semibold text-brand-ink sm:text-white"
            >
              Browse the Substack archive
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </div>
      </section>

      {guide?.status === 'published' && (
        <div className="section-shell">
          <Link
            href="/wiki/ai-economics/ai-unit-economics"
            className="group grid items-center gap-4 border-b border-border py-8 md:grid-cols-[auto_1fr_auto] md:gap-12"
          >
            <div>
              <p className="kicker-accent">Related wiki guide</p>
              {guide.lastUpdated && (
                <p className="mt-2 text-sm text-text-muted">
                  Updated{' '}
                  <time dateTime={guide.lastUpdated}>
                    {new Date(guide.lastUpdated).toLocaleDateString('en-US', {
                      dateStyle: 'medium',
                      timeZone: 'UTC',
                    })}
                  </time>
                </p>
              )}
            </div>
            <div>
              <h2 className="text-[26px] transition-colors group-hover:text-brand-ink">
                AI unit economics and gross margins
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-text-muted">
                Calculate the cost of a successful task and see how much of a margin gain comes from
                lower costs.
              </p>
            </div>
            <ArrowRight
              className="h-5 w-5 text-brand-ink transition-transform group-hover:translate-x-1"
              aria-hidden
            />
          </Link>
        </div>
      )}

      <section>
        <div className="section-shell grid items-start gap-16 pb-20 pt-12 sm:pb-24 lg:grid-cols-[1.35fr_0.65fr] lg:gap-24 lg:pb-32 lg:pt-16">
          <div className="min-w-0">
            <div className="mb-8">
              <h2 className="font-serif-playfair">Selected research notes</h2>
            </div>
            {children}
          </div>

          <aside className="border-t border-border pt-6 lg:sticky lg:top-24">
            <p className="kicker-accent">Newsletter</p>
            <h2 className="mt-4 font-serif-playfair text-ink">Get new essays by email</h2>
            <div className="mt-6 overflow-hidden bg-white">
              <iframe
                src="https://sarahzou.substack.com/embed"
                width="520"
                height="320"
                style={{ border: 0, background: 'white' }}
                frameBorder="0"
                scrolling="no"
                title="Substack signup"
                loading="lazy"
                className="block max-w-full"
              />
            </div>
          </aside>
        </div>
      </section>
    </div>
  )
}
