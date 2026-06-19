import type { Metadata, Viewport } from 'next'
import { Inter, Bebas_Neue } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Sambal Bakar On Fire 🔥 | Kota Warisan, Sepang',
  description:
    'Authentic grilled flavors with bold sambal taste. Premium Malaysian grilled dishes with 5 signature sambals. Rated 4.8★ by 450+ customers in Kota Warisan, Sepang, Selangor.',
  keywords:
    'sambal bakar, on fire, kota warisan, sepang, selangor, ayam bakar, iga bakar, sambal merah, makanan sedap, restaurant malaysia',
  openGraph: {
    title: 'Sambal Bakar On Fire 🔥 | Kota Warisan, Sepang',
    description: 'Authentic grilled flavors with bold sambal taste. Rated 4.8★ (450+ reviews)',
    type: 'website',
    locale: 'en_MY',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0a0a0a',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${bebasNeue.variable}`}>
      <body>{children}</body>
    </html>
  )
}
