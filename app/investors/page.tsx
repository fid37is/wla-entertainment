import type { Metadata } from 'next'
import { ArrowUpRight, ShieldCheck, Lock, Trophy, Handshake, Rocket, TrendingUp, Globe2 } from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { COMPANY } from '@/lib/constants'
import { InvestmentPillars } from '@/components/investor/InvestmentPillars'

export const metadata: Metadata = {
  title: 'Investor Relations - WLA Entertainment Ltd',
  description:
    "WLA Entertainment Ltd is raising Series A to build Africa's first continental obstacle sports IP franchise. Request the Information Memorandum directly.",
}

const WHAT_YOU_RECEIVE = [
  'Information Memorandum - full IM including financials, projections, and risk register',
  'Executive summary and investor briefing deck',
  'Data room access - legal, corporate, and supplier documentation',
  'Direct introductory call with the Founder & CEO',
  'Draft investor term sheet and SHA framework',
]

const SCALING_STEPS = [
  {
    icon: Trophy,
    title: 'Format Proven',
    body: 'Nigeria is the only market we own and operate directly today - the live proof of the format.',
  },
  {
    icon: Handshake,
    title: 'Local Partner Licenses It',
    body: 'A vetted operator in a new market licenses the format from us. We don\u2019t run that market - the local partner does.',
  },
  {
    icon: Rocket,
    title: 'New Market Launches',
    body: 'That partner stages their own national season under our format, branding, and competition rules.',
  },
  {
    icon: TrendingUp,
    title: 'Fees & Royalties Flow Back',
    body: 'We earn format fees and royalties from every licensed market, with minimal incremental cost.',
  },
]

