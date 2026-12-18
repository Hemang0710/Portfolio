/* Smoke test: load the site in system Chrome/Edge, fail on console errors,
 * and screenshot desktop dark, desktop light, and mobile.
 * Usage: npm run start, then `npm run smoke [outDir]`. */
import { chromium } from 'playwright'

const OUT = process.argv[2] ?? '.'
const URL = process.env.SMOKE_URL ?? 'http://localhost:3000/'
const errors = []

let browser
for (const channel of ['chrome', 'msedge']) {
  try {
    browser = await chromium.launch({ channel })
    break
  } catch {}
}
if (!browser) throw new Error('No system Chrome/Edge found')

async function shot(name, viewport, theme) {
  const page = await browser.newPage({ viewport })
  page.on('console', (m) => m.type() === 'error' && errors.push(`${name}: ${m.text()}`))
  page.on('pageerror', (e) => errors.push(`${name}: ${e.message}`))
  if (theme) await page.addInitScript((t) => localStorage.setItem('theme', t), theme)
  await page.goto(URL, { waitUntil: 'networkidle' })
  // Scroll through so lazy-loaded images are in the full-page shot.
  for (let y = 0; y < (await page.evaluate(() => document.body.scrollHeight)); y += 600) {
    await page.mouse.wheel(0, 600)
    await page.waitForTimeout(80)
  }
  await page.waitForLoadState('networkidle')
  await page.waitForTimeout(600)
  await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: true })
  await page.close()
}

await shot('desktop-dark', { width: 1440, height: 900 }, 'dark')
await shot('desktop-light', { width: 1440, height: 900 }, 'light')
await shot('mobile', { width: 390, height: 844 })
await browser.close()

if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}
console.log('OK: no console or page errors')
