'use client'

import { ChevronDown } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { outlineButtonSm } from '@/lib/brandStyles'

const navLinks = [
  { href: '/consulting', label: 'Work With Me' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

const wikiLinks = [
  { href: '/wiki/pricing', label: 'Pricing & Monetization' },
  { href: '/wiki/business-models', label: 'Business Models' },
  { href: '/wiki/strategy', label: 'Strategy' },
  { href: '/wiki/go-to-market', label: 'Go-to-Market' },
  { href: '/wiki/economics-for-founders', label: 'Economics for Founders' },
  { href: '/wiki/ai-economics', label: 'AI Economics' },
  { href: '/wiki/unit-economics', label: 'Unit Economics' },
  { href: '/fundraising', label: 'Startup Fundraising' },
]

const freeResourceLinks = [{ href: '/newsletter', label: 'Newsletter' }]

const Navbar = () => {
  const pathname = usePathname()
  const hasOverlayHero = pathname === '/'
  const navLinkClass = `nav-link whitespace-nowrap text-[13px] font-semibold uppercase tracking-[0.12em] transition-colors ${
    hasOverlayHero ? 'text-white/75 hover:text-white' : 'text-text-muted hover:text-ink'
  }`

  return (
    <nav
      className={
        hasOverlayHero
          ? 'relative z-50 -mb-[64px] bg-transparent text-white md:-mb-[72px]'
          : 'sticky top-0 z-50 bg-page'
      }
    >
      <div className="section-shell">
        <div
          className={`relative flex h-[64px] items-center justify-between border-b md:h-[72px] ${
            hasOverlayHero ? 'border-white/20' : 'border-border-soft/80'
          }`}
        >
          {/* Name-led brand — EconNova lives in the footer and legal pages only. */}
          <Link href="/" prefetch={false} className="flex min-w-0 flex-col">
            <span
              className={`whitespace-nowrap font-serif-playfair text-[1.15rem] font-semibold leading-tight sm:text-[1.25rem] ${
                hasOverlayHero ? 'text-white' : 'text-ink'
              }`}
            >
              Sarah Zou, PhD
            </span>
            <span
              className={`hidden whitespace-nowrap text-[10.5px] font-medium uppercase tracking-[0.1em] xl:block ${
                hasOverlayHero ? 'text-white/60' : 'text-text-subtle'
              }`}
            >
              Commercial strategy for complex technical products
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden items-center gap-6 lg:flex lg:gap-7">
            <Link href="/consulting" className={navLinkClass}>
              Work With Me
            </Link>
            <div className="group relative flex h-full items-center py-4">
              <Link href="/free-tools" prefetch={false} className={navLinkClass}>
                Resources
              </Link>
              <div className="invisible absolute left-0 top-full max-h-[calc(100dvh-80px)] w-72 overflow-y-auto rounded-card border border-border-soft bg-white p-2 opacity-0 shadow-elevated transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                <Link
                  href="/wiki"
                  prefetch={false}
                  className="block rounded-[8px] px-4 py-3 text-[13px] font-semibold text-text transition-colors hover:bg-surface"
                >
                  Wiki Library
                </Link>
                <div className="mb-1 ml-4 border-l border-border-soft pb-1 pl-2">
                  {wikiLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      prefetch={false}
                      className="block rounded-[10px] px-3 py-2 text-[13px] text-text-muted transition-colors hover:bg-surface hover:text-ink"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
                {freeResourceLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    prefetch={false}
                    className="block rounded-[8px] px-4 py-3 text-[13px] text-text-muted transition-colors hover:bg-surface hover:text-ink"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            {navLinks.slice(1).map((link) => (
              <Link key={link.href} href={link.href} className={navLinkClass}>
                {link.label}
              </Link>
            ))}
            <Link
              href="/diagnostic-note"
              className={
                hasOverlayHero
                  ? 'inline-flex h-10 min-w-[168px] items-center justify-center rounded-[8px] border border-white/[0.45] px-5 text-[14px] font-semibold text-white transition-colors hover:border-white hover:bg-white/10'
                  : `${outlineButtonSm} shadow-none`
              }
            >
              Request a free pricing note
            </Link>
          </div>

          {/* Mobile toggle */}
          <details
            key={pathname}
            className="lg:hidden"
            onToggle={(event) => {
              const menu = event.currentTarget
              if (menu.open && menu.getBoundingClientRect().top > 20) {
                menu.closest('nav')?.scrollIntoView({ block: 'start', behavior: 'instant' })
              }
            }}
            onClick={(event) => {
              if (event.target instanceof Element && event.target.closest('a')) {
                event.currentTarget.open = false
              }
            }}
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                event.currentTarget.open = false
                event.currentTarget.querySelector('summary')?.focus()
              }
            }}
          >
            <summary
              className={`list-none cursor-pointer rounded-control px-3.5 py-2 text-[14px] font-semibold ${
                hasOverlayHero
                  ? 'text-white hover:bg-white/10'
                  : 'text-text-muted hover:bg-white hover:text-ink'
              }`}
              aria-label="Toggle menu"
            >
              Menu
            </summary>
            <div className="absolute inset-x-0 top-full max-h-[calc(100dvh-64px)] overflow-y-auto overscroll-contain border border-border-soft bg-page p-4 text-ink shadow-card md:max-h-[calc(100dvh-72px)]">
              <Link
                href="/diagnostic-note"
                className="btn btn-md w-full bg-ink text-white hover:bg-brand-ink"
              >
                Request a free pricing note
              </Link>
              <div className="mt-3">
                {navLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block rounded-control px-3 py-2.5 text-[15px] font-medium hover:bg-white"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <details className="group mt-2 border-t border-border-soft pt-2">
                <summary className="flex cursor-pointer list-none items-center justify-between rounded-control px-3 py-2.5 text-[15px] font-medium hover:bg-white">
                  Resources
                  <ChevronDown aria-hidden className="h-4 w-4 group-open:rotate-180" />
                </summary>
                <div className="ml-3 border-l border-border pl-2">
                  {[
                    { href: '/free-tools', label: 'All resources' },
                    ...freeResourceLinks,
                    { href: '/wiki', label: 'Wiki Library' },
                    ...wikiLinks,
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      prefetch={false}
                      className="block rounded-control px-3 py-2.5 text-[14px] text-text-muted hover:bg-white hover:text-ink"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </details>
            </div>
          </details>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
