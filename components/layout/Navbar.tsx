'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Menu, X, Sun, Moon } from 'lucide-react'
import { WLALogo } from '@/components/ui/logo'
import { cn } from '@/lib/utils'
import { useTheme } from '@/lib/theme'

const NAV_LINKS = [
  { label: 'About',      href: '/about' },
  { label: 'Franchises', href: '/franchises' },
  { label: 'Business',   href: '/#business' },
  { label: 'Investors',  href: '/investors' },
  { label: 'Contact',    href: '/contact' }
]

export function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled]     = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { theme, toggle } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMobileOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const isActive = (href: string) => {
    if (href.includes('#')) return pathname === href.split('#')[0]
    return pathname === href || pathname.startsWith(href + '/')
  }

  return (
    <nav
      data-scrolled={scrolled}
      className="nav-bar fixed inset-x-0 top-0 z-50"
    >
      <div className={cn('mx-auto flex max-w-[83rem] items-center justify-between px-6 transition-[padding] duration-300', scrolled ? 'py-2.5' : 'py-4')}>

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <WLALogo size={48} />
          <div>
            <p className="font-display text-xl font-black leading-none" style={{ color: 'var(--text-primary)' }}>
              WLA
            </p>
            <p className="font-mono mt-1 text-[0.6rem] uppercase leading-none tracking-[0.22em]" style={{ color: 'var(--text-gold)' }}>
              Entertainment Ltd
            </p>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-0.5 md:flex">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href)
            return (
              <Link
                key={link.label}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className="nav-link"
              >
                {link.label}
              </Link>
            )
          })}
        </div>

        {/* Desktop right controls */}
        <div className="hidden items-center gap-5 md:flex">
          <button
            onClick={toggle}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="icon-btn"
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <a href="/portal/login" className="btn-shear btn-shear-gold btn-sm mr-3">
            Investor Portal <ArrowUpRight size={14} />
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={toggle}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="icon-btn"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            onClick={() => setMobileOpen(v => !v)}
            className="icon-btn"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="menu-in px-6 pb-8 pt-3 md:hidden"
          style={{
            background: 'color-mix(in srgb, var(--bg-base) 97%, transparent)',
            borderTop: '1px solid var(--line)',
            borderBottom: '1px solid var(--line)',
          }}
        >
          <div className="flex flex-col">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href)
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className="font-display flex items-center gap-4 py-3.5 text-3xl font-black transition-colors"
                  style={{
                    color: active ? 'var(--text-gold)' : 'var(--text-primary)',
                    borderBottom: '1px solid var(--line)',
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="inline-block h-5 transition-all"
                    style={{
                      width: active ? 6 : 0,
                      background: 'var(--color-gold)',
                      transform: 'skewX(var(--lean))',
                    }}
                  />
                  {link.label}
                </Link>
              )
            })}
            <a
              href="/portal/login"
              className="btn-shear btn-shear-gold mt-6 w-full"
            >
              Investor Portal <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}