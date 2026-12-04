import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Mountain, PackageCheck, ShieldCheck, Truck, WalletCards } from 'lucide-react'
import { belongsToCategory, categories, isOnSale, products, type Product } from '@/lib/catalog'
import { popularBrands } from '@/lib/storefront-content'
import { siteConfig } from '@/lib/site'
import { ProductCard } from './product-card'

const perks = [
  { icon: ShieldCheck, title: 'Оригінальна продукція', text: 'Від офіційних дистриб’юторів' },
  { icon: Truck, title: 'Нова пошта по Україні', text: 'Відділення, поштомат, кур’єр' },
  { icon: WalletCards, title: 'Зручна оплата', text: 'Картою онлайн або при отриманні' },
  { icon: PackageCheck, title: 'Відправка в день замовлення', text: 'Для замовлень до 16:00' },
]

function ProductShelf({ id, kicker, title, items, href }: { id: string; kicker: string; title: string; items: Product[]; href: string }) {
  return <section id={id} className="section" aria-labelledby={`${id}-title`}>
    <div className="section-header">
      <div><p className="section-kicker">{kicker}</p><h2 id={`${id}-title`}>{title}</h2></div>
      <Link className="text-link" href={href}>Дивитися всі <ArrowRight size={17} aria-hidden="true" /></Link>
    </div>
    <div className="product-grid product-shelf">{items.slice(0, 8).map(product => <ProductCard key={product.id} product={product} />)}</div>
  </section>
}

export function Storefront() {
  const hits = products.filter(product => product.groups.includes('Хіти'))
  const news = [...products].filter(product => product.groups.includes('Новинки')).sort((a, b) => b.addedAt.localeCompare(a.addedAt))
  const sale = products.filter(isOnSale)

  return <main id="main" className="shell home">
    <section className="summit" aria-labelledby="summit-title">
      <Image src="/a24-mountains.webp" fill preload sizes="100vw" alt="Мандрівниця на тлі гірських хребтів Карпат" />
      <div className="summit-copy">
        <span className="collection-label"><span /> ІНТЕРНЕТ-МАГАЗИН A24</span>
        <h1 id="summit-title">Енергія для<br />нових вершин.</h1>
        <p>Вітаміни та добавки для вашого ритму життя.</p>
        <p className="summit-delivery"><Truck size={18} aria-hidden="true" /> Приймаємо замовлення онлайн та відправляємо Новою поштою по всій Україні.</p>
        <Link href="/catalog" className="summit-cta">До каталогу <ArrowRight size={19} aria-hidden="true" /></Link>
      </div>
      <span className="place"><Mountain size={18} aria-hidden="true" /> Українські Карпати</span>
    </section>
    <ul className="benefits">{perks.map(({ icon: Icon, title, text }) => <li key={title}><Icon size={27} strokeWidth={1.5} aria-hidden="true" /><div><strong>{title}</strong><small>{text}</small></div></li>)}</ul>

    <section id="categories" className="section" aria-labelledby="categories-title">
      <div className="section-header">
        <div><p className="section-kicker">КАТАЛОГ A24</p><h2 id="categories-title">Популярні категорії</h2></div>
        <Link className="text-link" href="/catalog">Весь каталог <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
      <div className="feature-grid">
        {categories.map(category => <Link className="feature-card" href={`/catalog/${category.slug}`} key={category.slug}>
          <Image src={`/a24-${category.slug}.webp`} alt="" fill sizes="(max-width: 740px) 50vw, 33vw" />
          <div><small>{products.filter(product => belongsToCategory(product, category.slug)).length} товарів</small><h3>{category.name}</h3></div>
          <span aria-hidden="true"><ArrowUpRight size={19} /></span>
        </Link>)}
      </div>
    </section>

    <ProductShelf id="hits" kicker="ВИБІР ПОКУПЦІВ" title="Хіти продажів" items={hits} href="/catalog?sort=popular" />
    <ProductShelf id="new" kicker="ЩОЙНО НАДІЙШЛИ" title="Новинки" items={news} href="/catalog?sort=new" />
    <ProductShelf id="sale" kicker="ВИГІДНІ ПРОПОЗИЦІЇ" title="Акції" items={sale} href="/catalog?sale=1" />

    <section className="section" id="brands" aria-labelledby="brands-title">
      <div className="section-header">
        <h2 id="brands-title">Популярні бренди</h2>
        <Link className="text-link" href="/brands">Усі бренди <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
      <ul className="brand-links">{popularBrands.map(brand => <li key={brand.slug}><Link href={`/brands/${brand.slug}`}>{brand.name}</Link></li>)}</ul>
    </section>

    <section id="about" className="section about-shop" aria-labelledby="about-title">
      <div className="section-header"><h2 id="about-title">Про магазин A24</h2></div>
      <div className="about-text">
        <p>A24 — український інтернет-магазин вітамінів, мінералів, омега-3 та спортивних добавок. Ми зібрали в одному каталозі продукцію перевірених брендів і для кожного товару публікуємо склад, форму випуску, дозування та відгуки покупців.</p>
        <p>Замовлення приймаємо онлайн цілодобово, а відправляємо Новою поштою у відділення, поштомат або кур’єром. Оплатити можна карткою на сайті чи при отриманні. Від {siteConfig.freeShippingFrom.toLocaleString('uk-UA')} ₴ доставка безкоштовна.</p>
        <p>Маєте запитання щодо товару? Напишіть нам у <a href={siteConfig.telegram} target="_blank" rel="noopener noreferrer">Telegram</a> чи Viber або зателефонуйте: <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>. <Link href="/about">Детальніше про нас</Link>.</p>
      </div>
    </section>
  </main>
}
