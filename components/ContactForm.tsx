'use client'

import React, { useEffect, useState } from 'react'
import { primaryButton } from '@/lib/brandStyles'
import { cn } from '@/lib/utils'
import { trackEvent } from '@/lib/analytics'
import { CONTACT_FORM_ENDPOINT, submitContactForm } from '@/lib/contactForms'

interface ContactFormProps {
  messagePlaceholder?: string
  buttonText?: string
}

export default function ContactForm({
  messagePlaceholder = 'How can I help you?',
  buttonText = 'Submit',
}: ContactFormProps) {
  const [status, setStatus] = useState({ message: '', show: false })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isReady, setIsReady] = useState(false)

  useEffect(() => setIsReady(true), [])
  const [emailFallback, setEmailFallback] = useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (isSubmitting) return
    setIsSubmitting(true)
    setStatus({ message: 'Sending...', show: true })

    const form = e.currentTarget
    const formData = new FormData(form)
    const body = ['name', 'email', 'company', 'message'].map(key => `${key}: ${formData.get(key) || ''}`).join('\n\n')
    setEmailFallback(`mailto:hello@sarahzou.com?subject=Website%20inquiry&body=${encodeURIComponent(body)}`)

    try {
      await submitContactForm(CONTACT_FORM_ENDPOINT, formData)
      trackEvent('generate_lead', {
        method: 'contact_form',
        form_name: 'contact_message',
      })
      window.location.href = '/contact/thanks'
    } catch (error) {
      setStatus({
        message: 'We could not confirm receipt. Your entries are still here. Please try again or email your request below.',
        show: true,
      })
      trackEvent('form_submission_error', { form_name: 'contact_message' })
      console.error('Error!', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form id="contact-form" method="post" onSubmit={handleSubmit} className="space-y-5">
      <div hidden aria-hidden="true">
        <label>Leave this empty<input name="website_confirmation" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div className="field-group">
        <label htmlFor="name-input" className="label">
          Name
        </label>
        <input
          id="name-input"
          type="text"
          name="name"
          placeholder="Your name"
          className="input"
          required
        />
      </div>

      <div className="field-group">
        <label htmlFor="email-input" className="label">
          Email
        </label>
        <input
          id="email-input"
          type="email"
          name="email"
          placeholder="you@company.com"
          className="input"
          required
        />
      </div>

      <div className="field-group">
        <label htmlFor="company-input" className="label">
          Company or website (optional)
        </label>
        <input
          id="company-input"
          type="text"
          name="company"
          placeholder="acme.com or Acme Inc."
          className="input"
        />
      </div>

      <div className="field-group">
        <label htmlFor="message-textarea" className="label">
          Message
        </label>
        <textarea
          id="message-textarea"
          name="message"
          placeholder={messagePlaceholder}
          rows={5}
          className="textarea"
          required
        />
      </div>

      <div>
        <button
          type="submit"
          id="submit-btn"
          disabled={!isReady || isSubmitting}
          className={cn(primaryButton, 'mt-2 w-full sm:w-auto')}
        >
          {isSubmitting ? 'Sending…' : buttonText}
        </button>
        <p className="mt-3 text-[13px] leading-[1.65] text-text-subtle">
          No spam — I&apos;ll only use this to reply. <a href="mailto:hello@sarahzou.com" className="underline underline-offset-4">Prefer email?</a>
        </p>
      </div>

      {status.show && (
        <div
          id="form-status"
          role="status"
          aria-live="polite"
          className="rounded-control bg-surface px-4 py-3 text-[14px] leading-[1.7] text-text-muted"
        >
          {status.message}
          {!isSubmitting && emailFallback && <a href={emailFallback} className="mt-2 block underline underline-offset-4">Email this request with your details</a>}
        </div>
      )}
    </form>
  )
}
