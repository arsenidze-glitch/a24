import type { Metadata, Viewport } from 'next'
import { Manrope } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { CartProvider } from '@/components/cart-context'
import { ShopShell } from '@/components/shop-shell'
import './globals.css'

const manrope = Manrope({ subsets: ['latin', 'cyrillic'], variable: '--font-manrope' })

export const metadata: Metadata = {
  title: 'A24 — вітаміни та добавки на щодень',
  description: 'Знайдіть вітаміни, мінерали та харчові добавки для вашого ритму життя на A24.',
  icons: { icon: '/vitaflux-icon.svg' },
}

export const viewport: Viewport = { colorScheme: 'light', themeColor: '#193c49' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="uk" className={`${manrope.variable} bg-background`}>
      <body className="antialiased">
        <CartProvider><ShopShell>{children}</ShopShell></CartProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
