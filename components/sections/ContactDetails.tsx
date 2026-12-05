'use client'

import { Mail, Phone, MapPin } from 'lucide-react'
import { COMPANY } from '@/lib/constants'
import { SOCIAL_LINKS } from '@/lib/social'

const CONTACT_ITEMS = [
  {
    Icon: Mail,
    label: 'General & Investor',
    value: COMPANY.email.general,
    href: `mailto:${COMPANY.email.general}`,
  },
  {
    Icon: Mail,
    label: 'Support',
    value: COMPANY.email.support,
    href: `mailto:${COMPANY.email.support}`,
  },
  {
    Icon: Phone,
    label: 'Phone',
    value: COMPANY.phone,
    href: COMPANY.phoneHref,
  },
  {
    Icon: MapPin,
    label: 'Address',
    value: COMPANY.address,
    href: null,
  },
]

export function ContactDetails() {
  return (
    <div className="space-y-8">

      {/* Contact items */}
      <div className="space-y-6">
        {CONTACT_ITEMS.map(({ Icon, label, value, href }) => (
          <div key={label} className="flex items-start gap-3">
            <div className="icon-tile mt-0.5 h-10 w-10">
              <Icon size={15} />
            </div>
            <div>
              <p className="font-mono mb-1 text-[0.62rem] uppercase tracking-[0.18em]" style={{ color: 'var(--text-faint)' }}>
                {label}
              </p>
              {href ? (
                <a
                  href={href}
                  className="text-sm transition-colors"
                  style={{ color: 'var(--text-primary)' }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-gold)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-primary)')}
                >
                  {value}
                </a>
              ) : (
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>{value}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div style={{ borderTop: '1px solid var(--border-subtle)' }} />

      {/* Social links */}
      <div>
        <p className="font-mono mb-4 text-[0.62rem] uppercase tracking-[0.18em]" style={{ color: 'var(--text-faint)' }}>
          Follow WLA
        </p>
        <div className="flex flex-wrap gap-2">
          {SOCIAL_LINKS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="tag tag-quiet px-4 py-2.5 transition-colors hover:text-[color:var(--text-gold)]"
            >
              <s.Icon size={14} color="currentColor" />
              {s.label}
            </a>
          ))}
        </div>
      </div>

    </div>
  )
}