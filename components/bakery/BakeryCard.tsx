import Link from 'next/link'
import { MapPin } from 'lucide-react'
import { ArtDecoBorder } from '../ui/ArtDecoBorder'
import { StarRating } from '../ui/StarRating'
import { ArtDecoSeparator } from '../ui/ArtDecoSeparator'
import { formatScore } from '@/lib/utils'
import type { BakeryWithStats } from '@/lib/types'

interface BakeryCardProps {
  bakery: BakeryWithStats
}

export function BakeryCard({ bakery }: BakeryCardProps) {
  return (
    <Link href={`/bakeries/${bakery.id}`} className="block group focus:outline-none">
      <ArtDecoBorder
        cornerAccents
        className="bg-cream h-full flex flex-col transition-shadow group-hover:shadow-gold group-focus:shadow-gold"
      >
        {/* Image / placeholder */}
        <div className="h-40 bg-burgundy flex items-center justify-center relative overflow-hidden border-b-2 border-gold/50">
          {bakery.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={bakery.imageUrl} alt={bakery.name} className="w-full h-full object-cover" />
          ) : (
            <div className="text-center">
              <span className="text-6xl">🥐</span>
              <div className="absolute inset-0 bg-gradient-to-t from-burgundy-dark/60 to-transparent" />
            </div>
          )}
          {/* Neighborhood badge */}
          <div className="absolute bottom-2 left-3 bg-charcoal/80 px-2 py-0.5">
            <div className="flex items-center gap-1">
              <MapPin size={10} className="text-gold" />
              <span className="font-serif-display text-xs uppercase tracking-widest text-gold">
                {bakery.neighborhood}
              </span>
            </div>
          </div>
        </div>

        <div className="p-4 flex-1 flex flex-col">
          <h3 className="font-serif-display font-bold text-lg text-burgundy leading-tight">
            {bakery.name}
          </h3>

          <ArtDecoSeparator variant="minimal" className="py-1 my-1" />

          <div className="mt-auto">
            {bakery.ratingCount > 0 ? (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <StarRating value={bakery.averageOverall} size="sm" />
                  <span className="font-serif-display text-sm font-bold text-gold">
                    {formatScore(bakery.averageOverall)}
                  </span>
                </div>
                <span className="font-serif-body text-xs text-charcoal/50 italic">
                  {bakery.ratingCount} {bakery.ratingCount === 1 ? 'rating' : 'ratings'}
                </span>
              </div>
            ) : (
              <p className="font-serif-body text-sm italic text-charcoal/50">
                Be the first to rate!
              </p>
            )}
          </div>
        </div>
      </ArtDecoBorder>
    </Link>
  )
}
