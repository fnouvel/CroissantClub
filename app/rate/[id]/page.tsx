'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { useCroissantStore } from '@/lib/hooks/useCroissantStore'
import { RatingForm } from '@/components/rating/RatingForm'
import { ArtDecoBorder } from '@/components/ui/ArtDecoBorder'

interface PageProps {
  params: { id: string }
}

export default function RatePage({ params }: PageProps) {
  const { getBakery } = useCroissantStore()
  const bakery = getBakery(params.id)

  if (!bakery) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h1 className="font-serif-display text-2xl font-bold text-charcoal">Bakery Not Found</h1>
        <Link href="/bakeries" className="btn-primary inline-block mt-6">
          ← Return to Directory
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-10">
      <Link
        href={`/bakeries/${params.id}`}
        className="inline-flex items-center gap-2 font-serif-display text-xs uppercase tracking-widest text-gold hover:text-gold-light transition-colors mb-8"
      >
        <ArrowLeft size={14} />
        Back to {bakery.name}
      </Link>

      <ArtDecoBorder cornerAccents className="bg-ivory p-6 md:p-8">
        <RatingForm bakeryId={params.id} bakeryName={bakery.name} />
      </ArtDecoBorder>
    </div>
  )
}
