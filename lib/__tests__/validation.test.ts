import { describe, expect, it } from 'vitest'
import { contactSchema } from '../validation'

const valid = {
  name: 'Jane Recruiter',
  email: 'jane@company.com',
  message: 'We would love to talk to you about a role.',
  company: '',
}

describe('contactSchema', () => {
  it('accepts a valid submission', () => {
    expect(contactSchema.safeParse(valid).success).toBe(true)
  })

  it('trims before validating, so whitespace-only fields fail', () => {
    expect(contactSchema.safeParse({ ...valid, name: '   ' }).success).toBe(false)
    expect(contactSchema.safeParse({ ...valid, message: '          ' }).success).toBe(false)
  })

  it('rejects malformed emails and over-long messages', () => {
    expect(contactSchema.safeParse({ ...valid, email: 'not-an-email' }).success).toBe(false)
    expect(contactSchema.safeParse({ ...valid, message: 'x'.repeat(4001) }).success).toBe(false)
  })

  it('accepts a filled honeypot (the API drops it silently instead)', () => {
    const parsed = contactSchema.safeParse({ ...valid, company: 'Bot Corp' })
    expect(parsed.success).toBe(true)
    if (parsed.success) expect(parsed.data.company).toBe('Bot Corp')
  })
})
