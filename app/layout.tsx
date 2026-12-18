import type { Metadata, Viewport } from 'next'
import { headers } from 'next/headers'
import { Geist } from 'next/font/google'
import './globals.css'

const sans = Geist({ subsets: ['latin'], variable: '--font-sans' })

/**
 * Render per request: middleware.ts issues a fresh CSP nonce on every
 * response, and only dynamic rendering can stamp it onto script tags.
 */
export const dynamic = 'force-dynamic'

const title = 'Hemang Patel — AI & Software Engineer'
const description =
  'Software engineer in Toronto building LLM applications, AI agents and the APIs underneath them. Python, TypeScript, FastAPI, PostgreSQL.'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title,
  description,
  authors: [{ name: 'Hemang Patel' }],
  openGraph: { title, description, type: 'website', locale: 'en_CA', images: ['/hemang-photo.jpg'] },
  twitter: { card: 'summary', title, description },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0b' },
    { media: '(prefers-color-scheme: light)', color: '#fafaf7' },
  ],
}

// Runs before paint so a saved light theme never flashes dark.
const themeScript = `try{if(localStorage.getItem('theme')==='light')document.documentElement.dataset.theme='light'}catch(e){}`

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const nonce = (await headers()).get('x-nonce') ?? undefined
  return (
    <html lang="en" className={sans.variable} suppressHydrationWarning>
      <head>
        <script nonce={nonce} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      {/* Extensions like Grammarly add attributes to <body> before React hydrates. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}
