import Link from 'next/link'
import { ArtDecoSeparator } from '../ui/ArtDecoSeparator'

export function ArtDecoFooter() {
  return (
    <footer className="bg-charcoal text-ivory mt-20">
      <div className="art-deco-stripe" />
      <div className="border-t-2 border-gold/80" />

      <div className="max-w-6xl mx-auto px-4 py-10">
        <ArtDecoSeparator variant="ornate" className="mb-8" />

        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3">
            <span className="text-gold/50 text-xl">✦</span>
            <p className="font-serif-display text-lg font-bold text-gold tracking-widest uppercase">
              CroissantClub
            </p>
            <span className="text-gold/50 text-xl">✦</span>
          </div>

          <p className="font-serif-body text-sm text-ivory/50 italic">
            Documenting Boston&apos;s finest viennoiserie since 2026
          </p>

          <nav className="flex items-center justify-center gap-4 flex-wrap">
            {[
              { href: '/', label: 'Home' },
              { href: '/bakeries', label: 'Bakeries' },
              { href: '/leaderboard', label: 'Leaderboard' },
            ].map((link, i) => (
              <span key={link.href} className="flex items-center gap-4">
                {i > 0 && <span className="text-gold/30 text-xs">◆</span>}
                <Link
                  href={link.href}
                  className="font-serif-display text-xs uppercase tracking-widest text-ivory/50 hover:text-gold transition-colors"
                >
                  {link.label}
                </Link>
              </span>
            ))}
          </nav>

          <p className="font-serif-body text-xs text-ivory/30">
            © 2026 CroissantClub — All Croissants Rated with Love in Boston
          </p>
        </div>

        <ArtDecoSeparator variant="minimal" className="mt-8" />
      </div>

      <div className="border-b-2 border-gold/80" />
      <div className="art-deco-stripe" />
    </footer>
  )
}
