import type { Metadata, Viewport } from 'next'
import { Bebas_Neue, Inter } from 'next/font/google'
import './globals.css'
import { CONFIG } from '@/lib/config'

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: CONFIG.seo.title,
  description: CONFIG.seo.description,
  keywords: CONFIG.seo.keywords,
  authors: [{ name: CONFIG.businessName }],
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    title: CONFIG.seo.title,
    description: CONFIG.seo.description,
    siteName: CONFIG.businessName,
    images: [{ url: CONFIG.seo.ogImage, width: 1200, height: 630, alt: CONFIG.businessName }],
  },
  twitter: {
    card: 'summary_large_image',
    title: CONFIG.seo.title,
    description: CONFIG.seo.description,
    images: [CONFIG.seo.ogImage],
  },
}

const schemaOrg = {
  '@context': 'https://schema.org',
  '@type': 'HairSalon',
  name: CONFIG.businessName,
  description: CONFIG.seo.description,
  url: 'https://roledbarberia.com',
  telephone: `+${CONFIG.whatsappNumber}`,
  address: { '@type': 'PostalAddress', streetAddress: CONFIG.address },
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday'], opens: '09:00', closes: '20:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '09:00', closes: '14:00' },
  ],
  priceRange: '$$',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#080808',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={`${bebasNeue.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
        />
        {children}
      </body>
    </html>
  )
}
