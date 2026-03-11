'use client'

import { useCroissantStore } from '@/lib/hooks/useCroissantStore'
import { LeaderboardRow } from '@/components/leaderboard/LeaderboardRow'
import { ArtDecoSeparator } from '@/components/ui/ArtDecoSeparator'
import Link from 'next/link'

export default function LeaderboardPage() {
  const { getLeaderboard } = useCroissantStore()
  const leaderboard = getLeaderboard()

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {/* Heading */}
      <div className="text-center mb-10">
        <p className="font-serif-display text-xs uppercase tracking-[0.4em] text-gold mb-2">
          ✦ Rankings ✦
        </p>
        <h1 className="font-serif-display text-3xl md:text-4xl font-black text-charcoal uppercase tracking-wider">
          The Grand Leaderboard
        </h1>
        <ArtDecoSeparator variant="ornate" className="my-4" />
        <p className="font-serif-body text-lg italic text-charcoal/60 max-w-xl mx-auto">
          Boston&apos;s most distinguished croissants, ranked by discerning palates. Scores are the arithmetic mean of all submitted ratings.
        </p>
      </div>

      {leaderboard.length === 0 ? (
        <div className="text-center py-16 space-y-4">
          <span className="text-6xl">🥐</span>
          <p className="font-serif-body text-lg italic text-charcoal/50">
            No ratings have been submitted yet. Visit a bakery and file your first dispatch.
          </p>
          <Link href="/bakeries" className="btn-primary inline-block mt-4">
            Explore Bakeries →
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {leaderboard.map((bakery, i) => (
            <div key={bakery.id}>
              <LeaderboardRow bakery={bakery} rank={i + 1} />
              {i < leaderboard.length - 1 && (
                <ArtDecoSeparator variant="minimal" className="py-1" />
              )}
            </div>
          ))}
        </div>
      )}

      {leaderboard.length > 0 && (
        <div className="mt-10 text-center">
          <ArtDecoSeparator variant="ornate" className="mb-6" />
          <p className="font-serif-body text-sm italic text-charcoal/40">
            Rankings update immediately upon submission. Scores are calculated as the arithmetic mean of all dimensions per bakery.
          </p>
        </div>
      )}
    </div>
  )
}
