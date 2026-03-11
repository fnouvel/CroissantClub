import type { Metadata } from 'next'
import './globals.css'
import { ArtDecoHeader } from '@/components/layout/ArtDecoHeader'
import { ArtDecoFooter } from '@/components/layout/ArtDecoFooter'

export const metadata: Metadata = {
  title: "CroissantClub — Boston's Finest Croissants",
  description: 'Documenting and rating the finest croissants from bakeries across Boston, Massachusetts.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400;1,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col font-serif-body">
        <ArtDecoHeader />
        <main className="flex-1">
          {children}
        </main>
        <ArtDecoFooter />
      </body>
    </html>
  )
}
