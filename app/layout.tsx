import type { Metadata, Viewport } from 'next'
import { Manrope } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { CartProvider } from '@/components/cart-context'
import { ShopShell } from '@/components/shop-shell'
import { JsonLd } from '@/components/json-ld'
import { graph, organizationJsonLd, websiteJsonLd } from '@/lib/seo'
import { siteConfig } from '@/lib/site'
import './globals.css'

const manrope = Manrope({ subsets: ['latin', 'cyrillic'], variable: '--font-manrope' })

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: 'A24 — вітаміни та добавки з доставкою по Україні', template: '%s | A24' },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  icons: { icon: '/vitaflux-icon.svg' },
  formatDetection: { telephone: false },
  openGraph: { type: 'website', siteName: siteConfig.name, locale: 'uk_UA', images: [{ url: siteConfig.ogImage }] },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = { colorScheme: 'light', themeColor: '#193c49' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="uk" className={`${manrope.variable} bg-background`}>
      <body className="antialiased">
        <JsonLd data={graph(organizationJsonLd(), websiteJsonLd())} />
        <CartProvider><ShopShell>{children}</ShopShell></CartProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
