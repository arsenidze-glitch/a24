'use client'

import { useRef, type FormEvent, type ReactNode } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { ArrowUp, Grid2X2, Percent, Phone, Plus, Search, ShoppingBag, Truck, UserRound } from 'lucide-react'
import { categories } from '@/lib/catalog'
import { siteConfig } from '@/lib/site'
import { footerMenu, utilityLinks } from '@/lib/storefront-content'
import { useCart } from './cart-context'
import { CartFeedback } from './cart-feedback'

function Wordmark() {
  return <Link className="a24-logo" href="/" aria-label="A24 — на головну">A24<Plus aria-hidden="true" strokeWidth={4.5} /></Link>
}

export function ShopShell({ children }: { children: ReactNode }) {
  const { count } = useCart()
  const router = useRouter()
  const pathname = usePathname()
  const input = useRef<HTMLInputElement>(null)

  function submit(event: FormEvent) {
    event.preventDefault()
    const term = input.current?.value.trim() ?? ''
    router.push(term ? `/catalog?q=${encodeURIComponent(term)}` : '/catalog')
  }

  const isCurrent = (href: string) => (pathname === href || pathname.startsWith(`${href}/`) ? 'page' : undefined)

  return <div id="top" className="shop shop-frame font-sans">
    <a className="skip-link" href="#main">До основного вмісту</a>
    <div className="utility">
      <div className="shell">
        <span><Truck size={15} aria-hidden="true" /> Доставка Новою поштою по всій Україні</span>
        <nav aria-label="Інформація">
          {utilityLinks.map(link => <Link key={link.href} href={link.href} aria-current={isCurrent(link.href)}>{link.label}</Link>)}
          <a href={siteConfig.phoneHref}><Phone size={14} aria-hidden="true" /> {siteConfig.phone}</a>
        </nav>
      </div>
    </div>
    <header className="site-header">
      <div className="shell headrow">
        <Wordmark />
        <Link href="/catalog" className="catalog-action"><Grid2X2 size={18} aria-hidden="true" /> Каталог</Link>
        <form className="search" role="search" onSubmit={submit}>
          <button type="submit" aria-label="Знайти товари"><Search size={20} /></button>
          <input type="search" ref={input} name="q" aria-label="Пошук товарів" placeholder="Знайти вітаміни, мінерали, добавки…" maxLength={100} />
        </form>
        <div className="head-tools">
          <Link href="/login" aria-current={isCurrent('/login')}><UserRound size={21} aria-hidden="true" /><span>Кабінет</span></Link>
          <Link href="/checkout" data-cart-target aria-label={`Кошик, товарів: ${count}`}><ShoppingBag size={21} aria-hidden="true" /><span>Кошик</span><b aria-hidden="true">{count}</b></Link>
        </div>
      </div>
      <nav className="category-nav" aria-label="Категорії">
        <div className="shell">
          <Link className="sale-link" href="/catalog?sale=1"><Percent size={15} aria-hidden="true" /> Акції</Link>
          {categories.map(category => <Link key={category.slug} href={`/catalog/${category.slug}`} aria-current={isCurrent(`/catalog/${category.slug}`)}>{category.name}</Link>)}
          <Link href="/brands" aria-current={isCurrent('/brands')}>Бренди</Link>
        </div>
      </nav>
    </header>
    {children}
    <CartFeedback />
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-brand">
          <Wordmark />
          <p>Вітаміни, мінерали та добавки з доставкою Новою поштою по всій Україні.</p>
          <a className="footer-phone" href={siteConfig.phoneHref}>{siteConfig.phone}</a>
          <p className="footer-muted">{siteConfig.workingHours}</p>
          <div className="footer-social">
            <a href={siteConfig.telegram} target="_blank" rel="noopener noreferrer" aria-label="Telegram"><span className="messenger-icon" style={{ '--icon': 'url(/icons/telegram.svg)' } as React.CSSProperties} aria-hidden="true" /></a>
            <a href={siteConfig.viber} aria-label="Viber"><span className="messenger-icon" style={{ '--icon': 'url(/icons/viber.svg)' } as React.CSSProperties} aria-hidden="true" /></a>
          </div>
        </div>
        {footerMenu.map(column => <nav key={column.title} className="footer-column" aria-label={column.title}>
          <h2>{column.title}</h2>
          <ul>{column.links.map(link => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}</ul>
        </nav>)}
      </div>
      <div className="shell footer-bottom">
        <p>© {new Date().getFullYear()} A24. Усі права захищені.</p>
        <a href="#top">На початок <ArrowUp size={15} aria-hidden="true" /></a>
      </div>
    </footer>
  </div>
}
