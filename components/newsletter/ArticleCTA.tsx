import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

interface ArticleCTAProps {
  href?: string
  variant: 'soft' | 'strong'
  /** Primary copy, e.g. "Unsure where your business fits? Book a session." */
  copy: string
  /** Button label for the strong variant */
  buttonLabel?: string
}

export default function ArticleCTA({
  href = '/book',
  variant,
  copy,
  buttonLabel = 'Book a free consultation',
}: ArticleCTAProps) {
  if (variant === 'soft') {
    return (
      <div className="my-10 flex flex-wrap items-center gap-x-3 gap-y-2 border-l border-brand pl-5 text-[15px] text-text-muted">
        <span>{copy}</span>
        <Link
          href={href}
          className="inline-flex items-center gap-1 font-semibold text-brand-ink hover:text-brand-dark transition-colors whitespace-nowrap"
        >
          Book a free call
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    )
  }

  return (
    <div className="my-14 border-y border-border bg-surface px-5 py-10 sm:px-8 sm:py-12">
      <p className="mb-6 max-w-[36rem] font-serif-playfair text-[24px] leading-[1.35] text-ink sm:text-[27px]">
        {copy}
      </p>
      <Link
        href={href}
        className="inline-flex h-[3rem] min-w-[200px] items-center justify-center rounded-[8px] bg-brand px-7 text-[15px] font-semibold leading-none text-brand-on transition-[background-color] duration-200 hover:bg-brand-ink"
      >
        {buttonLabel}
      </Link>
    </div>
  )
}
