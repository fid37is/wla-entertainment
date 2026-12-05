import { STATS } from '@/lib/constants'

export function StatStrip() {
  return (
    <div className="relative overflow-hidden" style={{ background: 'var(--color-green)' }}>
      {/* lane lines on the lean angle, fading in from the right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-1/2"
        style={{
          background: 'repeating-linear-gradient(102deg, transparent 0 40px, color-mix(in srgb, var(--color-paper) 10%, transparent) 40px 41px)',
          WebkitMaskImage: 'linear-gradient(270deg, var(--color-navy-deep), transparent)',
          maskImage: 'linear-gradient(270deg, var(--color-navy-deep), transparent)',
        }}
      />
      <div className="relative mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="stat-cell px-6 py-8 md:px-8 md:py-11">
            <b
              className="font-display block text-[2.4rem] font-black leading-none md:text-[3.4rem]"
              style={{ color: 'var(--color-paper)' }}
            >
              {s.value}
            </b>
            <span
              className="font-mono mt-3 block text-[0.62rem] uppercase tracking-[0.16em]"
              style={{ color: 'color-mix(in srgb, var(--color-paper) 80%, transparent)' }}
            >
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
