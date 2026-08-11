'use client'

import { useState } from 'react'
import { Check, Link2, Printer, Share2 } from 'lucide-react'

export default function NewsletterArticleActions({ title }: { title: string }) {
  const [copied, setCopied] = useState(false)

  const copyLink = async () => {
    await navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  const shareArticle = async () => {
    if (navigator.share) {
      await navigator.share({ title, url: window.location.href })
      return
    }

    await copyLink()
  }

  const actionClass =
    'inline-flex items-center gap-1.5 text-[12px] text-text-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-4'

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3" aria-label="Article actions">
      <button type="button" onClick={shareArticle} className={actionClass}>
        <Share2 className="h-4 w-4" aria-hidden="true" />
        Share
      </button>
      <button type="button" onClick={() => window.print()} className={actionClass}>
        <Printer className="h-4 w-4" aria-hidden="true" />
        Print
      </button>
      <button type="button" onClick={copyLink} className={actionClass}>
        {copied ? (
          <Check className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Link2 className="h-4 w-4" aria-hidden="true" />
        )}
        {copied ? 'Copied' : 'Copy link'}
      </button>
    </div>
  )
}
