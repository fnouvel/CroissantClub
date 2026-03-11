import { BakeryCard } from './BakeryCard'
import type { BakeryWithStats } from '@/lib/types'

interface BakeryGridProps {
  bakeries: BakeryWithStats[]
}

export function BakeryGrid({ bakeries }: BakeryGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {bakeries.map(bakery => (
        <BakeryCard key={bakery.id} bakery={bakery} />
      ))}
    </div>
  )
}
