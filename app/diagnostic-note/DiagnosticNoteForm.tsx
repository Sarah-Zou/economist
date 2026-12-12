'use client'

import React, { useEffect, useState } from 'react'
import { primaryButton } from '@/lib/brandStyles'
import { cn } from '@/lib/utils'
import { trackEvent } from '@/lib/analytics'
import { DIAGNOSTIC_NOTE_ENDPOINT, submitContactForm } from '@/lib/contactForms'

const STAGE_OPTIONS = [
  { value: '', label: 'Select stage…' },
  { value: 'pre-seed', label: 'Pre-seed' },
  { value: 'seed', label: 'Seed' },
  { value: 'series-a', label: 'Series A' },
  { value: 'series-b', label: 'Series B' },
  { value: 'other', label: 'Other' },
]

const CATEGORY_OPTIONS = [
  { value: '', label: 'Select category…' },
  { value: 'ai-infra-api', label: 'AI infra / API' },
  { value: 'llmops', label: 'LLMOps' },
  { value: 'dev-tooling', label: 'Dev tooling' },
  { value: 'data-platform', label: 'Data platform' },
  { value: 'other', label: 'Other' },
]

export default function DiagnosticNoteForm() {
  const [succeeded, setSucceeded] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isReady, setIsReady] = useState(false)

  useEffect(() => setIsReady(true), [])
  const [error, setError] = useState('')
  const [emailFallback, setEmailFallback] = useState(
    'mailto:hello@sarahzou.com?subject=Free%20pricing%20note%20request'
  )

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (isSubmitting) return
    setIsSubmitting(true)
    setError('')

    const form = e.currentTarget
    const formData = new FormData(form)
    const emailBody = Array.from(formData.entries())
      .map(([key, value]) => `${key.replace(/_/g, ' ')}: ${value}`)
      .join('\n\n')
    setEmailFallback(
      `mailto:hello@sarahzou.com?subject=Free%20pricing%20note%20request&body=${encodeURIComponent(emailBody)}`
    )

    try {
      await submitContactForm(DIAGNOSTIC_NOTE_ENDPOINT, formData)
      trackEvent('generate_lead', {
        method: 'diagnostic_note',
        form_name: 'diagnostic_note_request',
      })
      setSucceeded(true)
    } catch (err) {
      setError(
        'We could not confirm receipt. Your entries are still here. Please try again or email your request below.'
      )
      trackEvent('form_submission_error', {
        form_name: 'diagnostic_note_request',
      })
      console.error(err)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (succeeded) {
    return (
      <div
        role="status"
        tabIndex={-1}
        ref={(confirmation) => confirmation?.focus()}
        className="scroll-mt-24 border-y border-border-soft py-10"
      >
        <p className="kicker-accent">Request received</p>
        <p className="mt-5 font-serif-playfair text-[26px] font-medium text-ink">
          Thank you. I’ll reply within 1–2 business days.
        </p>
        <p className="mt-4 max-w-[34rem] text-[15px] leading-[1.75] text-text-muted">
          I’ll review your question personally and email you a one-page pricing note.
        </p>
      </div>
    )
  }

  return (
    <form
      method="post"
      onSubmit={handleSubmit}
      className="grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2 [&_.label]:text-text-muted [&_.input]:text-[16px] [&_.textarea]:text-[16px]"
    >
      <div hidden aria-hidden="true">
        <label>
          Leave this empty
          <input name="website_confirmation" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="field-group">
        <label htmlFor="dn-name" className="label">
          Name
        </label>
        <input
          id="dn-name"
          type="text"
          name="name"
          autoComplete="name"
          placeholder="Your name"
          className="input"
          required
        />
      </div>

      <div className="field-group">
        <label htmlFor="dn-email" className="label">
          Email
        </label>
        <input
          id="dn-email"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@company.com"
          className="input"
          required
        />
      </div>

      <div className="field-group">
        <label htmlFor="dn-company" className="label">
          Company or website
        </label>
        <input
          id="dn-company"
          type="text"
          name="company"
          autoComplete="organization"
          placeholder="acme.com or Acme Inc."
          className="input"
          required
        />
      </div>

      <div className="field-group">
        <label htmlFor="dn-pricing-url" className="label">
          Pricing URL (optional)
        </label>
        <input
          id="dn-pricing-url"
          type="url"
          name="pricing_url"
          placeholder="https://acme.io/pricing"
          className="input"
        />
      </div>

      <div className="field-group sm:col-span-2">
        <label htmlFor="dn-message" className="label">
          Your pricing question
        </label>
        <textarea
          id="dn-message"
          name="message"
          placeholder="Should we charge per API call or per successful task? A sentence or two is enough."
          rows={3}
          className="textarea"
          required
        />
      </div>

      <div className="field-group">
        <label htmlFor="dn-stage" className="label">
          Stage (optional)
        </label>
        <select id="dn-stage" name="stage" className="input" defaultValue="">
          {STAGE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div className="field-group">
        <label htmlFor="dn-category" className="label">
          Category (optional)
        </label>
        <select id="dn-category" name="category" className="input" defaultValue="">
          {CATEGORY_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={!isReady || isSubmitting}
          className={cn(primaryButton, 'mt-2 w-full sm:w-auto')}
        >
          {isSubmitting ? 'Sending…' : 'Send my request'}
        </button>
        <p className="mt-4 text-[14px] text-text-muted">
          Prefer email?{' '}
          <a className="underline underline-offset-4" href="mailto:hello@sarahzou.com">
            hello@sarahzou.com
          </a>
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-control bg-surface px-4 py-3 text-[14px] leading-[1.7] text-text-muted sm:col-span-2"
        >
          {error}
          <a href={emailFallback} className="mt-2 block underline underline-offset-4">
            Email this request with your details
          </a>
        </div>
      )}

      <p className="text-[14px] leading-[1.65] text-text-muted sm:col-span-2">
        Want occasional pricing notes?{' '}
        <a
          href="https://sarahzou.substack.com/subscribe"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4"
        >
          Subscribe to the newsletter
        </a>
        .
      </p>
    </form>
  )
}
