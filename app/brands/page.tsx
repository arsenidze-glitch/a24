import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { JsonLd } from '@/components/json-ld'
import { brands, products } from '@/lib/catalog'
import { breadcrumbJsonLd, graph, pageMetadata, webPageJsonLd, type Crumb } from '@/lib/seo'

const description = 'Бренди вітамінів, мінералів, омега-3 та спортивного харчування в каталозі A24.'
export const metadata = pageMetadata({ title: 'Бренди вітамінів і добавок', description, path: '/brands' })

export default function BrandsPage() {
  const crumbs: Crumb[] = [{ name: 'Головна', path: '/' }, { name: 'Бренди', path: '/brands' }]
  return <main id="main" className="shell route-main">
    <JsonLd data={graph(webPageJsonLd({ name: 'Бренди', description, path: '/brands', type: 'CollectionPage' }), breadcrumbJsonLd(crumbs))} />
    <Breadcrumbs items={crumbs} />
    <header className="catalog-heading"><h1>Бренди</h1><p>{description}</p></header>
    <ul className="brand-grid">
      {brands.map(brand => <li key={brand.slug}>
        <Link href={`/brands/${brand.slug}`} className="brand-card">
          <span className="brand-card-top"><strong>{brand.name}</strong><ArrowUpRight size={18} aria-hidden="true" /></span>
          <small>{brand.country} · {products.filter(product => product.brand === brand.slug).length} товарів</small>
          <p>{brand.description}</p>
        </Link>
      </li>)}
    </ul>
  </main>
}
