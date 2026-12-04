'use client'

import Link from 'next/link'
import { useRef, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { ChevronLeft, ChevronRight, SearchX, SlidersHorizontal, X } from 'lucide-react'
import { catalogQueryString, sortOptions, type CatalogState } from '@/lib/catalog-query'
import type { Product } from '@/lib/catalog'
import { ProductCard } from './product-card'

type Facet = { value: string; label: string; count: number }
type Props = {
  basePath: string
  state: CatalogState
  items: Product[]
  total: number
  page: number
  pages: number
  facets: { brands: Facet[]; forms: Facet[]; priceMin: number; priceMax: number }
  categoryLinks: { href: string; label: string; current: boolean }[]
  showBrandFilter?: boolean
}

function productsWord(count: number) {
  const mod10 = count % 10
  const mod100 = count % 100
  if (mod10 === 1 && mod100 !== 11) return 'товар'
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'товари'
  return 'товарів'
}

function Filters({ state, facets, apply, showBrandFilter }: { state: CatalogState; facets: Props['facets']; apply: (next: Partial<CatalogState>) => void; showBrandFilter: boolean }) {
  const toggle = (key: 'brands' | 'forms', value: string) => apply({ [key]: state[key].includes(value) ? state[key].filter(item => item !== value) : [...state[key], value] })
  return <div className="filter-groups">
    {showBrandFilter && facets.brands.length > 1 && <fieldset className="filter-group">
      <legend>Бренд</legend>
      {facets.brands.map(brand => <label key={brand.value} className="check-row"><input type="checkbox" checked={state.brands.includes(brand.value)} onChange={() => toggle('brands', brand.value)} /> <span>{brand.label}</span> <small>{brand.count}</small></label>)}
    </fieldset>}
    <fieldset className="filter-group">
      <legend>Ціна, ₴</legend>
      <form key={`${state.min}-${state.max}`} className="price-range" onSubmit={event => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        apply({ min: String(data.get('min') ?? '').replace(/\D/g, ''), max: String(data.get('max') ?? '').replace(/\D/g, '') })
      }}>
        <label><span className="sr-only">Ціна від</span><input name="min" inputMode="numeric" pattern="\d*" defaultValue={state.min} placeholder={`від ${facets.priceMin}`} /></label>
        <span aria-hidden="true">—</span>
        <label><span className="sr-only">Ціна до</span><input name="max" inputMode="numeric" pattern="\d*" defaultValue={state.max} placeholder={`до ${facets.priceMax}`} /></label>
        <button type="submit" className="icon-button">OK</button>
      </form>
    </fieldset>
    {facets.forms.length > 1 && <fieldset className="filter-group">
      <legend>Форма випуску</legend>
      {facets.forms.map(form => <label key={form.value} className="check-row"><input type="checkbox" checked={state.forms.includes(form.value)} onChange={() => toggle('forms', form.value)} /> <span>{form.label}</span> <small>{form.count}</small></label>)}
    </fieldset>}
    <fieldset className="filter-group">
      <legend>Додатково</legend>
      <label className="check-row"><input type="checkbox" checked={state.stock} onChange={() => apply({ stock: !state.stock })} /> <span>Тільки в наявності</span></label>
      <label className="check-row"><input type="checkbox" checked={state.sale} onChange={() => apply({ sale: !state.sale })} /> <span>Акційні товари</span></label>
    </fieldset>
  </div>
}

