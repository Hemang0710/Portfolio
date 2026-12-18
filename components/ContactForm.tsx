'use client'

/**
 * ContactForm — a real full-stack contact form.
 *
 * The same zod schema validates in the browser (instant feedback) and again
 * in `POST /api/contact` (never trust the client). Includes a honeypot field
 * bots fill and humans never see. If the server has no mail provider
 * configured it says so honestly and falls back to a prefilled mailto link.
 */

import { useState } from 'react'
import { Mail, CheckCircle2, AlertCircle } from 'lucide-react'
import { contactSchema } from '@/lib/validation'
import { siteConfig } from '@/lib/site-config'

type Status =
  | { state: 'idle' }
  | { state: 'sending' }
  | { state: 'sent' }
  | { state: 'mailto' }
  | { state: 'error'; message: string }

type FieldErrors = Partial<Record<'name' | 'email' | 'message', string>>

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ state: 'idle' })
  const [errors, setErrors] = useState<FieldErrors>({})

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      message: (form.elements.namedItem('message') as HTMLTextAreaElement).value,
      company: (form.elements.namedItem('company') as HTMLInputElement).value,
    }

    // Client-side pass of the shared schema for instant, field-level feedback.
    const parsed = contactSchema.safeParse(data)
    if (!parsed.success) {
      const fieldErrors: FieldErrors = {}
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof FieldErrors
        if (field && !fieldErrors[field]) fieldErrors[field] = issue.message
      }
      setErrors(fieldErrors)
      return
    }
    setErrors({})
    setStatus({ state: 'sending' })

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      })
      const body = (await res.json().catch(() => ({}))) as { delivered?: boolean; error?: string }

      if (!res.ok) {
        setStatus({ state: 'error', message: body.error ?? 'Something went wrong. Please email me directly.' })
        return
      }

      if (body.delivered) {
        setStatus({ state: 'sent' })
        form.reset()
      } else {
        // Server reachable but no mail provider configured: hand off to the
        // visitor's mail app with everything prefilled.
        const subject = encodeURIComponent(`Hello from ${parsed.data.name}`)
        const mailBody = encodeURIComponent(`${parsed.data.message}\n\n— ${parsed.data.name} (${parsed.data.email})`)
        window.location.href = `mailto:${siteConfig.links.email}?subject=${subject}&body=${mailBody}`
        setStatus({ state: 'mailto' })
      }
    } catch {
      setStatus({ state: 'error', message: 'Network error. Please email me directly.' })
    }
  }

  const inputClasses = (invalid: boolean) =>
    `w-full rounded-md border bg-surface px-3.5 py-2.5 text-sm text-fg outline-none transition-colors
     placeholder:text-faint focus:border-faint ${invalid ? 'border-red-500/70' : 'border-line'}`

  if (status.state === 'sent') {
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-3 rounded-lg border border-line bg-surface p-10 text-center"
      >
        <CheckCircle2 className="h-8 w-8 text-accent" />
        <p className="font-medium">Message sent. Thank you!</p>
        <p className="text-sm text-muted">I usually reply within a day.</p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4 text-left">
      {/* Honeypot: hidden from humans (and screen readers), tempting to bots. */}
      <div className="absolute -left-[9999px] top-auto" aria-hidden="true">
        <label htmlFor="contact-company">Company</label>
        <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="label mb-2 block">
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className={inputClasses(!!errors.name)}
          />
          {errors.name && (
            <p id="contact-name-error" className="mt-1.5 text-xs text-red-500">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="contact-email" className="label mb-2 block">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className={inputClasses(!!errors.email)}
          />
          {errors.email && (
            <p id="contact-email-error" className="mt-1.5 text-xs text-red-500">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="label mb-2 block">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          placeholder="Hi Hemang, we're hiring for…"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          className={`${inputClasses(!!errors.message)} resize-y`}
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-1.5 text-xs text-red-500">
            {errors.message}
          </p>
        )}
      </div>

      {status.state === 'error' && (
        <div role="alert" className="flex items-start gap-2 rounded-md border border-red-500/40 px-3.5 py-2.5 text-sm text-red-500">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            {status.message}{' '}
            <a href={`mailto:${siteConfig.links.email}`} className="font-medium underline">
              {siteConfig.links.email}
            </a>
          </span>
        </div>
      )}

      {status.state === 'mailto' && (
        <div role="status" className="flex items-start gap-2 rounded-md border border-line px-3.5 py-2.5 text-sm text-muted">
          <Mail className="mt-0.5 h-4 w-4 shrink-0" />
          <span>Opening your email app with the message filled in. Just hit send there.</span>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={status.state === 'sending'}
          className="btn-solid disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status.state === 'sending' ? 'Sending…' : 'Send message'}
        </button>
      </div>
    </form>
  )
}
