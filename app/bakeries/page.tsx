'use client'

import { useCroissantStore } from '@/lib/hooks/useCroissantStore'
import { BakeryGrid } from '@/components/bakery/BakeryGrid'
import { ArtDecoSeparator } from '@/components/ui/ArtDecoSeparator'
import { computeBakeryStats } from '@/lib/utils'

export default function BakeriesPage() {
  const { bakeries, ratings } = useCroissantStore()

  const bakeriesWithStats = bakeries.map(b => computeBakeryStats(b, ratings))

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Page heading */}
      <div className="text-center mb-10">
        <p className="font-serif-display text-xs uppercase tracking-[0.4em] text-gold mb-2">
          ✦ The Directory ✦
        </p>
        <h1 className="font-serif-display text-3xl md:text-4xl font-black text-charcoal uppercase tracking-wider">
          Boston Croissant Directory
        </h1>
        <ArtDecoSeparator variant="ornate" className="my-4" />
        <p className="font-serif-body text-lg italic text-charcoal/60 max-w-xl mx-auto">
          A curated survey of Boston&apos;s finest purveyors of viennoiserie — visited, rated, and documented by discerning palates.
        </p>
      </div>

      <BakeryGrid bakeries={bakeriesWithStats} />
    </div>
  )
}
