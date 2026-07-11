import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Manrope } from 'next/font/google'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { siteImages } from '@/lib/images'
import './globals.css'

const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-manrope',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600'],
  variable: '--font-cormorant',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://nordhall.estate'),
  title: {
    default: 'NORDHALL Estate — строительство премиальных домов и резиденций в Москве и Подмосковье',
    template: '%s — NORDHALL Estate',
  },
  description:
    'Проектирование и строительство премиальных частных домов, вилл и загородных резиденций под ключ. Москва, Рублёвка, Новая Рига, Барвиха, Жуковка, Истра. Архитектура, инженерия, интерьер, ландшафт.',
  keywords: [
    'премиальные дома Москва',
    'строительство домов Подмосковье',
    'строительство резиденций под ключ',
    'архитектурное проектирование частных домов',
    'элитные дома Подмосковье',
    'строительство вилл Москва',
    'строительство домов на Новой Риге',
    'строительство домов на Рублевке',
  ],
  openGraph: {
    title: 'NORDHALL Estate — частные резиденции с архитектурой и характером',
    description:
      'Проектируем и строим премиальные дома под ключ в Москве и Подмосковье — от первой идеи до готового дома.',
    type: 'website',
    locale: 'ru_RU',
    images: [{ url: siteImages.og, width: 2048, height: 1152, alt: 'Резиденция NORDHALL Estate в сумерках' }],
  },
}

export const viewport: Viewport = {
  themeColor: '#1a1815',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru" className={`bg-background ${manrope.variable} ${cormorant.variable}`}>
      <body className="antialiased">
        <SiteHeader />
        {children}
        <SiteFooter />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
