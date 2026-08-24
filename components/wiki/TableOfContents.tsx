'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ChevronDown } from 'lucide-react'

interface TocItem {
  id: string
  text: string
  level: number
}

interface TableOfContentsProps {
  items: TocItem[]
  title: string
  variant?: 'desktop' | 'mobile'
}

export default function TableOfContents({
  items,
  title,
  variant = 'desktop',
}: TableOfContentsProps) {
  const [activeId, setActiveId] = useState('')
  const detailsRef = useRef<HTMLDetailsElement>(null)

  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((heading): heading is HTMLElement => Boolean(heading))

    if (headings.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleHeading = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]

        if (visibleHeading?.target.id) setActiveId(visibleHeading.target.id)
      },
      { rootMargin: '-12% 0px -76% 0px', threshold: 0 }
    )

    headings.forEach((heading) => observer.observe(heading))
    return () => observer.disconnect()
  }, [items])

  if (items.length === 0) return null

  const navigateToHeading = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault()

    const scrollToHeading = () => {
      const element = document.getElementById(id)
      if (!element) return
      const offsetPosition = element.getBoundingClientRect().top + window.pageYOffset - 100
      window.history.replaceState(null, '', `#${id}`)
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
    }

    if (variant === 'mobile' && detailsRef.current?.open) {
      detailsRef.current.open = false
      requestAnimationFrame(() => requestAnimationFrame(scrollToHeading))
      return
    }

    scrollToHeading()
  }

  const navigation = (
    <nav aria-label={`Sections in ${title}`} className="border-t border-border-soft">
      {items.map((item, index) => {
        const isActive = activeId === item.id

        return (
          <Link
            key={item.id}
            href={`#${item.id}`}
            prefetch={false}
            aria-current={isActive ? 'location' : undefined}
            className={`grid grid-cols-[1.5rem_minmax(0,1fr)] gap-2 border-b py-3 text-[12px] leading-[1.45] transition-colors ${
              isActive
                ? 'border-brand text-brand-ink'
                : 'border-border-soft text-text-muted hover:text-ink'
            }`}
            onClick={(event) => navigateToHeading(event, item.id)}
          >
            <span className="text-[10px] tracking-[0.1em] text-text-subtle">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span>{item.text}</span>
          </Link>
        )
      })}
    </nav>
  )

  if (variant === 'mobile') {
    return (
      <details ref={detailsRef} className="group/toc border-y border-border-soft">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[12px] font-semibold uppercase tracking-[0.12em] text-text">
          <span>On this page</span>
          <span className="flex items-center gap-2 text-[10px] font-normal text-text-subtle">
            {items.length} sections
            <ChevronDown className="h-4 w-4 transition-transform group-open/toc:rotate-180" />
          </span>
        </summary>
        <div className="pb-5">{navigation}</div>
      </details>
    )
  }

  return (
    <div className="border-t border-border pt-5">
      <p className="kicker-muted">On this page</p>
      <p className="mt-3 font-serif-playfair text-[19px] leading-[1.25] text-ink">{title}</p>
      <div className="mt-5">{navigation}</div>
    </div>
  )
}
