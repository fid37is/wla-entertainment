'use client'

import { PILLARS } from '@/lib/constants'

export function BusinessSection() {
  return (
    <section
      id="business"
      className="px-6 py-24 section-edge"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-xl">
          <p className="eyebrow mb-5">What We Do</p>
          <h2 className="font-display mb-5 font-black" style={{ fontSize: 'clamp(2.4rem, 5.4vw, 4rem)', color: 'var(--text-primary)' }}>
            Business Pillars
          </h2>
          <p style={{ color: 'var(--text-muted)' }}>
            Six registered activities. One continental sports entertainment model.
          </p>
        </div>

        <div className="hairline-grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((pillar, i) => (
            <div key={pillar.title} className="hairline-cell group p-8 md:p-9">
              <p className="numeral mb-7 text-[3.4rem]">
                {String(i + 1).padStart(2, '0')}
              </p>
              <h3 className="font-display mb-3 text-xl font-black" style={{ color: 'var(--text-primary)' }}>
                {pillar.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
