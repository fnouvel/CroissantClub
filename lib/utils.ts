import type { Bakery, CroissantRating, BakeryWithStats } from './types'

export function computeBakeryStats(bakery: Bakery, ratings: CroissantRating[]): BakeryWithStats {
  const bakeryRatings = ratings.filter(r => r.bakeryId === bakery.id)
  const count = bakeryRatings.length

  if (count === 0) {
    return { ...bakery, averageOverall: 0, averageTexture: 0, averageButteriness: 0, averageAppearance: 0, ratingCount: 0 }
  }

  const avg = (field: keyof Pick<CroissantRating, 'overallScore' | 'texture' | 'butteriness' | 'appearance'>) =>
    bakeryRatings.reduce((sum, r) => sum + r[field], 0) / count

  return {
    ...bakery,
    averageOverall: avg('overallScore'),
    averageTexture: avg('texture'),
    averageButteriness: avg('butteriness'),
    averageAppearance: avg('appearance'),
    ratingCount: count,
  }
}

export function formatScore(score: number): string {
  if (!score || score === 0) return '—'
  return score.toFixed(1)
}

export function getRankSuffix(rank: number): string {
  const mod100 = rank % 100
  if (mod100 >= 11 && mod100 <= 13) return 'th'
  switch (rank % 10) {
    case 1: return 'st'
    case 2: return 'nd'
    case 3: return 'rd'
    default: return 'th'
  }
}

export function generateId(): string {
  return crypto.randomUUID()
}

export function formatDate(isoString: string): string {
  const date = new Date(isoString)
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}
