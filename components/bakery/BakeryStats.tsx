import { StarRating } from '../ui/StarRating'
import { ArtDecoSeparator } from '../ui/ArtDecoSeparator'
import { ArtDecoBorder } from '../ui/ArtDecoBorder'
import { formatScore } from '@/lib/utils'
import type { BakeryWithStats } from '@/lib/types'

interface BakeryStatsProps {
  stats: BakeryWithStats
}

const dimensions = [
  { key: 'averageOverall' as const, label: 'Overall Score', description: 'Holistic impression' },
  { key: 'averageTexture' as const, label: 'Texture', description: 'Flakiness & airy interior' },
  { key: 'averageButteriness' as const, label: 'Butteriness', description: 'Rich buttery flavour' },
  { key: 'averageAppearance' as const, label: 'Appearance', description: 'Colour, shape & cross-section' },
]

export function BakeryStats({ stats }: BakeryStatsProps) {
  if (stats.ratingCount === 0) {
    return (
      <ArtDecoBorder className="p-6 bg-cream">
        <p className="font-serif-body text-center italic text-charcoal/50">
          No ratings yet — be the first to visit and score this croissant.
        </p>
      </ArtDecoBorder>
    )
  }

  return (
    <ArtDecoBorder cornerAccents className="bg-cream">
      <div className="p-6">
        <div className="text-center mb-4">
          <h3 className="font-serif-display font-black text-sm uppercase tracking-[0.3em] text-charcoal">
            Croissant Scorecard
          </h3>
          <p className="font-serif-body text-xs italic text-charcoal/50 mt-1">
            Based on {stats.ratingCount} {stats.ratingCount === 1 ? 'rating' : 'ratings'}
          </p>
        </div>
        <ArtDecoSeparator variant="full" className="mb-4" />

        <dl className="space-y-0">
          {dimensions.map(({ key, label, description }) => (
            <div key={key} className="flex items-center justify-between py-3 border-b border-gold/15 last:border-b-0">
              <div>
                <dt className="font-serif-display text-sm font-bold uppercase tracking-wider text-charcoal">
                  {label}
                </dt>
                <dd className="font-serif-body text-xs italic text-charcoal/50">{description}</dd>
              </div>
              <div className="flex items-center gap-3">
                <StarRating value={stats[key]} size="sm" />
                <span className="font-serif-display font-bold text-gold text-sm w-6 text-right">
                  {formatScore(stats[key])}
                </span>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </ArtDecoBorder>
  )
}
