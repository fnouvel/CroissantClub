'use client'

import Link from 'next/link'
import { MapPin, ArrowLeft, Calendar } from 'lucide-react'
import { useCroissantStore } from '@/lib/hooks/useCroissantStore'
import { BakeryStats } from '@/components/bakery/BakeryStats'
import { ArtDecoSeparator } from '@/components/ui/ArtDecoSeparator'
import { ArtDecoBorder } from '@/components/ui/ArtDecoBorder'
import { StarRating } from '@/components/ui/StarRating'
import { formatDate } from '@/lib/utils'

interface PageProps {
  params: { id: string }
}

export default function BakeryDetailPage({ params }: PageProps) {
  const { getBakery, getBakeryStats, getRatingsForBakery } = useCroissantStore()

  const bakery = getBakery(params.id)
  const stats = getBakeryStats(params.id)
  const ratings = getRatingsForBakery(params.id)

  if (!bakery || !stats) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <span className="text-6xl">🥐</span>
        <h1 className="font-serif-display text-2xl font-bold text-charcoal mt-4">
          Bakery Not Found
        </h1>
        <p className="font-serif-body italic text-charcoal/60 mt-2">
          This establishment does not appear in our records.
        </p>
        <Link href="/bakeries" className="btn-primary inline-block mt-6">
          ← Return to Directory
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      {/* Back link */}
      <Link
        href="/bakeries"
        className="inline-flex items-center gap-2 font-serif-display text-xs uppercase tracking-widest text-gold hover:text-gold-light transition-colors mb-8"
      >
        <ArrowLeft size={14} />
        All Bakeries
      </Link>

      {/* Hero image / placeholder */}
      <div className="h-52 md:h-72 bg-burgundy border-2 border-gold flex items-center justify-center mb-8 relative overflow-hidden">
        {bakery.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={bakery.imageUrl} alt={bakery.name} className="w-full h-full object-cover" />
        ) : (
          <div className="text-center">
            <span className="text-8xl">🥐</span>
            <div className="absolute inset-0 bg-gradient-to-t from-burgundy-dark/80 via-transparent to-transparent" />
          </div>
        )}
        {/* Corner ornaments */}
        <span className="absolute top-2 left-2 text-gold text-base">◆</span>
        <span className="absolute top-2 right-2 text-gold text-base">◆</span>
        <span className="absolute bottom-2 left-2 text-gold text-base">◆</span>
        <span className="absolute bottom-2 right-2 text-gold text-base">◆</span>
      </div>

      {/* Bakery info */}
      <div className="text-center mb-8">
        <p className="font-serif-display text-xs uppercase tracking-[0.35em] text-gold mb-2">
          {bakery.neighborhood}
        </p>
        <h1 className="font-serif-display text-3xl md:text-4xl font-black text-burgundy">
          {bakery.name}
        </h1>
        <div className="flex items-center justify-center gap-2 mt-2 text-charcoal/60">
          <MapPin size={14} className="text-gold" />
          <span className="font-serif-body text-sm">{bakery.address}</span>
        </div>
        <ArtDecoSeparator variant="ornate" className="my-4" />
        <p className="font-serif-body text-base text-charcoal/70 leading-relaxed max-w-2xl mx-auto">
          {bakery.description}
        </p>
      </div>

      {/* Scorecard */}
      <section className="mb-8">
        <BakeryStats stats={stats} />
      </section>

      {/* CTA */}
      <div className="text-center mb-10">
        <Link href={`/rate/${bakery.id}`} className="btn-primary inline-block">
          Rate This Croissant ✦
        </Link>
      </div>

      <ArtDecoSeparator variant="ornate" />

      {/* Ratings list */}
      <section className="mt-8">
        <h2 className="font-serif-display font-black text-sm uppercase tracking-[0.3em] text-charcoal text-center mb-6">
          Field Dispatches
        </h2>

        {ratings.length === 0 ? (
          <p className="font-serif-body text-center italic text-charcoal/50">
            No ratings recorded yet.
          </p>
        ) : (
          <div className="space-y-4">
            {ratings.map(rating => (
              <ArtDecoBorder key={rating.id} className="p-5 bg-cream">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex items-center gap-2">
                    <StarRating value={rating.overallScore} size="md" />
                    <span className="font-serif-display font-bold text-gold">
                      {rating.overallScore}/5
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-charcoal/40">
                    <Calendar size={12} />
                    <span className="font-serif-body text-xs">{formatDate(rating.date)}</span>
                  </div>
                </div>

                {rating.notes && (
                  <p className="font-serif-body text-base italic text-charcoal/70 leading-relaxed mb-3">
                    &ldquo;{rating.notes}&rdquo;
                  </p>
                )}

                {/* Sub-scores */}
                <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-gold/20">
                  {[
                    { label: 'Texture', value: rating.texture },
                    { label: 'Butteriness', value: rating.butteriness },
                    { label: 'Appearance', value: rating.appearance },
                  ].map(({ label, value }) => (
                    <div key={label} className="text-center">
                      <p className="font-serif-display text-xs uppercase tracking-wider text-charcoal/50">{label}</p>
                      <p className="font-serif-display font-bold text-gold">{value}/5</p>
                    </div>
                  ))}
                </div>
              </ArtDecoBorder>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
