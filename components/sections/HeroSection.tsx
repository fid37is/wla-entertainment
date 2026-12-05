'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, ShieldCheck } from 'lucide-react'
import { COMPANY, FRANCHISES, NNW_SEASON_1 } from '@/lib/constants'

export function HeroSection() {
  const [mounted, setMounted] = useState(false)
  const nnw = FRANCHISES[0] // Nigeria Next Warrior - the live flagship franchise

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 50)
    return () => clearTimeout(t)
  }, [])

  const fade = (delay: number) => ({
    opacity: mounted ? 1 : 0,
    transition: `opacity 0.8s var(--ease-out) ${delay}ms`,
  })

  return (
    <section className="relative overflow-hidden px-6 pb-20 pt-32 md:pb-24 md:pt-44">

      {/* ── Background: course grid, lane lines, a slanted slab behind the panel ── */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="hero-grid absolute inset-0" />
        <div className="hero-lanes absolute inset-y-0 right-0 hidden w-[58%] lg:block" />
        <div
          className="hero-slab absolute -right-[6%] bottom-0 top-[22%] hidden w-[40%] lg:block"
        />
        <div
          className="absolute left-1/4 top-0 h-[620px] w-[620px] -translate-x-1/2 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(234,179,8,0.08) 0%, transparent 65%)' }}
        />
        {/* fade into the next section */}
        <div
          className="absolute inset-x-0 bottom-0 h-32"
          style={{ background: 'linear-gradient(to bottom, transparent, var(--bg-base))' }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-end gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">

          {/* ── Left: copy ── */}
          <div>
            {/* Eyebrow badge */}
            <div className="eyebrow mb-9" style={fade(0)}>
              Warriors League Africa
              <span style={{ opacity: 0.3 }}>·</span>
              <span className="flex items-center gap-2">
                <span className="dot-live" style={{ background: 'var(--color-gold)' }} />
                Series A Open
              </span>
            </div>

            {/* Headline - copy unchanged. Each line wipes in along the lean angle. */}
            <div className="mb-8">
              <h1
                className="font-display reveal-wipe font-black"
                style={{
                  ['--d' as string]: '150ms',
                  fontSize: 'clamp(3rem, 8vw, 6.5rem)',
                  whiteSpace: 'nowrap',
                  WebkitTextStroke: '1.5px var(--text-primary)',
                  color: 'transparent',
                  lineHeight: 0.95,
                }}
              >
                Africa&apos;s
              </h1>
              <h1
                className="font-display reveal-wipe font-black"
                style={{
                  ['--d' as string]: '380ms',
                  fontSize: 'clamp(3rem, 8vw, 6.5rem)',
                  whiteSpace: 'nowrap',
                  color: 'var(--color-gold)',
                  lineHeight: 0.95,
                }}
              >
                Warrior League
              </h1>
            </div>

            {/* Sub-headline - the human story. Copy unchanged. */}
            <p
              className="mb-11 max-w-xl text-base leading-[1.75] md:text-lg"
              style={{ color: 'var(--text-secondary)', ...fade(600) }}
            >
              Every athlete who&apos;s ever been told they&apos;re too old, too slow, or too far
              from the spotlight to make it - this is where they prove it wrong. We&apos;re
              building the continental network, the broadcast, and the franchise to find them.
            </p>

            {/* CTAs */}
            <div className="flex flex-col gap-4 sm:flex-row sm:gap-8" style={fade(760)}>
              <Link href="/investors" className="btn-shear btn-shear-gold group">
                View Investment Case
                <ArrowUpRight size={16} />
              </Link>
              <a href="/franchises" className="btn-ghost-shear">
                View All Franchises
              </a>
            </div>

            {/* Legal badge */}
            <div
              className="font-mono mt-12 flex items-center gap-2 text-[0.68rem] tracking-[0.04em]"
              style={{ color: 'var(--text-faint)', ...fade(950) }}
            >
              <ShieldCheck size={12} style={{ color: 'var(--color-gold-deeper)' }} />
              {COMPANY.name} · {COMPANY.rc}
            </div>
          </div>

          {/* ── Right: NNW flagship panel ── */}
          <div className="relative pt-4" style={fade(500)}>
            <div className="panel px-7 pb-7 pt-10" style={{ background: 'color-mix(in srgb, var(--bg-base) 82%, transparent)', backdropFilter: 'blur(6px)' }}>
              <span className="tag tag-green panel-tab">
                <span className="dot-live" />
                Flagship Franchise — Live
              </span>

              <h3 className="font-display mb-2 text-3xl font-black md:text-4xl" style={{ color: 'var(--text-primary)' }}>
                NNW — Nigeria
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {nnw.name}: six geopolitical zones, one Grand Finale.
              </p>

              {/* Zone bar - one slanted segment per zone, filling in sequence */}
              <div className="mt-6 flex gap-2" aria-hidden="true">
                {Array.from({ length: NNW_SEASON_1.zoneCount }).map((_, i) => (
                  <div
                    key={i}
                    className="zone-seg h-[7px] flex-1"
                    style={{ ['--i' as string]: i, background: 'var(--color-gold)' }}
                  />
                ))}
              </div>

              {/* Stat row */}
              <div
                className="font-mono mt-6 flex items-stretch justify-between gap-4 pt-5 text-[0.64rem] uppercase tracking-[0.12em]"
                style={{ borderTop: '1px solid var(--line)', color: 'var(--text-secondary)' }}
              >
                <div>
                  <b className="font-display mb-1 block text-3xl font-black leading-none tracking-normal" style={{ color: 'var(--text-primary)' }}>
                    {NNW_SEASON_1.zoneCount}
                  </b>
                  Zones
                </div>
                <span aria-hidden="true" className="w-px self-stretch" style={{ background: 'var(--line-strong)', transform: 'skewX(var(--lean))' }} />
                <div>
                  <b className="font-display mb-1 block text-3xl font-black leading-none tracking-normal" style={{ color: 'var(--text-primary)' }}>
                    {NNW_SEASON_1.totalContestants}
                  </b>
                  Contestants
                </div>
                <span aria-hidden="true" className="w-px self-stretch" style={{ background: 'var(--line-strong)', transform: 'skewX(var(--lean))' }} />
                <div>
                  <b className="font-display mb-1 block text-3xl font-black leading-none tracking-normal" style={{ color: 'var(--text-primary)' }}>
                    {NNW_SEASON_1.grandFinaleFinalists}
                  </b>
                  Finalists
                </div>
              </div>

              <a
                href={nnw.url ?? undefined}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shear btn-shear-green mt-7 w-full"
              >
                Visit NNW Website <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
