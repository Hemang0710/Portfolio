'use client'

import { Moon, Sun } from 'lucide-react'

// The current theme lives on <html data-theme>; CSS swaps the icon, so no state or hydration mismatch.
export default function ThemeToggle() {
  function toggle() {
    const root = document.documentElement
    const next = root.dataset.theme === 'light' ? 'dark' : 'light'
    if (next === 'light') root.dataset.theme = 'light'
    else delete root.dataset.theme
    try {
      localStorage.setItem('theme', next)
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle light and dark theme"
      className="grid h-9 w-9 place-items-center rounded-md text-muted transition-colors hover:bg-line/60 hover:text-fg"
    >
      <Sun className="hidden h-4 w-4 [[data-theme=light]_&]:block" />
      <Moon className="h-4 w-4 [[data-theme=light]_&]:hidden" />
    </button>
  )
}
