'use client'

import { Sun, Moon } from 'lucide-react'
import { useTheme } from '@/lib/theme'

export default function PortalNavbar() {
  const { theme, toggle } = useTheme()

  return (
    <header
      className="sticky top-0 z-30 flex items-center justify-end gap-3 px-6 py-3"
      style={{ background: 'var(--bg-base)', borderBottom: '1px solid var(--border-subtle)' }}
    >
      <button
        onClick={toggle}
        aria-label="Toggle theme"
        className="btn-ghost-shear btn-sm !px-5 !py-2.5"
      >
        {theme === 'dark' ? <Moon size={14} /> : <Sun size={14} />}
        {theme === 'dark' ? 'Dark' : 'Light'}
      </button>
    </header>
  )
}