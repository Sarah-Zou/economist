'use client'

import { CONSENT_SETTINGS_EVENT } from '@/lib/consent'

export default function CookieSettingsButton() {
  return <button type="button" className="underline underline-offset-4" onClick={() => window.dispatchEvent(new Event(CONSENT_SETTINGS_EVENT))}>Cookie preferences</button>
}
