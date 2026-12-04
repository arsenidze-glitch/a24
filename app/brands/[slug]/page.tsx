import { notFound } from 'next/navigation'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { CatalogView } from '@/components/catalog-view'
import { JsonLd } from '@/components/json-ld'
import { brands, getBrand, products } from '@/lib/catalog'
import { catalogQueryString, hasActiveFilters, parseCatalogState, queryCatalog } from '@/lib/catalog-query'
import { breadcrumbJsonLd, graph, itemListJsonLd, pageMetadata, webPageJsonLd, type Crumb } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }

export function generateStaticParams() {
  return brands.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params, searchParams }: Props) {
  const brand = getBrand((await params).slug)
  if (!brand) return {}
  const state = parseCatalogState(await searchParams)
  if (state.page > queryCatalog(undefined, { ...state, brands: [brand.slug] }).pages) notFound()
  return pageMetadata({
    title: `${brand.name} — купити продукцію бренду${state.page > 1 ? ` — сторінка ${state.page}` : ''}`,
    description: `${brand.description.slice(0, 140)} Доставка по Україні.`,
    path: `/brands/${brand.slug}${state.page > 1 ? `?page=${state.page}` : ''}`,
    noindex: hasActiveFilters(state) || state.sort !== 'popular',
  })
}

export default async function BrandPage({ params, searchParams }: Props) {
  const brand = getBrand((await params).slug)
  if (!brand) notFound()
  const state = { ...parseCatalogState(await searchParams), brands: [brand.slug] }
  const result = queryCatalog(undefined, state)
  if (state.page > result.pages) notFound()
  const scope = products.filter(product => product.brand === brand.slug)
  const prices = scope.map(product => product.price)
  const forms = [...new Set(scope.map(product => product.form))]
  const path = `/brands/${brand.slug}`
  const crumbs: Crumb[] = [{ name: 'Головна', path: '/' }, { name: 'Бренди', path: '/brands' }, { name: brand.name, path }]
  const viewState = { ...state, brands: [] }

  return <main id="main" className="shell route-main">
    <JsonLd data={graph(
      { ...webPageJsonLd({ name: brand.name, description: brand.description, path, type: 'CollectionPage' }), about: { '@type': 'Brand', name: brand.name }, mainEntity: itemListJsonLd(result.items, (result.page - 1) * 9) },
      breadcrumbJsonLd(crumbs),
    )} />
    <Breadcrumbs items={crumbs} />
    <header className="catalog-heading brand-heading">
      <p className="section-kicker">БРЕНД · {brand.country.toLocaleUpperCase('uk')}</p>
      <h1>{brand.name}</h1>
      <p>{brand.description}</p>
    </header>
    <CatalogView
      basePath={path}
      state={{ ...viewState, page: result.page }}
      items={result.items}
      total={result.total}
      page={result.page}
      pages={result.pages}
      facets={{ brands: [], forms: forms.map(form => ({ value: form, label: form, count: scope.filter(product => product.form === form).length })), priceMin: Math.min(...prices), priceMax: Math.max(...prices) }}
      categoryLinks={brands.map(item => ({ href: `/brands/${item.slug}${catalogQueryString({ ...viewState, forms: [], min: '', max: '', page: 1 })}`, label: item.name, current: item.slug === brand.slug }))}
      showBrandFilter={false}
    />
  </main>
}