export default function InvestorsPage() {
  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-base)', color: 'var(--text-primary)' }}>
      <Navbar />
      <main>

        {/* ── Hero ── */}
        <section className="relative overflow-hidden px-6 pb-20 pt-32">
          <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <div
            className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 opacity-50"
            style={{ background: 'radial-gradient(ellipse, rgba(234,179,8,0.07) 0%, transparent 65%)' }}
            aria-hidden="true"
          />
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">

              {/* Left - copy */}
              <div>
                <p className="eyebrow mb-6">Investor Relations</p>
                <h1
                  className="mb-8 font-display font-black leading-[0.98]"
                  style={{ fontSize: 'clamp(3.2rem, 7vw, 6rem)', color: 'var(--text-primary)' }}
                >
                  Series A<br />
                  <span className="text-gold-gradient">NGN 800M</span>
                </h1>
                <p className="mb-6 text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  We&apos;re raising an NGN 800M Series A. This isn&apos;t an investment in a television
                  season - it&apos;s an investment in the company that owns Africa&apos;s first continental
                  obstacle sports format.
                </p>
                <p className="mb-8 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  We own and operate Nigeria directly today. Once it proves the concept, we plan to license
                  the format to local partners across the continent - earning format fees and royalties with
                  minimal incremental cost. Investors back the format owner. The franchise travels.
                </p>
                <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:gap-6">
                  <a
                    href={`mailto:${COMPANY.email.investors}?subject=WLA Series A - IM Request`}
                    className="btn-shear btn-shear-gold"
                  >
                    Request Information Memorandum <ArrowUpRight size={16} />
                  </a>
                  <a href="/portal/login" className="btn-ghost-shear btn-ghost-gold">
                    Investor Portal <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>

              {/* Right - key figures */}
              <div className="panel hairline-grid grid-cols-1 self-start">
                {[
                  { value: 'NGN 800M',  label: 'Series A Target' },
                  { value: '220M+',     label: 'Nigerian Addressable Audience' },
                  { value: '1',         label: 'Active, Owned Franchise (Nigeria)' },
                  { value: '54',        label: 'Addressable African Markets' },
                  { value: '6 Streams', label: 'Revenue Sources - Season 1' },
                ].map((s) => (
                  <div key={s.label} className="hairline-cell flex items-center justify-between gap-6 px-7 py-5">
                    <span className="text-sm" style={{ color: 'var(--text-muted)' }}>{s.label}</span>
                    <span className="font-display text-3xl font-black text-gold-gradient">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Confidentiality notice ── */}
        <section className="px-6 py-6">
          <div className="mx-auto max-w-7xl">
            <div className="panel panel-gold flex items-start gap-4 p-6">
              <Lock size={16} className="mt-0.5 flex-shrink-0" style={{ color: 'var(--text-gold)' }} />
              <div>
                <p className="mb-1 text-sm font-bold" style={{ color: 'var(--text-gold)' }}>
                  Confidential Investment Information
                </p>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  Detailed financials, use-of-funds, risk register, supplier agreements, and investor terms
                  are contained in the WLA Entertainment Ltd Information Memorandum - issued exclusively to
                  verified prospective investors under NDA.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Investment pillars ── */}
        <section className="px-6 py-20 section-edge">
          <div className="mx-auto max-w-7xl">
            <div className="mb-14 text-center">
              <p className="eyebrow mb-5" style={{ justifyContent: 'center' }}>The Opportunity</p>
              <h2 className="font-display text-4xl font-black md:text-6xl" style={{ color: 'var(--text-primary)' }}>
                Why WLA, Why Now
              </h2>
            </div>
            <InvestmentPillars />
          </div>
        </section>

        {/* ── Franchise model ── */}
        <section className="px-6 py-20 section-edge">
          <div className="mx-auto max-w-7xl">
            <div className="mb-14 text-center">
              <p className="eyebrow mb-5" style={{ justifyContent: 'center' }}>How WLA Scales</p>
              <h2 className="mb-4 font-display text-4xl font-black md:text-6xl" style={{ color: 'var(--text-primary)' }}>
                One Format. Continental Reach.
              </h2>
              <p className="mx-auto max-w-2xl" style={{ color: 'var(--text-muted)' }}>
                We own the format and operate Nigeria directly. Beyond that, expansion works the same way
                everywhere: a local partner licenses the format and runs it in their own market. We don&apos;t
                pick the order - that&apos;s set by which partners come forward and close a deal, anywhere
                across the continent&apos;s 54 nations.
              </p>
            </div>

            <div className="relative grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {SCALING_STEPS.map((step, i) => {
                const Icon = step.icon
                return (
                  <div key={step.title} className="relative">
                    <div className="panel panel-flat panel-live h-full p-7">
                      <div className="icon-tile mb-5 h-12 w-12">
                        <Icon size={20} />
                      </div>
                      <p className="font-mono mb-1.5 text-[0.66rem] uppercase tracking-[0.18em]" style={{ color: 'var(--text-gold-muted)' }}>
                        Step {i + 1}
                      </p>
                      <p className="mb-2 font-display text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                        {step.title}
                      </p>
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                        {step.body}
                      </p>
                    </div>
                    {i < SCALING_STEPS.length - 1 && (
                      <div
                        className="absolute right-0 top-1/2 hidden -translate-y-1/2 translate-x-1/2 lg:block"
                        style={{ color: 'var(--text-faint)' }}
                        aria-hidden="true"
                      >
                        <ArrowUpRight size={16} style={{ transform: 'rotate(45deg)' }} />
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            <div
              className="panel panel-flat mx-auto mt-10 flex max-w-2xl items-start gap-3 p-5 text-left"
            >
              <Globe2 size={16} className="mt-0.5 flex-shrink-0" style={{ color: 'var(--text-gold)' }} />
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-faint)' }}>
                Nigeria is the only market we own and operate today. No other market has a signed licence
                yet, and there&apos;s no fixed order for what&apos;s next - that depends on which local
                partners come forward and close a deal, not a sequence we publish in advance.
              </p>
            </div>
          </div>
        </section>

        {/* ── What you receive ── */}
        <section className="px-6 py-20 section-edge">
          <div className="mx-auto max-w-4xl">
            <div className="mb-10 text-center">
              <p className="eyebrow mb-5" style={{ justifyContent: 'center' }}>Next Step</p>
              <h2 className="mb-4 font-display text-4xl font-black md:text-6xl" style={{ color: 'var(--text-primary)' }}>
                What Verified Investors Receive
              </h2>
              <p style={{ color: 'var(--text-muted)' }}>
                Full investment documentation issued under NDA to verified prospective investors only.
              </p>
            </div>
            <div className="panel panel-gold p-8 md:p-10">
              <ul className="space-y-4">
                {WHAT_YOU_RECEIVE.map((item) => (
                  <li key={item} className="flex items-start gap-4">
                    <div
                      className="mt-[0.45rem] h-3 w-[3px] flex-shrink-0"
                      style={{ background: 'var(--color-gold)', transform: 'skewX(var(--lean))' }}
                    />
                    <p style={{ color: 'var(--text-primary)' }}>{item}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── CTA / Contact ── */}
        <section className="px-6 py-20 section-edge">
          <div className="mx-auto max-w-3xl text-center">
            <div className="tag tag-tint mb-7 px-5 py-2.5">
              <ShieldCheck size={13} /> Series A - NGN 800M Open
            </div>

            <h2
              className="mb-5 font-display text-4xl font-black md:text-6xl"
              style={{ color: 'var(--text-primary)' }}
            >
              Request the Information Memorandum
            </h2>

            <p className="mb-10 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Begin the investor verification process by submitting an enquiry below.
              All enquiries are handled directly by{' '}
              <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Fidelis Agba</span>
              {', Founder & CEO, and '}
              <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Peace George</span>
              {', Investment Lead.'}
            </p>

            {/* Verification process steps */}
            <div className="panel panel-flat mx-auto mb-10 max-w-lg p-7 text-left">
              <p className="font-mono mb-4 text-[0.7rem] uppercase tracking-[0.2em]" style={{ color: 'var(--text-gold)' }}>
                Verification Process
              </p>
              {[
                'Submit your enquiry via the button below',
                'Our team will respond within 48 hours',
                'NDA issued and executed',
                'Full Information Memorandum and data room access granted',
              ].map((step, i) => (
                <div
                  key={step}
                  className="flex items-start gap-4 py-2.5"
                  style={{ borderBottom: i < 3 ? '1px solid var(--border-subtle)' : 'none' }}
                >
                  <span className="icon-tile font-mono h-6 w-6 text-[0.66rem] font-bold">
                    {i + 1}
                  </span>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {step}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-col items-center gap-5 sm:flex-row sm:justify-center sm:gap-8">
              <a
                href={`mailto:${COMPANY.email.investors}?subject=WLA Series A - IM Request`}
                className="btn-shear btn-shear-gold"
              >
                Request Information Memorandum <ArrowUpRight size={16} />
              </a>
              <a href="/portal/login" className="btn-ghost-shear btn-ghost-gold">
                Investor Portal <ArrowUpRight size={16} />
              </a>
            </div>

            <p className="mt-8 text-xs leading-relaxed" style={{ color: 'var(--text-faint)' }}>
              This page provides a high-level overview only. It does not constitute an offer to sell or
              solicitation to buy securities. The full Information Memorandum - including financials,
              risk register, and terms - is issued exclusively to verified prospective investors under a
              signed NDA. WLA Entertainment Ltd · {COMPANY.rc} · Incorporated May 2026.
            </p>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  )
}