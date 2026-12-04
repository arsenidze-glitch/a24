import { notFound } from 'next/navigation'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { CatalogView } from '@/components/catalog-view'
import { JsonLd } from '@/components/json-ld'
import { categories, getCategory } from '@/lib/catalog'
import { catalogFacets, catalogPath, catalogQueryString, hasActiveFilters, parseCatalogState, queryCatalog } from '@/lib/catalog-query'
import { breadcrumbJsonLd, graph, itemListJsonLd, pageMetadata, webPageJsonLd, type Crumb } from '@/lib/seo'

type Props = { params: Promise<{ category?: string[] }>; searchParams: Promise<Record<string, string | string[] | undefined>> }

export function generateStaticParams() {
  return [{ category: [] }, ...categories.map(category => ({ category: [category.slug] }))]
}

async function resolve({ params, searchParams }: Props) {
  const { category } = await params
  if (category && category.length > 1) notFound()
  const slug = category?.[0]
  const entry = slug ? getCategory(slug) : undefined
  if (slug && !entry) notFound()
  const state = parseCatalogState(await searchParams)
  const result = queryCatalog(slug, state)
  if (state.page > result.pages) notFound()
  return { slug, entry, state, result }
}

export async function generateMetadata(props: Props) {
  const { slug, entry, state } = await resolve(props)
  const base = entry?.title ?? 'Каталог вітамінів і добавок'
  const pageSuffix = state.page > 1 ? ` — сторінка ${state.page}` : ''
  const title = state.q ? `Пошук «${state.q}»` : state.sale && !slug ? 'Акції на вітаміни та добавки' : `${base}${pageSuffix}`
  const description = entry?.description ?? 'Каталог вітамінів, мінералів, омега-3 і спортивних добавок A24 з доставкою Новою поштою по Україні.'
  const path = `${catalogPath(slug)}${state.page > 1 ? `?page=${state.page}` : ''}`
  return pageMetadata({ title, description, path, noindex: hasActiveFilters(state) || state.sort !== 'popular' })
}

export default async function CatalogPage(props: Props) {
  const { slug, entry, state, result } = await resolve(props)
  const basePath = catalogPath(slug)
  const heading = state.q ? `Результати пошуку «${state.q}»` : state.sale && !slug ? 'Акції' : entry?.name ?? 'Каталог'
  const crumbs: Crumb[] = [{ name: 'Головна', path: '/' }, { name: 'Каталог', path: '/catalog' }, ...(entry ? [{ name: entry.name, path: basePath }] : [])]
  const linkQuery = catalogQueryString({ ...state, brands: [], forms: [], min: '', max: '', page: 1 })
  const categoryLinks = [
    { href: `/catalog${linkQuery}`, label: 'Усі товари', current: !slug },
    ...categories.map(category => ({ href: `/catalog/${category.slug}${linkQuery}`, label: category.name, current: category.slug === slug })),
  ]

  return <main id="main" className="shell route-main">
    <JsonLd data={graph(
      { ...webPageJsonLd({ name: entry?.title ?? 'Каталог', description: entry?.description ?? 'Каталог A24', path: basePath, type: 'CollectionPage' }), mainEntity: itemListJsonLd(result.items, (result.page - 1) * 9) },
      breadcrumbJsonLd(crumbs),
    )} />
    <Breadcrumbs items={crumbs} />
    <header className="catalog-heading">
      <h1>{heading}</h1>
      {entry && !state.q && <p>{entry.description}</p>}
    </header>
    <CatalogView basePath={basePath} state={{ ...state, page: result.page }} items={result.items} total={result.total} page={result.page} pages={result.pages} facets={catalogFacets(slug)} categoryLinks={categoryLinks} />
  </main>
}
