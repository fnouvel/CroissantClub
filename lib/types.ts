export interface Bakery {
  id: string
  name: string
  neighborhood: string
  address: string
  description: string
  imageUrl?: string
}

export interface CroissantRating {
  id: string
  bakeryId: string
  overallScore: number  // 1–5
  texture: number       // 1–5: shatteringly flaky vs dense
  butteriness: number   // 1–5: rich buttery flavor
  appearance: number    // 1–5: golden color, shape, cross-section
  notes: string
  date: string          // ISO string
}

export interface BakeryWithStats extends Bakery {
  averageOverall: number
  averageTexture: number
  averageButteriness: number
  averageAppearance: number
  ratingCount: number
}
