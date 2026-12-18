/**
 * validation.ts — zod schemas shared by the API routes and the client forms.
 *
 * One schema, two consumers: the browser uses it for instant feedback, the
 * server re-validates the same shape (never trust the client). Length caps
 * bound both storage and email size; `.trim()` runs before the min checks so
 * whitespace-only input is rejected.
 */

import { z } from 'zod'

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please tell me your name.').max(100, 'Name is too long.'),
  email: z.string().trim().email('That email doesn’t look right.').max(254),
  message: z
    .string()
    .trim()
    .min(10, 'A few more words? (10 characters minimum.)')
    .max(4000, 'Message is too long (4000 characters max).'),
  /**
   * Honeypot — invisible to humans, autofilled by naive bots. Deliberately
   * accepted here (a validation error would expose the trap); the API route
   * silently drops any submission where it's non-empty.
   */
  company: z.string().max(200).optional(),
})

export type ContactInput = z.infer<typeof contactSchema>

