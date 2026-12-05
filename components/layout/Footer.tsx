'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { WLALogo } from '@/components/ui/logo'
import { SOCIAL_LINKS } from '@/lib/social'
import { COMPANY } from '@/lib/constants'

const FOOTER_LINKS = {
  Company: [
    { label: 'About WLA', href: '/about' },
    { label: 'Franchises', href: '/franchises' },
    { label: 'Business Pillars', href: '/#business' },
    { label: 'Investor Relations', href: '/investors' },
    { label: 'Contact', href: '/contact' },
  ],
  Franchises: [
    { label: 'NNW - Nigeria', href: 'https://naijaninja.net', external: true },
    { label: 'GNW - Ghana', href: null },
    { label: 'KNW - Kenya', href: null },
    { label: 'SANW - South Africa', href: null },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms & Conditions', href: '/terms' },
  ],
}

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="section-edge" style={{ background: 'var(--bg-surface)' }}>
      <div className="mx-auto max-w-[83rem] px-6 pb-10 pt-20">

        {/* Top grid */}
        <div className="grid grid-cols-1 gap-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">

          {/* Brand + social */}
          <div>
            <div className="mb-6 flex items-center gap-3">
              <WLALogo size={44} />
              <div>
                <p className="font-display text-lg font-black leading-none" style={{ color: 'var(--text-primary)' }}>WLA Entertainment Ltd</p>
                <p className="font-mono mt-1.5 text-[0.6rem] uppercase leading-none tracking-[0.22em]" style={{ color: 'var(--text-gold)' }}>
                  Warriors League Africa
                </p>
              </div>
            </div>
            <p className="mb-7 max-w-xs text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              We&apos;re building Africa&apos;s first continental warrior competition franchise network.
            </p>

            {/* Social icons */}
            <div className="mb-7 flex flex-wrap gap-3">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="icon-btn h-9 w-9"
                >
                  <s.Icon size={15} color="currentColor" />
                </a>
              ))}
            </div>

            <div className="font-mono space-y-1.5 text-[0.68rem] tracking-[0.04em]" style={{ color: 'var(--text-faint)' }}>
              <p>{COMPANY.rc}</p>
              <p>Asaba, Delta State, Nigeria</p>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([group, links]) => (
            <div key={group}>
              <h4
                className="font-mono mb-6 pb-3 text-[0.68rem] uppercase tracking-[0.2em]"
                style={{ color: 'var(--text-primary)', borderBottom: '1px solid var(--line)' }}
              >
                {group}
              </h4>
              <ul className="space-y-3.5">
                {links.map((link) => (
                  <li key={link.label}>
                    {link.href ? (
                      'external' in link && link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-slide text-sm"
                        >
                          {link.label} <ArrowUpRight size={11} />
                        </a>
                      ) : (
                        <Link href={link.href} className="link-slide text-sm">
                          {link.label}
                        </Link>
                      )
                    ) : (
                      <span className="text-sm" style={{ color: 'var(--text-faint)' }}>{link.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="font-mono mt-16 flex flex-col items-start justify-between gap-5 pt-6 text-[0.66rem] tracking-[0.06em] sm:flex-row sm:items-center"
          style={{ borderTop: '1px solid var(--line)', color: 'var(--text-faint)' }}
        >
          <p>© {year} WLA Entertainment Ltd. All rights reserved.</p>
          <span className="livery" aria-hidden="true" />
        </div>
      </div>
    </footer>
  )
}
