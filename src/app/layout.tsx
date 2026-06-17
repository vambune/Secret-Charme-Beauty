import type { Metadata } from 'next'
import { Cormorant_Garamond, Jost } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
})

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-jost',
})

export const metadata: Metadata = {
  title: 'Institut Charme Secret Beauty – Bruxelles',
  description: 'Institut de beauté à Bruxelles. Soins visage, nail salon, pédicure, coiffure, épilation et massage. Boulevard Jamar 35, 1060 Brussels.',
  keywords: 'institut beauté bruxelles, nail salon, massage, pédicure, soin visage, épilation',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={`${cormorant.variable} ${jost.variable}`}>
      <body>{children}</body>
    </html>
  )
}
