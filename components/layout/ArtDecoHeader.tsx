'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/bakeries', label: 'Bakeries' },
  { href: '/leaderboard', label: 'Leaderboard' },
]

export function ArtDecoHeader() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="bg-charcoal text-ivory relative z-50">
      {/* Decorative top stripe */}
      <div className="art-deco-stripe" />

      {/* Gold top border */}
      <div className="border-t-2 border-gold/80" />

      <div className="max-w-6xl mx-auto px-4">
        {/* Logo row */}
        <div className="py-5 text-center border-b border-gold/30">
          <Link href="/" className="group inline-block">
            <div className="flex items-center justify-center gap-3">
              <span className="text-gold/60 text-2xl">✦</span>
              <h1 className="font-serif-display text-2xl md:text-3xl font-black text-gold tracking-[0.15em] uppercase">
                CroissantClub
              </h1>
              <span className="text-gold/60 text-2xl">✦</span>
            </div>
            <p className="font-serif-body text-xs uppercase tracking-[0.3em] text-gold/60 mt-1">
              Boston&apos;s Finest Croissants
            </p>
          </Link>
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center justify-center gap-2 py-3">
          {navLinks.map((link, i) => (
            <div key={link.href} className="flex items-center gap-2">
              {i > 0 && <span className="text-gold/40 text-xs">◆</span>}
              <Link
                href={link.href}
                className={`font-serif-display text-sm uppercase tracking-widest px-4 py-1 transition-colors
                  ${pathname === link.href
                    ? 'text-gold border-b-2 border-gold'
                    : 'text-ivory/70 hover:text-gold'
                  }`}
              >
                {link.label}
              </Link>
            </div>
          ))}
        </nav>

        {/* Mobile nav toggle */}
        <div className="md:hidden flex items-center justify-end py-3">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-gold p-1 focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-charcoal-light border-t border-gold/30">
          <nav className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-1">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`font-serif-display text-sm uppercase tracking-widest py-2 px-4 border-l-2 transition-colors
                  ${pathname === link.href
                    ? 'text-gold border-gold'
                    : 'text-ivory/70 border-transparent hover:text-gold hover:border-gold/50'
                  }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}

      {/* Bottom gold border */}
      <div className="border-b-2 border-gold/80" />
      <div className="art-deco-stripe" />
    </header>
  )
}
