import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ProductCard } from '@/components/product-card'
import { products } from '@/lib/catalog'
import { popularBrands } from '@/lib/storefront-content'

type Props = { params: Promise<{ slug: string }> }

async function getBrand(params: Props['params']) {
  const { slug } = await params
  return popularBrands.find(brand => brand.slug === slug) ?? notFound()
}

export async function generateMetadata({ params }: Props) {
  const brand = await getBrand(params)
  return { title: `${brand.name} — A24`, robots: { index: false, follow: true } }
}

export default async function BrandPage({ params }: Props) {
  const brand = await getBrand(params)
  const items = products.filter(product => brand.productIds.includes(product.id))

  return (
    <main id="main" className="shell route-main">
      <div className="route-hero">
        <div>
          <Link className="text-link" href="/#brands">Усі популярні бренди</Link>
          <h1>{brand.name}</h1>
          <p>Товари цього бренду в демонстраційному каталозі.</p>
        </div>
      </div>
      <section aria-labelledby="brand-products-title">
        <div className="section-header"><h2 id="brand-products-title">Товари бренду</h2></div>
        {items.length > 0 ? <div className="product-grid">{items.map(product => <ProductCard key={product.id} product={product} />)}</div> : <p>Товарів цього бренду поки немає.</p>}
      </section>
    </main>
  )
}
