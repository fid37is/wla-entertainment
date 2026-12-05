import type { Metadata } from 'next'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ContactForm } from '@/components/sections/ContactForm'
import { ContactDetails } from '@/components/sections/ContactDetails'

export const metadata: Metadata = {
  title: 'Contact - WLA Entertainment Ltd',
  description:
    'Get in touch with WLA Entertainment Ltd for investment enquiries, partnership opportunities, franchise licensing, or general correspondence.',
}

export default function ContactPage() {
  return (
    <div className="relative min-h-screen" style={{ background: 'var(--bg-base)', color: 'var(--text-primary)' }}>
      <div className="hero-grid pointer-events-none absolute inset-x-0 top-0 h-[720px]" aria-hidden="true" />
      <Navbar />
      <main className="relative mx-auto max-w-[83rem] px-6 pb-24 pt-32">

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16 lg:items-stretch">

          {/* Left */}
          <div className="flex flex-col justify-between gap-10">

            {/* Top - heading */}
            <div>
              <p className="eyebrow mb-6">Contact</p>
              <h1
                className="mb-6 font-display font-black leading-[0.98]"
                style={{ fontSize: 'clamp(3.2rem, 6vw, 5.6rem)', color: 'var(--text-primary)' }}
              >
                Get in Touch
              </h1>
              <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                For investment enquiries, partnership opportunities, franchise licensing, or general
                correspondence - reach us directly or use the form below.
              </p>
            </div>

            {/* Middle - contact details */}
            <ContactDetails />

            {/* Bottom - closing note */}
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-faint)' }}>
              We&apos;re a CAC-registered company incorporated in Nigeria, and we handle every
              enquiry personally through the founding team.
            </p>

          </div>

          {/* Right */}
          <ContactForm />

        </div>
      </main>
      <Footer />
    </div>
  )
}