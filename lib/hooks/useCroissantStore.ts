'use client'

import { useEffect, useState } from 'react'
import { useLocalStorage } from './useLocalStorage'
import { SEED_BAKERIES, SEED_RATINGS } from '../seed-data'
import { computeBakeryStats, generateId } from '../utils'
import type { Bakery, CroissantRating, BakeryWithStats } from '../types'

const BAKERIES_KEY = 'croissantclub_bakeries'
const RATINGS_KEY = 'croissantclub_ratings'
const INITIALIZED_KEY = 'croissantclub_initialized'

export function useCroissantStore() {
  const [bakeries, setBakeries] = useLocalStorage<Bakery[]>(BAKERIES_KEY, SEED_BAKERIES)
  const [ratings, setRatings] = useLocalStorage<CroissantRating[]>(RATINGS_KEY, SEED_RATINGS)

  // Seed data on first ever load
  useEffect(() => {
    if (typeof window === 'undefined') return
    const initialized = window.localStorage.getItem(INITIALIZED_KEY)
    if (!initialized) {
      window.localStorage.setItem(BAKERIES_KEY, JSON.stringify(SEED_BAKERIES))
      window.localStorage.setItem(RATINGS_KEY, JSON.stringify(SEED_RATINGS))
      window.localStorage.setItem(INITIALIZED_KEY, 'true')
      setBakeries(SEED_BAKERIES)
      setRatings(SEED_RATINGS)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  function getBakery(id: string): Bakery | undefined {
    return bakeries.find(b => b.id === id)
  }

  function getRatingsForBakery(id: string): CroissantRating[] {
    return ratings
      .filter(r => r.bakeryId === id)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }

  function getBakeryStats(id: string): BakeryWithStats | undefined {
    const bakery = getBakery(id)
    if (!bakery) return undefined
    return computeBakeryStats(bakery, ratings)
  }

  function addRating(rating: Omit<CroissantRating, 'id' | 'date'>): void {
    const newRating: CroissantRating = {
      ...rating,
      id: generateId(),
      date: new Date().toISOString(),
    }
    const updated = [...ratings, newRating]
    setRatings(updated)
  }

  function getLeaderboard(): BakeryWithStats[] {
    return bakeries
      .map(b => computeBakeryStats(b, ratings))
      .filter(b => b.ratingCount > 0)
      .sort((a, b) => b.averageOverall - a.averageOverall)
  }

  function getTopBakeries(n: number): BakeryWithStats[] {
    return getLeaderboard().slice(0, n)
  }

  function getRecentRatings(n: number): (CroissantRating & { bakeryName: string })[] {
    return [...ratings]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, n)
      .map(r => {
        const bakery = getBakery(r.bakeryId)
        return { ...r, bakeryName: bakery?.name ?? 'Unknown Bakery' }
      })
  }

  return {
    bakeries,
    ratings,
    getBakery,
    getRatingsForBakery,
    getBakeryStats,
    addRating,
    getLeaderboard,
    getTopBakeries,
    getRecentRatings,
  }
}

// Also export a convenience type
export type CroissantStore = ReturnType<typeof useCroissantStore>
