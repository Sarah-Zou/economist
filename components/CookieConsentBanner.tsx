'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { CONSENT_KEY, CONSENT_SETTINGS_EVENT, saveConsent, type ConsentStatus } from '@/lib/consent'

export default function CookieConsentBanner() {
  const [mode, setMode] = useState<'initial' | 'settings' | null>(null)
  const panel = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLElement | null>(null)

  useEffect(() => {
    let stored: string | null = null
    try {
      stored = localStorage.getItem(CONSENT_KEY)
    } catch {
      /* Ask without persistent storage. */
    }
    if (stored !== 'allow' && stored !== 'deny') setMode('initial')
    const open = () => {
      trigger.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null
      setMode('settings')
    }
    window.addEventListener(CONSENT_SETTINGS_EVENT, open)
    return () => window.removeEventListener(CONSENT_SETTINGS_EVENT, open)
  }, [])

  useEffect(() => {
    if (mode === 'settings') panel.current?.focus({ preventScroll: true })
  }, [mode])

  const handleChoice = (status: ConsentStatus) => {
    saveConsent(status)
    setMode(null)
    trigger.current?.focus({ preventScroll: true })
  }

  if (!mode) return null

  // Keep the initial notice in the page flow so it can't cover forms or links.
  return (
    <div
      ref={panel}
      tabIndex={-1}
      className={`flex flex-wrap items-center gap-x-6 gap-y-2 border-border bg-page px-5 py-3 text-ink md:justify-center md:py-2 ${
        mode === 'settings'
          ? 'fixed inset-x-0 bottom-0 z-[60] border-t shadow-elevated'
          : 'border-b'
      }`}
      role="region"
      aria-label="Cookie consent"
    >
      <p className="text-[13px] leading-[1.45] sm:max-w-md lg:max-w-none lg:text-[14px]">
        I use optional cookies to measure traffic and marketing performance.{' '}
        <Link href="/privacy" prefetch={false} className="font-medium underline underline-offset-2">
          Privacy policy
        </Link>
      </p>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          id="consent-accept"
          onClick={() => handleChoice('allow')}
          className="min-h-10 rounded-control border border-ink bg-ink px-4 text-[13px] font-semibold text-white hover:bg-brand-ink"
        >
          Accept optional cookies
        </button>
        <button
          type="button"
          onClick={() => handleChoice('deny')}
          className="min-h-10 rounded-control border border-ink px-4 text-[13px] font-semibold hover:bg-surface"
        >
          Decline
        </button>
      </div>
    </div>
  )
}
