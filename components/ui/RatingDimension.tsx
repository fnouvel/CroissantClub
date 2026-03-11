import { StarRating } from './StarRating'

interface RatingDimensionProps {
  label: string
  value: number
  onChange: (val: number) => void
  description?: string
}

export function RatingDimension({ label, value, onChange, description }: RatingDimensionProps) {
  return (
    <div className="py-4 border-b border-gold/20 last:border-b-0">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <p className="font-serif-display text-sm font-bold uppercase tracking-widest text-charcoal">
            {label}
          </p>
          {description && (
            <p className="font-serif-body text-sm italic text-charcoal/60 mt-0.5">{description}</p>
          )}
        </div>
        <div className="flex items-center gap-3">
          <StarRating value={value} onChange={onChange} size="lg" />
          <span className="font-serif-body text-sm text-charcoal/50 w-8 text-right">
            {value > 0 ? `${value}/5` : '—'}
          </span>
        </div>
      </div>
    </div>
  )
}
