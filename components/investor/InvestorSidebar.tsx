'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { LayoutDashboard, FileText, LogOut, Menu, X, TrendingUp, Mail, KeyRound } from 'lucide-react'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase/client'
import { toast } from 'sonner'
import { WLALogo } from '@/components/ui/logo'

const navItems = [
  { label: 'Dashboard',       href: '/portal/dashboard',       icon: LayoutDashboard },
  { label: 'Documents',       href: '/portal/documents',       icon: FileText },
  { label: 'Change Password', href: '/portal/update-password', icon: KeyRound },
  { label: 'Contact',         href: '/portal/contact',         icon: Mail },
]

export default function InvestorSidebar() {
  const pathname = usePathname()
  const router   = useRouter()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let active = true

    // Role changes (e.g. an admin revoking access) only update a row in the
    // `users` table - they don't touch the Auth session itself, so an already
    // logged-in investor's token keeps working until something actively
    // re-checks the role and acts on it. This runs on every mount, which
    // means every reload of any sidebar page - so revocation takes effect
    // the next time the investor reloads, without waiting for their token
    // to expire or for them to log out and back in.
    const verifyStillInvestor = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) { router.replace('/portal/login'); return }

      const { data: userRow, error } = await supabase
        .from('users')
        .select('role, investor_status')
        .eq('id', session.user.id)
        .single()

      if (!active) return

      if (error || !userRow || userRow.role !== 'investor' || userRow.investor_status === 'revoked') {
        await supabase.auth.signOut()
        toast.error('Your investor access has been removed. Please contact the WLA team.')
        router.replace('/portal/login')
      }
    }

    verifyStillInvestor()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      if (!session) router.replace('/portal/login')
    })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [router])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    toast.success('Logged out')
    router.replace('/portal/login')
  }

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setOpen(!open)}
        className="icon-btn lg:hidden fixed top-4 left-4 z-50"
        aria-label="Toggle menu"
        style={{ ['--icon-bg' as string]: 'var(--sidebar-bg)' }}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 p-6 overflow-y-auto transition-transform duration-300 z-40 flex flex-col ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
        style={{ background: 'var(--sidebar-bg)', borderRight: '1px solid var(--sidebar-border)' }}
      >
        {/* Logo + title */}
        <Link href="/portal/dashboard" className="flex items-center gap-3 mb-2">
          <WLALogo size={44} />
          <div>
            <p className="font-display text-xl font-black leading-none" style={{ color: 'var(--text-primary)' }}>
              WLA
            </p>
            <p className="font-mono mt-1 text-[0.58rem] uppercase tracking-[0.22em] leading-none" style={{ color: 'var(--text-gold)' }}>
              Investor Portal
            </p>
          </div>
        </Link>

        <div className="my-5" style={{ borderTop: '1px solid var(--sidebar-border)' }} />

        {/* Nav */}
        <nav className="flex-1 space-y-1.5">
          {navItems.map(item => {
            const Icon = item.icon
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={isActive ? 'page' : undefined}
                className="side-link"
              >
                <Icon size={16} className="flex-shrink-0" />
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Access note */}
        <div className="panel panel-gold mb-5 p-4">
          <div className="flex items-center gap-2 mb-1.5">
            <TrendingUp size={13} style={{ color: 'var(--text-gold)' }} />
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em]" style={{ color: 'var(--text-gold)' }}>Read-Only Access</p>
          </div>
          <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            Real-time visibility into your WLA investment. Updated by the admin team.
          </p>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="side-link"
        >
          <LogOut size={16} className="flex-shrink-0" />
          Logout
        </button>
      </aside>

      {open && (
        <div className="fixed inset-0 z-30 lg:hidden" style={{ background: 'rgba(0,0,0,0.7)' }} onClick={() => setOpen(false)} />
      )}
    </>
  )
}