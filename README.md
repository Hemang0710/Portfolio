# Hemang Patel — Portfolio

Personal site for Hemang Patel, AI & software engineer in Toronto. One
server-rendered page, a dark-first design with a light theme, and a real contact
form behind it.

Built with Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS and zod.

## What's in it

- **Single page, server-rendered.** Only two client components: the theme toggle
  and the contact form. No animation library, no 3D, no client-side data fetching.
- **Theme without flash.** Dark by default; a tiny pre-paint script (carrying the
  CSP nonce) applies a saved light preference before first paint.
- **`POST /api/contact`.** Shared zod schema on client and server, honeypot field,
  per-IP sliding-window rate limit, payload cap. Emails via Resend when
  `RESEND_API_KEY` is set, otherwise falls back to a prefilled `mailto:`.
- **Security headers.** Per-request nonce CSP with `'strict-dynamic'`
  (`middleware.ts`), plus HSTS, `nosniff`, `frame-ancestors 'none'`,
  `Referrer-Policy` and `Permissions-Policy` (`next.config.js`).
- **Accessible basics.** Skip link, visible focus rings, semantic landmarks,
  `prefers-reduced-motion` respected.

## Editing content

| Change                                             | File                    |
|----------------------------------------------------|-------------------------|
| Projects, experience, skills, education, certs     | `lib/portfolio-data.ts` |
| Name, links, resume path                           | `lib/site-config.ts`    |
| Intro, about text, layout                          | `app/page.tsx`          |
| Colors (both themes)                               | `app/globals.css`       |

Project screenshots live in `public/projects/`; the resume is
`public/Hemang_Patel_Resume.pdf`.

## Running it

```bash
npm install
npm run dev          # http://localhost:3000
npm test             # vitest: rate limiter + validation
npm run build && npm run start
npm run smoke        # with the server running: screenshots + console-error check
```

## Environment variables

All optional (see `.env.example`):

| Variable               | Purpose                                                  |
|------------------------|----------------------------------------------------------|
| `RESEND_API_KEY`       | Email delivery for `/api/contact` (else mailto fallback) |
| `CONTACT_TO_EMAIL`     | Where contact messages go                                |
| `CONTACT_FROM_EMAIL`   | Verified Resend sender                                   |
| `NEXT_PUBLIC_SITE_URL` | Absolute URL for Open Graph metadata                     |

## Structure

```
app/
  layout.tsx            fonts, metadata, pre-paint theme script
  page.tsx              every section of the site
  globals.css           theme tokens (dark default, light override)
  api/contact/route.ts  contact endpoint
components/
  ContactForm.tsx
  ThemeToggle.tsx
lib/
  portfolio-data.ts     content
  site-config.ts        links
  rate-limit.ts · validation.ts · __tests__/
middleware.ts           nonce CSP
```

## Deploy

Import the repo on Vercel, set the optional env vars above, deploy.
