/**
 * POST /api/contact — the contact form endpoint.
 *
 * Defense in depth for a public write endpoint:
 *  - zod validation with hard length caps (server re-validates the client)
 *  - honeypot field: bots that fill "company" get a 200 and silence, so they
 *    can't tell they were caught
 *  - per-IP sliding-window rate limit (5 messages / 10 min)
 *  - oversized payloads rejected before parsing
 *
 * Delivery is pluggable: with RESEND_API_KEY set the message is emailed via
 * the Resend REST API; without it the endpoint honestly reports
 * `delivered: false` and the client falls back to a prefilled mailto — no
 * silent black holes.
 */

import { NextResponse } from 'next/server'
import { rateLimit, clientIpFrom } from '@/lib/rate-limit'
import { contactSchema } from '@/lib/validation'
import { siteConfig } from '@/lib/site-config'

export const runtime = 'nodejs'

const MAX_BODY_BYTES = 16 * 1024
const RATE = { limit: 5, windowMs: 10 * 60_000 }

function json(body: unknown, init?: ResponseInit) {
  return NextResponse.json(body, {
    ...init,
    headers: { 'Cache-Control': 'no-store', ...init?.headers },
  })
}

async function deliverViaResend(input: { name: string; email: string; message: string }) {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) return { attempted: false as const, delivered: false }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? 'Portfolio <onboarding@resend.dev>',
      to: [process.env.CONTACT_TO_EMAIL ?? siteConfig.links.email],
      reply_to: input.email,
      subject: `Portfolio contact from ${input.name}`,
      // Plain text on purpose: nothing user-controlled is rendered as HTML.
      text: `From: ${input.name} <${input.email}>\n\n${input.message}`,
    }),
  })

  return { attempted: true as const, delivered: response.ok }
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get('content-length') ?? 0)
  if (contentLength > MAX_BODY_BYTES) {
    return json({ error: 'Payload too large.' }, { status: 413 })
  }

  const ip = clientIpFrom(request.headers)
  const gate = rateLimit(`contact:${ip}`, RATE)
  if (!gate.ok) {
    return json(
      { error: 'Too many messages from this address — please try again in a few minutes.' },
      { status: 429, headers: { 'Retry-After': String(gate.retryAfterSeconds) } },
    )
  }

  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return json({ error: 'Body must be JSON.' }, { status: 400 })
  }

  const parsed = contactSchema.safeParse(payload)
  if (!parsed.success) {
    return json({ error: parsed.error.issues[0]?.message ?? 'Invalid input.' }, { status: 400 })
  }

  // Honeypot tripped: pretend success so bots don't adapt.
  if (parsed.data.company) {
    return json({ ok: true, delivered: true })
  }

  try {
    const result = await deliverViaResend(parsed.data)
    if (result.attempted && !result.delivered) {
      return json({ error: 'The mail service rejected the message. Please email me directly.' }, { status: 502 })
    }
    return json({ ok: true, delivered: result.delivered })
  } catch {
    return json({ error: 'Could not send right now. Please email me directly.' }, { status: 502 })
  }
}
