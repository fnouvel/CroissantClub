'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArtDecoSeparator } from '../ui/ArtDecoSeparator'
import { RatingDimension } from '../ui/RatingDimension'
import { useCroissantStore } from '@/lib/hooks/useCroissantStore'

interface RatingFormProps {
  bakeryId: string
  bakeryName: string
}

export function RatingForm({ bakeryId, bakeryName }: RatingFormProps) {
  const router = useRouter()
  const { addRating } = useCroissantStore()

  const [overallScore, setOverallScore] = useState(0)
  const [texture, setTexture] = useState(0)
  const [butteriness, setButteriness] = useState(0)
  const [appearance, setAppearance] = useState(0)
  const [notes, setNotes] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const allScored = overallScore > 0 && texture > 0 && butteriness > 0 && appearance > 0

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!allScored) {
      setError('Please rate all four dimensions before submitting.')
      return
    }
    setError(null)
    addRating({ bakeryId, overallScore, texture, butteriness, appearance, notes })
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="text-center py-12 space-y-4">
        <div className="text-6xl">🥐</div>
        <ArtDecoSeparator variant="ornate" />
        <h2 className="font-serif-display text-2xl font-bold text-burgundy uppercase tracking-widest">
          Rating Submitted
        </h2>
        <p className="font-serif-body text-lg italic text-charcoal/70">
          Your dispatch from the field has been recorded.
        </p>
        <ArtDecoSeparator variant="minimal" />
        <button
          onClick={() => router.push(`/bakeries/${bakeryId}`)}
          className="btn-primary inline-block mt-4"
        >
          View Bakery Page →
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-0">
      <div className="text-center mb-6">
        <h2 className="font-serif-display text-xl font-black uppercase tracking-[0.2em] text-charcoal">
          Rate Your Croissant
        </h2>
        <ArtDecoSeparator variant="full" className="my-3" />
        <p className="font-serif-display text-lg font-bold text-burgundy">{bakeryName}</p>
        <p className="font-serif-body text-sm italic text-charcoal/60 mt-1">
          Score each dimension honestly. The croissant depends on it.
        </p>
      </div>

      <div className="bg-cream border-2 border-gold/40 p-6 space-y-0">
        <RatingDimension
          label="Overall Score"
          value={overallScore}
          onChange={setOverallScore}
          description="Your holistic impression of this croissant"
        />
        <RatingDimension
          label="Texture"
          value={texture}
          onChange={setTexture}
          description="Shatteringly flaky exterior, airy honeycomb interior"
        />
        <RatingDimension
          label="Butteriness"
          value={butteriness}
          onChange={setButteriness}
          description="Rich, buttery flavour that lingers on the palate"
        />
        <RatingDimension
          label="Appearance"
          value={appearance}
          onChange={setAppearance}
          description="Golden colour, honeycomb cross-section, elegant shape"
        />
      </div>

      {/* Notes */}
      <div className="mt-6">
        <label className="block font-serif-display text-sm font-bold uppercase tracking-widest text-charcoal mb-2">
          Tasting Notes
        </label>
        <textarea
          value={notes}
          onChange={e => setNotes(e.target.value)}
          rows={4}
          placeholder="Describe your experience... Was the crust shatteringly crisp? Did it leave a ring of butter on the paper bag? Was the interior properly honeycomb?"
          className="w-full bg-cream border-2 border-gold/40 focus:border-gold p-4 font-serif-body text-base text-charcoal
            placeholder:italic placeholder:text-charcoal/40 focus:outline-none transition-colors resize-none"
        />
      </div>

      {/* Error */}
      {error && (
        <div className="mt-4 border-2 border-burgundy bg-burgundy/10 p-3">
          <p className="font-serif-body text-sm text-burgundy italic">{error}</p>
        </div>
      )}

      {/* Submit */}
      <div className="mt-6">
        <button
          type="submit"
          disabled={!allScored}
          className={`w-full py-4 font-serif-display font-black uppercase tracking-widest text-base transition-all border-2
            ${allScored
              ? 'bg-burgundy text-gold border-gold hover:bg-burgundy-dark hover:shadow-gold cursor-pointer'
              : 'bg-charcoal/20 text-charcoal/40 border-charcoal/20 cursor-not-allowed'
            }`}
        >
          Submit Rating ✦
        </button>
        {!allScored && (
          <p className="font-serif-body text-xs italic text-charcoal/40 text-center mt-2">
            Please rate all four dimensions to submit
          </p>
        )}
      </div>
    </form>
  )
}
