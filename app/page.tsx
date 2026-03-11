'use client'

import Link from 'next/link'
import { Calendar } from 'lucide-react'
import { useCroissantStore } from '@/lib/hooks/useCroissantStore'
import { BakeryCard } from '@/components/bakery/BakeryCard'
import { ArtDecoSeparator } from '@/components/ui/ArtDecoSeparator'
import { ArtDecoBorder } from '@/components/ui/ArtDecoBorder'
import { StarRating } from '@/components/ui/StarRating'
import { formatDate } from '@/lib/utils'

export default function HomePage() {
  const { getTopBakeries, getRecentRatings } = useCroissantStore()
  const topBakeries = getTopBakeries(3)
  const recentRatings = getRecentRatings(5)

  return (
    <div>
      {/* ── Hero Banner ─────────────────────────────────────── */}
      <section className="bg-charcoal text-ivory relative overflow-hidden">
        {/* Decorative background pattern */}
        <div className="absolute inset-0 bg-art-deco-stripe opacity-30 pointer-events-none" />

        {/* Gold geometric border lines */}
        <div className="border-b-2 border-gold/20 absolute top-6 left-0 right-0" />
        <div className="border-b border-gold/10 absolute top-8 left-0 right-0" />
        <div className="border-t-2 border-gold/20 absolute bottom-6 left-0 right-0" />
        <div className="border-t border-gold/10 absolute bottom-8 left-0 right-0" />

        <div className="relative max-w-3xl mx-auto px-4 py-20 md:py-28 text-center">
          <p className="font-serif-display text-xs uppercase tracking-[0.5em] text-gold/70 mb-4">
            ◆ Boston, Massachusetts ◆
          </p>

          <h1 className="font-serif-display text-4xl md:text-6xl font-black text-ivory uppercase leading-tight tracking-wide">
            The Croissant<br />
            <span className="text-gold">Report</span>
          </h1>

          <ArtDecoSeparator variant="ornate" className="my-6" />

          <p className="font-serif-body text-lg md:text-xl italic text-ivory/70 leading-relaxed max-w-xl mx-auto">
            Documenting the finest viennoiserie across Boston&apos;s great bakeries.
            Field-tested by dedicated palates since 2026.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <Link href="/bakeries" className="btn-primary">
              Explore Bakeries →
            </Link>
            <Link href="/leaderboard" className="btn-secondary">
              View Rankings
            </Link>
          </div>
        </div>
      </section>

      {/* ── Top 3 Bakeries ───────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <p className="font-serif-display text-xs uppercase tracking-[0.4em] text-gold mb-2">
            ✦ Currently Leading ✦
          </p>
          <h2 className="font-serif-display text-2xl md:text-3xl font-black text-charcoal uppercase tracking-wider">
            This Season&apos;s Finest
          </h2>
          <ArtDecoSeparator variant="ornate" className="mt-3" />
        </div>

        {topBakeries.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {topBakeries.map(bakery => (
              <BakeryCard key={bakery.id} bakery={bakery} />
            ))}
          </div>
        ) : (
          <p className="text-center font-serif-body italic text-charcoal/50">
            No ratings yet — be the first to visit a bakery.
          </p>
        )}

        <div className="text-center mt-8">
          <Link
            href="/leaderboard"
            className="font-serif-display text-sm uppercase tracking-widest text-gold hover:text-gold-light transition-colors border-b border-gold/40 pb-0.5"
          >
            See Full Leaderboard →
          </Link>
        </div>
      </section>

      {/* ── Recent Dispatches ─────────────────────────────────── */}
      {recentRatings.length > 0 && (
        <section className="bg-cream py-16">
          <div className="max-w-3xl mx-auto px-4">
            <div className="text-center mb-10">
              <p className="font-serif-display text-xs uppercase tracking-[0.4em] text-gold mb-2">
                ✦ Field Notes ✦
              </p>
              <h2 className="font-serif-display text-2xl md:text-3xl font-black text-charcoal uppercase tracking-wider">
                Recent Dispatches
              </h2>
              <ArtDecoSeparator variant="ornate" className="mt-3" />
            </div>

            <div className="space-y-4">
              {recentRatings.map(rating => (
                <ArtDecoBorder key={rating.id} className="p-4 bg-ivory hover:shadow-gold transition-shadow">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/bakeries/${rating.bakeryId}`}
                        className="font-serif-display font-bold text-burgundy hover:text-burgundy-light transition-colors"
                      >
                        {rating.bakeryName}
                      </Link>
                      {rating.notes && (
                        <p className="font-serif-body text-sm italic text-charcoal/60 mt-1 line-clamp-2">
                          &ldquo;{rating.notes}&rdquo;
                        </p>
                      )}
                    </div>
                    <div className="text-right flex-shrink-0">
                      <StarRating value={rating.overallScore} size="sm" />
                      <div className="flex items-center gap-1 justify-end mt-1 text-charcoal/40">
                        <Calendar size={10} />
                        <span className="font-serif-body text-xs">{formatDate(rating.date)}</span>
                      </div>
                    </div>
                  </div>
                </ArtDecoBorder>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA Section ──────────────────────────────────────── */}
      <section className="max-w-2xl mx-auto px-4 py-16 text-center">
        <ArtDecoSeparator variant="ornate" className="mb-8" />
        <h2 className="font-serif-display text-2xl md:text-3xl font-black text-charcoal uppercase tracking-wider mb-3">
          Ready to Rate?
        </h2>
        <p className="font-serif-body text-lg italic text-charcoal/60 mb-8">
          Visit one of Boston&apos;s bakeries, order a croissant, and file your dispatch. The club depends on your discernment.
        </p>
        <Link href="/bakeries" className="btn-primary">
          Find a Bakery ✦
        </Link>
        <ArtDecoSeparator variant="ornate" className="mt-8" />
      </section>
    </div>
  )
}