export function CatalogView({ basePath, state, items, total, page, pages, facets, categoryLinks, showBrandFilter = true }: Props) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()
  const drawer = useRef<HTMLDialogElement>(null)
  const results = useRef<HTMLDivElement>(null)
  const hrefFor = (next: Partial<CatalogState>) => `${basePath}${catalogQueryString({ ...state, page: 1, ...next })}`
  const apply = (next: Partial<CatalogState>) => startTransition(() => router.push(hrefFor(next), { scroll: false }))
  const reset = () => apply({ q: '', brands: [], forms: [], min: '', max: '', stock: false, sale: false })

  const chips = [
    ...(state.q ? [{ label: `«${state.q}»`, remove: { q: '' } }] : []),
    ...state.brands.map(slug => ({ label: facets.brands.find(brand => brand.value === slug)?.label ?? slug, remove: { brands: state.brands.filter(item => item !== slug) } })),
    ...state.forms.map(form => ({ label: form, remove: { forms: state.forms.filter(item => item !== form) } })),
    ...(state.min || state.max ? [{ label: `${state.min || '0'} – ${state.max || '∞'} ₴`, remove: { min: '', max: '' } }] : []),
    ...(state.stock ? [{ label: 'В наявності', remove: { stock: false } }] : []),
    ...(state.sale ? [{ label: 'Акції', remove: { sale: false } }] : []),
  ]
  const filtersCount = chips.length - (state.q ? 1 : 0)

  return <div className="catalog-layout">
    <aside className="catalog-sidebar" aria-label="Фільтри каталогу">
      <nav className="sidebar-categories" aria-label="Категорії каталогу">
        <h2>Категорії</h2>
        <ul>{categoryLinks.map(link => <li key={link.href}><Link href={link.href} aria-current={link.current ? 'page' : undefined}>{link.label}</Link></li>)}</ul>
      </nav>
      <div className="sidebar-filters"><h2>Фільтри</h2><Filters state={state} facets={facets} apply={apply} showBrandFilter={showBrandFilter} /></div>
    </aside>

    <div className="catalog-results" ref={results}>
      <nav className="category-chips" aria-label="Категорії каталогу">{categoryLinks.map(link => <Link key={link.href} href={link.href} aria-current={link.current ? 'page' : undefined}>{link.label}</Link>)}</nav>
      <div className="catalog-toolbar">
        <p className="catalog-count" aria-live="polite">{total} {productsWord(total)}</p>
        <button type="button" className="filter-toggle" onClick={() => drawer.current?.showModal()} aria-haspopup="dialog"><SlidersHorizontal size={17} aria-hidden="true" /> Фільтри{filtersCount > 0 && <b>{filtersCount}</b>}</button>
        <label className="sort-select"><span>Сортування:</span>
          <select value={state.sort} onChange={event => apply({ sort: event.target.value })}>{sortOptions.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}</select>
        </label>
      </div>
      {chips.length > 0 && <div className="active-filters" role="group" aria-label="Активні фільтри">
        {chips.map(chip => <button key={chip.label} type="button" onClick={() => apply(chip.remove)} aria-label={`Прибрати фільтр ${chip.label}`}>{chip.label} <X size={14} aria-hidden="true" /></button>)}
        <button type="button" className="clear-filters" onClick={reset}>Скинути все</button>
      </div>}

      <div className={`catalog-grid-wrap${pending ? ' is-pending' : ''}`} aria-busy={pending}>
        {items.length ? <div className="product-grid catalog-grid">{items.map((product, index) => <ProductCard key={product.id} product={product} eager={index < 3} />)}</div>
          : <div className="empty-results"><SearchX size={34} aria-hidden="true" /><h2>Нічого не знайдено</h2><p>Спробуйте змінити або скинути фільтри.</p><button type="button" className="primary-action" onClick={reset}>Скинути фільтри</button></div>}
      </div>

      {pages > 1 && <nav className="pagination" aria-label="Сторінки каталогу">
        {page > 1 ? <Link className="icon-button" href={`${basePath}${catalogQueryString({ ...state, page: page - 1 })}`} aria-label="Попередня сторінка" rel="prev"><ChevronLeft size={18} /></Link> : <span className="icon-button is-disabled" aria-hidden="true"><ChevronLeft size={18} /></span>}
        {Array.from({ length: pages }, (_, index) => index + 1).map(number => <Link key={number} className="icon-button" href={`${basePath}${catalogQueryString({ ...state, page: number })}`} aria-current={number === page ? 'page' : undefined} aria-label={`Сторінка ${number}`}>{number}</Link>)}
        {page < pages ? <Link className="icon-button" href={`${basePath}${catalogQueryString({ ...state, page: page + 1 })}`} aria-label="Наступна сторінка" rel="next"><ChevronRight size={18} /></Link> : <span className="icon-button is-disabled" aria-hidden="true"><ChevronRight size={18} /></span>}
      </nav>}
    </div>

    <dialog ref={drawer} className="filter-drawer" aria-labelledby="filter-drawer-title" onClick={event => { if (event.target === event.currentTarget) drawer.current?.close() }}>
      <div className="filter-drawer-inner">
        <header><h2 id="filter-drawer-title">Фільтри</h2><button type="button" className="icon-button" aria-label="Закрити фільтри" onClick={() => drawer.current?.close()}><X size={20} /></button></header>
        <Filters state={state} facets={facets} apply={apply} showBrandFilter={showBrandFilter} />
        <footer>
          <button type="button" className="icon-button" onClick={reset}>Скинути</button>
          <button type="button" className="primary-action" onClick={() => drawer.current?.close()}>Показати {total} {productsWord(total)}</button>
        </footer>
      </div>
    </dialog>
  </div>
}
