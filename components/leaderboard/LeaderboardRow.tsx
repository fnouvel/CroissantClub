import Link from 'next/link'
import { StarRating } from '../ui/StarRating'
import { formatScore, getRankSuffix } from '@/lib/utils'
import type { BakeryWithStats } from '@/lib/types'

interface LeaderboardRowProps {
  bakery: BakeryWithStats
  rank: number
}

const medalStyles: Record<number, { border: string; rankColor: string; rankSymbol?: string }> = {
  1: { border: 'border-l-4 border-l-gold bg-gold/5', rankColor: 'text-gold', rankSymbol: '✦' },
  2: { border: 'border-l-4 border-l-cream', rankColor: 'text-cream/70' },
  3: { border: 'border-l-4 border-l-gold/40', rankColor: 'text-gold/60' },
}

export function LeaderboardRow({ bakery, rank }: LeaderboardRowProps) {
  const style = medalStyles[rank] ?? { border: 'border-l-4 border-l-charcoal/20', rankColor: 'text-charcoal/40' }
  const suffix = getRankSuffix(rank)

  return (
    <Link href={`/bakeries/${bakery.id}`} className="block group focus:outline-none">
      <div
        className={`flex items-center gap-4 px-5 py-4 bg-cream border-2 border-gold/30
          transition-all hover:border-gold hover:shadow-gold group-focus:border-gold
          ${style.border}`}
      >
        {/* Rank */}
        <div className="w-12 text-center flex-shrink-0">
          {style.rankSymbol ? (
            <div className="flex flex-col items-center">
              <span className="text-gold text-xl leading-none">{style.rankSymbol}</span>
              <span className={`font-serif-display font-black text-sm ${style.rankColor}`}>
                {rank}<sup className="text-xs">{suffix}</sup>
              </span>
            </div>
          ) : (
            <span className={`font-serif-display font-black text-lg ${style.rankColor}`}>
              {rank}<sup className="text-xs font-normal">{suffix}</sup>
            </span>
          )}
        </div>

        {/* Bakery info */}
        <div className="flex-1 min-w-0">
          <p className="font-serif-display font-bold text-burgundy text-lg leading-tight truncate">
            {bakery.name}
          </p>
          <p className="font-serif-display text-xs uppercase tracking-widest text-charcoal/50 mt-0.5">
            {bakery.neighborhood}
          </p>
        </div>

        {/* Score */}
        <div className="text-right flex-shrink-0">
          <div className="flex items-center justify-end gap-2">
            <StarRating value={bakery.averageOverall} size="sm" />
            <span className="font-serif-display font-black text-xl text-gold">
              {formatScore(bakery.averageOverall)}
            </span>
          </div>
          <p className="font-serif-body text-xs italic text-charcoal/40 mt-0.5">
            {bakery.ratingCount} {bakery.ratingCount === 1 ? 'rating' : 'ratings'}
          </p>
        </div>
      </div>
    </Link>
  )
}
