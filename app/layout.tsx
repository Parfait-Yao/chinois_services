import type { Metadata } from 'next'
import { Syne, DM_Sans } from 'next/font/google'
import './globals.css'
import { SHOP_NAME, SHOP_TAGLINE } from '@/config/constants'

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: `${SHOP_NAME} — ${SHOP_TAGLINE}`,
  description: 'Achetez les meilleurs smartphones, casques et accessoires électroniques à Abidjan. Livraison rapide en Côte d\'Ivoire.',
  keywords: 'iPhone, Samsung, AirPods, Abidjan, Côte d\'Ivoire, électronique, smartphone',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={`${syne.variable} ${dmSans.variable}`}>
      <body style={{ fontFamily: 'var(--font-dm-sans), sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
