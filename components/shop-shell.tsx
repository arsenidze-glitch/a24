'use client'
import { useRef, type FormEvent, type ReactNode } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowUpRight, Grid2X2, Search, ShoppingBag, Truck, UserRound, Percent, Plus } from 'lucide-react'
import { categories } from '@/lib/catalog'
import { footerLinks } from '@/lib/storefront-content'
import { useCart } from './cart-context'
import { CartFeedback } from './cart-feedback'
function Wordmark() {return <Link className="a24-logo" href="/" aria-label="A24 — на головну">A24<Plus aria-hidden="true" strokeWidth={4.5}/></Link>}
export function ShopShell({children}:{children:ReactNode}) {
 const {count}=useCart(); const router=useRouter(); const input=useRef<HTMLInputElement>(null)
 function submit(e:FormEvent){e.preventDefault(); router.push('/catalog?q='+encodeURIComponent(input.current?.value.trim()||''))}
 return <div id="top" className="shop shop-frame font-sans"><a className="skip-link" href="#main">До основного вмісту</a><div className="utility"><div className="shell"><span><Truck size={15}/> Доставка по всій Україні</span><nav><Link href="/#about">Про нас</Link><Link href="/#delivery">Доставка й оплата</Link><Link href="/contacts">Контакти</Link></nav></div></div><header className="site-header"><div className="shell headrow"><Wordmark/><Link href="/catalog" className="catalog-action"><Grid2X2 size={18}/> Каталог</Link><form className="search" role="search" onSubmit={submit}><button aria-label="Знайти товари"><Search size={20}/></button><input type="search" ref={input} aria-label="Пошук товарів" placeholder="Знайти вітаміни, мінерали, добавки…" maxLength={100}/></form><div className="head-tools"><Link href="/login" aria-label="Кабінет"><UserRound size={21}/><span>Кабінет</span></Link><Link href="/cart" data-cart-target aria-label={`Кошик, товарів: ${count}`}><ShoppingBag size={21}/><span>Кошик</span><b>{count}</b></Link></div></div><nav className="category-nav" aria-label="Категорії"><div className="shell"><Link className="sale-link" href="/catalog?offer=1"><Percent size={15}/> Акції</Link>{categories.map(c=><Link key={c.slug} href={'/catalog/'+c.slug}>{c.name}</Link>)}<Link href="/#brands">Бренди</Link></div></nav></header>{children}<CartFeedback/><footer><div className="shell footer-inner"><div className="footer-brand"><Wordmark/><p>Вітаміни та добавки для щоденної турботи.</p></div><nav><ul className="footer-links">{footerLinks.map(l=><li key={l.href}><Link href={l.href} className="text-link">{l.label}</Link></li>)}</ul></nav><a className="text-link" href="#top">На початок <ArrowUpRight size={16}/></a></div></footer></div>
}
