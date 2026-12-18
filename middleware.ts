/**
 * middleware.ts — per-request security headers with a nonce-based CSP.
 *
 * Every HTML response gets a strict Content-Security-Policy: scripts must
 * carry this request's cryptographic nonce ('strict-dynamic' then lets those
 * trusted scripts load Next's chunks). That shuts down injected-script XSS
 * without resorting to script-src 'unsafe-inline'.
 *
 * Next.js reads the CSP from the forwarded request headers and stamps the
 * nonce onto every script tag it renders — which is why the root layout
 * forces dynamic rendering (a build-time static page couldn't carry a
 * per-request nonce).
 *
 * Static headers that don't vary per request (HSTS, nosniff, …) live in
 * next.config.js so they also cover static assets and API routes.
 */

import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  // 122 bits of randomness, base64-encoded (Edge runtime: btoa, no Buffer).
  const nonce = btoa(crypto.randomUUID())
  const isDev = process.env.NODE_ENV === 'development'

  const csp = [
    `default-src 'self'`,
    // Dev needs eval for React Fast Refresh; production stays strict.
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDev ? " 'unsafe-eval'" : ''}`,
    // 'unsafe-inline' for styles only: Next and next/image set inline
    // style attributes. Style injection is a far smaller risk than script
    // injection, which stays nonce-locked above.
    `style-src 'self' 'unsafe-inline'`,
    `img-src 'self' blob: data:`,
    `font-src 'self'`,
    `connect-src 'self'${isDev ? ' ws: wss:' : ''}`,
    `worker-src 'self' blob:`,
    `object-src 'none'`,
    `base-uri 'self'`,
    `form-action 'self'`,
    `frame-ancestors 'none'`,
    ...(isDev ? [] : ['upgrade-insecure-requests']),
  ].join('; ')

  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-nonce', nonce)
  requestHeaders.set('Content-Security-Policy', csp)

  const response = NextResponse.next({ request: { headers: requestHeaders } })
  response.headers.set('Content-Security-Policy', csp)
  return response
}

export const config = {
  matcher: [
    /*
     * Apply to all HTML routes; skip API routes, Next internals, static
     * assets, and prefetch requests (they reuse the original page's nonce).
     */
    {
      source: '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:pdf|jpg|jpeg|png|svg|webp|ico|txt|xml)$).*)',
      missing: [
        { type: 'header', key: 'next-router-prefetch' },
        { type: 'header', key: 'purpose', value: 'prefetch' },
      ],
    },
  ],
}
