import { belongsToCategory, brands, categories, isAvailable, isOnSale, priceRange, products, type Product } from './catalog'
import { productRating } from './reviews'

export const PAGE_SIZE = 9

export const sortOptions = [
  { value: 'popular', label: 'За популярністю' },
  { value: 'price-asc', label: 'Від дешевих' },
  { value: 'price-desc', label: 'Від дорогих' },
  { value: 'new', label: 'Спочатку новинки' },
  { value: 'rating', label: 'За рейтингом' },
] as const

export type CatalogState = {
  q: string
  brands: string[]
  forms: string[]
  min: string
  max: string
  stock: boolean
  sale: boolean
  sort: string
  page: number
}

type Raw = Record<string, string | string[] | undefined>
const one = (value: string | string[] | undefined) => (typeof value === 'string' ? value : Array.isArray(value) ? value[0] ?? '' : '')
const list = (value: string | string[] | undefined) => one(value).split(',').map(item => item.trim()).filter(Boolean)
const numeric = (value: string) => (/^\d{1,6}$/.test(value) ? value : '')

export function parseCatalogState(raw: Raw): CatalogState {
  const sort = one(raw.sort)
  const page = Number(one(raw.page))
  return {
    q: one(raw.q).slice(0, 100),
    brands: list(raw.brand).filter(slug => brands.some(brand => brand.slug === slug)),
    forms: list(raw.form).slice(0, 5),
    min: numeric(one(raw.min)),
    max: numeric(one(raw.max)),
    stock: one(raw.stock) === '1',
    sale: one(raw.sale) === '1' || one(raw.offer) === '1',
    sort: sortOptions.some(option => option.value === sort) ? sort : 'popular',
    page: Number.isInteger(page) && page > 1 ? page : 1,
  }
}

export function hasActiveFilters(state: CatalogState) {
  return Boolean(state.q || state.brands.length || state.forms.length || state.min || state.max || state.stock || state.sale)
}

export function catalogQueryString(state: CatalogState) {
  const params = new URLSearchParams()
  if (state.q) params.set('q', state.q)
  if (state.brands.length) params.set('brand', state.brands.join(','))
  if (state.forms.length) params.set('form', state.forms.join(','))
  if (state.min) params.set('min', state.min)
  if (state.max) params.set('max', state.max)
  if (state.stock) params.set('stock', '1')
  if (state.sale) params.set('sale', '1')
  if (state.sort !== 'popular') params.set('sort', state.sort)
  if (state.page > 1) params.set('page', String(state.page))
  const query = params.toString()
  return query ? `?${query}` : ''
}

export function catalogPath(slug?: string) {
  return slug ? `/catalog/${slug}` : '/catalog'
}

export function scopeProducts(slug?: string, sale = false) {
  return products.filter(product => (!slug || belongsToCategory(product, slug)) && (!sale || isOnSale(product)))
}

function searchable(product: Product) {
  const category = categories.find(item => item.slug === product.category)?.name ?? ''
  const brand = brands.find(item => item.slug === product.brand)?.name ?? ''
  return `${product.name} ${product.ingredient} ${product.strength} ${category} ${brand}`.toLocaleLowerCase('uk')
}

export function queryCatalog(slug: string | undefined, state: CatalogState) {
  const term = state.q.trim().toLocaleLowerCase('uk')
  const min = state.min ? Number(state.min) : 0
  const max = state.max ? Number(state.max) : Infinity
  const matches = scopeProducts(slug).filter(product => {
    const { min: low } = priceRange(product)
    return (!term || searchable(product).includes(term))
      && (!state.brands.length || state.brands.includes(product.brand))
      && (!state.forms.length || state.forms.includes(product.form))
      && low >= min && low <= max
      && (!state.stock || isAvailable(product))
      && (!state.sale || isOnSale(product))
  })
  const popularity = (product: Product) => (product.groups.includes('Хіти') ? 2 : 0) + (isAvailable(product) ? 1 : 0)
  const sorters: Record<string, (a: Product, b: Product) => number> = {
    popular: (a, b) => popularity(b) - popularity(a),
    'price-asc': (a, b) => priceRange(a).min - priceRange(b).min,
    'price-desc': (a, b) => priceRange(b).min - priceRange(a).min,
    new: (a, b) => b.addedAt.localeCompare(a.addedAt),
    rating: (a, b) => productRating(b.id).average - productRating(a.id).average || productRating(b.id).count - productRating(a.id).count,
  }
  matches.sort(sorters[state.sort] ?? sorters.popular)
  const pages = Math.max(1, Math.ceil(matches.length / PAGE_SIZE))
  const page = Math.min(state.page, pages)
  return { total: matches.length, pages, page, items: matches.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE) }
}

export function catalogFacets(slug?: string) {
  const scope = scopeProducts(slug)
  const count = <T,>(values: T[]) => values.reduce((map, value) => map.set(value, (map.get(value) ?? 0) + 1), new Map<T, number>())
  const brandCounts = count(scope.map(product => product.brand))
  const formCounts = count(scope.map(product => product.form))
  const prices = scope.map(product => priceRange(product).min)
  return {
    brands: brands.filter(brand => brandCounts.has(brand.slug)).map(brand => ({ value: brand.slug, label: brand.name, count: brandCounts.get(brand.slug) ?? 0 })),
    forms: [...formCounts].map(([value, total]) => ({ value, label: value, count: total })),
    priceMin: Math.min(...prices),
    priceMax: Math.max(...prices),
  }
}
