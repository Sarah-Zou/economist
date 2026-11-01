'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

import { CONSENT_KEY, CONSENT_SETTINGS_EVENT, saveConsent, type ConsentStatus } from '@/lib/consent'

export default function CookieConsentBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let stored: string | null = null
    try { stored = localStorage.getItem(CONSENT_KEY) } catch { /* Ask without persistent storage. */ }
    setVisible(stored !== 'allow' && stored !== 'deny')
    const open = () => setVisible(true)
    window.addEventListener(CONSENT_SETTINGS_EVENT, open)
    return () => window.removeEventListener(CONSENT_SETTINGS_EVENT, open)
  }, [])

  useEffect(() => {
    if (visible) document.getElementById('consent-accept')?.focus({ preventScroll: true })
  }, [visible])

  const handleChoice = (status: ConsentStatus) => {
    saveConsent(status)
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      className="fixed inset-x-4 bottom-4 z-[60] border border-border-soft bg-page/95 px-5 py-4 shadow-elevated backdrop-blur-md sm:inset-x-auto sm:bottom-6 sm:right-6 sm:max-w-[390px] sm:px-6 sm:py-5"
      role="region"
      aria-label="Cookie consent"
    >
      <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-text-subtle">
        Your privacy
      </p>
      <p className="mt-3 text-[13px] leading-[1.65] text-text-muted sm:text-[14px]">
        Optional cookies help me understand site traffic and measure marketing performance.{' '}
        <Link
          href="/privacy"
          prefetch={false}
          className="text-ink underline decoration-border underline-offset-4 hover:decoration-ink"
        >
          Privacy policy
        </Link>
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <button
          type="button"
          id="consent-accept"
          onClick={() => handleChoice('allow')}
          className="border border-ink bg-ink px-4 py-2 text-[12px] font-semibold text-white transition-colors hover:bg-brand-ink"
        >
          Accept optional cookies
        </button>
        <button
          type="button"
          onClick={() => handleChoice('deny')}
          className="border-b border-border pb-1 text-[12px] font-medium text-text-muted transition-colors hover:border-ink hover:text-ink"
        >
          Decline
        </button>
      </div>
    </div>
  )
}
