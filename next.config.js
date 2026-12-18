/** @type {import('next').NextConfig} */

/**
 * Static security headers — applied to every response, including static
 * assets and API routes. The Content-Security-Policy is NOT here: it needs a
 * per-request nonce, so it lives in middleware.ts.
 */
const securityHeaders = [
  // Force HTTPS for two years, including subdomains (browsers ignore this
  // header on plain-HTTP responses, so it's safe in local dev).
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  // Never MIME-sniff responses into executable types.
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  // Legacy clickjacking defence (CSP frame-ancestors covers modern browsers).
  { key: 'X-Frame-Options', value: 'DENY' },
  // Full referrer only within the same origin.
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  // This site never needs powerful browser APIs — say so explicitly.
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
]

const nextConfig = {
  reactStrictMode: true,
  // Don't advertise the framework version to scanners.
  poweredByHeader: false,
  async headers() {
    return [{ source: '/(.*)', headers: securityHeaders }]
  },
}

module.exports = nextConfig
