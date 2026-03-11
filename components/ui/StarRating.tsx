'use client'

import { useState } from 'react'
import { Star } from 'lucide-react'

interface StarRatingProps {
  value: number
  onChange?: (score: number) => void
  size?: 'sm' | 'md' | 'lg'
}

const sizeMap = {
  sm: 14,
  md: 18,
  lg: 24,
}

export function StarRating({ value, onChange, size = 'md' }: StarRatingProps) {
  const [hovered, setHovered] = useState(0)
  const isInteractive = !!onChange
  const iconSize = sizeMap[size]

  const displayValue = isInteractive ? (hovered || value) : value

  function getStarFill(starIndex: number): { filled: boolean; partial: number } {
    const threshold = starIndex
    if (displayValue >= threshold) return { filled: true, partial: 0 }
    const partial = displayValue - (threshold - 1)
    if (partial > 0 && partial < 1) return { filled: false, partial }
    return { filled: false, partial: 0 }
  }

  return (
    <div className="flex items-center gap-0.5" role={isInteractive ? 'group' : undefined}>
      {[1, 2, 3, 4, 5].map(star => {
        const { filled, partial } = getStarFill(star)

        if (isInteractive) {
          return (
            <button
              key={star}
              type="button"
              onClick={() => onChange(star)}
              onMouseEnter={() => setHovered(star)}
              onMouseLeave={() => setHovered(0)}
              className="focus:outline-none transition-transform hover:scale-110"
              aria-label={`Rate ${star} stars`}
            >
              <Star
                size={iconSize}
                className={filled ? 'text-gold' : 'text-gold/30'}
                fill={filled ? '#C9A84C' : 'transparent'}
                stroke={filled ? '#C9A84C' : '#C9A84C'}
                strokeOpacity={filled ? 1 : 0.4}
              />
            </button>
          )
        }

        // Display mode: support fractional stars
        if (partial > 0) {
          return (
            <div key={star} className="relative" style={{ width: iconSize, height: iconSize }}>
              {/* Empty star base */}
              <Star size={iconSize} className="text-gold/30 absolute" fill="transparent" stroke="#C9A84C" strokeOpacity={0.4} />
              {/* Partial fill using clip */}
              <div className="absolute overflow-hidden" style={{ width: `${partial * 100}%` }}>
                <Star size={iconSize} fill="#C9A84C" stroke="#C9A84C" />
              </div>
            </div>
          )
        }

        return (
          <Star
            key={star}
            size={iconSize}
            className={filled ? 'text-gold' : 'text-gold/30'}
            fill={filled ? '#C9A84C' : 'transparent'}
            stroke={filled ? '#C9A84C' : '#C9A84C'}
            strokeOpacity={filled ? 1 : 0.4}
          />
        )
      })}
    </div>
  )
}
