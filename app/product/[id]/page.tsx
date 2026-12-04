import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight, RotateCcw, ShieldCheck, Truck } from 'lucide-react'
import { details, getBrand, getCategory, getProduct, productImage, products } from '@/lib/catalog'
import { getProductReviews, ratingSummary, reviewWord } from '@/lib/reviews'
import { breadcrumbJsonLd, graph, pageMetadata, productJsonLd, type Crumb } from '@/lib/seo'
import { siteConfig } from '@/lib/site'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { ContactButtons } from '@/components/contact-buttons'
import { JsonLd } from '@/components/json-ld'
import { ProductCard } from '@/components/product-card'
import { ProductGallery } from '@/components/product-gallery'
import { ProductInformation } from '@/components/product-information'
import { ProductPurchase } from '@/components/product-purchase'
import { ProductReviews } from '@/components/product-reviews'
import { Stars } from '@/components/stars'

type Props = { params: Promise<{ id: string }> }

export function generateStaticParams() {
  return products.map(({ id }) => ({ id }))
}

export async function generateMetadata({ params }: Props) {
  const product = getProduct((await params).id)
  if (!product) return {}
  const brand = getBrand(product.brand)
  return pageMetadata({
    title: `${product.name}${brand ? ` ${brand.name}` : ''}, ${product.unit} — купити`,
    description: `${product.name} від ${brand?.name ?? 'A24'}: ${product.description.slice(0, 120)}… Доставка Новою поштою по Україні.`,
    path: `/product/${product.id}`,
    image: productImage(product),
  })
}

export default async function ProductPage({ params }: Props) {
  const product = getProduct((await params).id)
  if (!product) notFound()
  const category = getCategory(product.category)
  const brand = getBrand(product.brand)
  const reviews = getProductReviews(product.id)
  const summary = ratingSummary(reviews)
  const related = products.filter(item => item.id !== product.id && item.category === product.category).slice(0, 4)
  const crumbs: Crumb[] = [
    { name: 'Головна', path: '/' },
    { name: 'Каталог', path: '/catalog' },
    ...(category ? [{ name: category.name, path: `/catalog/${category.slug}` }] : []),
    { name: product.name, path: `/product/${product.id}` },
  ]

  return <main id="main" className="shell route-main">
    <JsonLd data={graph(productJsonLd(product, reviews), breadcrumbJsonLd(crumbs))} />
    <Breadcrumbs items={crumbs} />
    <div className="product-detail-grid">
      <header className="product-detail-heading">
        {brand && <Link className="section-kicker product-brand-link" href={`/brands/${brand.slug}`}>{brand.name}</Link>}
        <h1>{product.name}</h1>
        <div className="product-meta-line">
          <a className="product-rating-link" href="#reviews">
            <Stars value={summary.average} size={16} />
            <span>{summary.count ? `${summary.average.toLocaleString('uk-UA')} · ${summary.count} ${reviewWord(summary.count)}` : 'Ще немає відгуків'}</span>
          </a>
          <span className="product-spec-line">{details(product)}</span>
        </div>
      </header>
      <figure className="product-detail-media"><ProductGallery key={product.id} product={product} /></figure>
      <div className="product-detail-copy">
        <ProductPurchase key={product.id} product={product} />
        <ContactButtons />
        <ul className="product-perks">
          <li><Truck size={20} aria-hidden="true" /> <span>Нова пошта по Україні, безкоштовно від {siteConfig.freeShippingFrom.toLocaleString('uk-UA')} ₴</span></li>
          <li><ShieldCheck size={20} aria-hidden="true" /> <span>Оригінальна продукція з сертифікатами</span></li>
          <li><RotateCcw size={20} aria-hidden="true" /> <span><Link href="/returns">Обмін і повернення</Link> протягом 14 днів</span></li>
        </ul>
        <nav className="product-jump-links" aria-label="Розділи сторінки товару">
          <a href="#description">Опис і характеристики</a>
          <a href="#reviews">Відгуки ({summary.count})</a>
        </nav>
      </div>
    </div>
    <ProductInformation product={product} />
    <ProductReviews key={product.id} initialReviews={reviews} />
    {related.length > 0 && <section className="section related-section" aria-labelledby="related-title">
      <div className="section-header"><h2 id="related-title">Схожі товари</h2><Link className="text-link" href={`/catalog/${product.category}`}>Уся категорія <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
      <div className="product-grid related-products">{related.map(item => <ProductCard key={item.id} product={item} />)}</div>
    </section>}
  </main>
}
