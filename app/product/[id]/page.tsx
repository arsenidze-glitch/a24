import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight, ChevronDown, ShieldCheck, Truck } from 'lucide-react'
import { categories, details, products } from '@/lib/catalog'
import { ProductCard } from '@/components/product-card'
import { ProductGallery } from '@/components/product-gallery'
import { ProductPurchase } from '@/components/product-purchase'
import { ProductInformation } from '@/components/product-information'
import { ProductReviews } from '@/components/product-reviews'

type Props = {
  params: Promise<{ id: string }>
  searchParams: Promise<{ reviews?: string | string[]; demoReviews?: string | string[] }>
}
export function generateStaticParams() { return products.map(({ id }) => ({ id })) }
export async function generateMetadata({ params }: Props) {
  const { id } = await params
  const product = products.find(item => item.id === id)
  return product ? { title: `${product.name} — A24`, description: product.description } : {}
}

export default async function ProductPage({ params, searchParams }: Props) {
  const { id } = await params
  const product = products.find(item => item.id === id)
  if (!product) notFound()
  const category = categories.find(item => item.slug === product.category)
  const related = products.filter(item => item.id !== id && item.category === product.category)
  return <main id="main" className="shell route-main">
    <nav className="breadcrumbs" aria-label="Хлібні крихти"><Link href="/">Головна</Link><span aria-hidden="true">/</span><Link href="/catalog">Каталог</Link><span aria-hidden="true">/</span><Link href={`/catalog/${product.category}`}>{category?.name}</Link><span aria-hidden="true">/</span><span aria-current="page">{product.name}</span></nav>
    <div className="product-detail-grid">
      <header className="product-detail-heading">
        <p className="section-kicker">{category?.name}</p>
        <h1>{product.name}</h1>
        <p className="product-spec-line">{details(product)}</p>
      </header>
      <figure className="product-detail-media"><ProductGallery key={product.id} product={product} /></figure>
      <div className="product-detail-copy">
        <nav className="product-jump-links" aria-label="Інформація про товар">
          <a href="#description">Опис і характеристики</a>
          <a href="#reviews">Відгуки</a>
        </nav>
        <ProductPurchase product={product} />
        <div className="product-perks"><div><Truck size={20} aria-hidden="true" /> Варіанти доставки по Україні</div><div><ShieldCheck size={20} aria-hidden="true" /> Без оплати в демоверсії</div></div>
        <div className="product-disclosures">
          <details><summary>Доставка й оплата <ChevronDown size={18} aria-hidden="true" /></summary><p>Ви можете переглянути способи доставки під час демооформлення. Оплата та реальні відправлення не підключені.</p></details>
        </div>
      </div>
    </div>
    <ProductInformation product={product} />
    <ProductReviews productId={product.id} query={await searchParams} />
    <section className="section related-section"><div className="section-header"><h2>Також у каталозі</h2><Link className="text-link" href="/catalog">Усі товари <ArrowUpRight size={17} /></Link></div><div className="product-grid related-products">{related.map(item => <ProductCard key={item.id} product={item} />)}</div></section>
  </main>
}
