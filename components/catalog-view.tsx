'use client'

import { useState } from 'react'
import Link from 'next/link'
import { PackageSearch, SlidersHorizontal } from 'lucide-react'
import { belongsToCategory, categories, details, products } from '@/lib/catalog'
import { ProductCard } from './product-card'

const packSizes = [...new Set(products.map(product => product.capsules))].sort((a, b) => a - b)
const categoryCounts = new Map(categories.map(({ slug }) => [slug, products.filter(product => belongsToCategory(product, slug)).length]))

export function CatalogView({ slug, initialQuery, initialOffer }: { slug?: string; initialQuery: string; initialOffer: boolean }) {
  const category = categories.find(item => item.slug === slug)
  const [query, setQuery] = useState(initialQuery)
  const [offer, setOffer] = useState(initialOffer)
  const [capsules, setCapsules] = useState('')
  const [max, setMax] = useState('')
  const [sort, setSort] = useState('popular')
  const matches = products.filter(product => (!slug || belongsToCategory(product, slug)) && (!offer || product.groups.includes('Акції')) && (!capsules || product.capsules === Number(capsules)) && (!max || product.price <= Number(max)) && `${product.name} ${details(product)} ${categories.find(item => item.slug === product.category)?.name}`.toLocaleLowerCase('uk').includes(query.trim().toLocaleLowerCase('uk')))
  if (sort === 'low' || sort === 'high') matches.sort((a, b) => sort === 'low' ? a.price - b.price : b.price - a.price)
  if (sort === 'new') matches.sort((a, b) => Number(b.groups.includes('Новинки')) - Number(a.groups.includes('Новинки')))
  function reset() { setQuery(''); setOffer(false); setCapsules(''); setMax(''); setSort('popular') }
  const Icon = category?.icon ?? PackageSearch
  return <main id="main" className="shell route-main">
    <nav className="breadcrumbs" aria-label="Хлібні крихти"><Link href="/">Головна</Link><span aria-hidden="true">/</span>{category ? <><Link href="/catalog">Каталог</Link><span aria-hidden="true">/</span><span aria-current="page">{category.name}</span></> : <span aria-current="page">Каталог</span>}</nav>
    <section className="route-hero"><div><p className="section-kicker">КАТАЛОГ</p><h1>{category?.name ?? 'Усі товари'}</h1><p>{category?.description ?? 'Порівняйте вітаміни, мінерали й добавки за ціною, дозуванням і розміром упаковки.'}</p></div><Icon size={54} strokeWidth={1.25} aria-hidden="true" /></section>
    <div className="route-columns catalog-columns">
      <aside className="shop-panel catalog-sidebar" aria-label="Категорії та фільтри">
        <h2>Категорії</h2>
        <nav className="category-list" aria-label="Категорії товарів"><Link href="/catalog" aria-current={!slug ? 'page' : undefined}>Усі товари <span className="category-count">{products.length}</span></Link>{categories.map(item => <Link key={item.slug} href={`/catalog/${item.slug}`} aria-current={slug === item.slug ? 'page' : undefined}>{item.name}<span className="category-count">{categoryCounts.get(item.slug)}</span></Link>)}</nav>
        <details className="catalog-filters" open><summary><SlidersHorizontal size={18} /> Фільтри {(query || offer || capsules || max) && <span className="category-count">Активні</span>}</summary><div className="catalog-filter-fields">
        <label className="shop-field">Назва товару<input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Наприклад, магній" /></label>
        <label className="shop-field">Ціна до, ₴<input type="number" min="0" inputMode="numeric" placeholder="Будь-яка" value={max} onChange={event => setMax(event.target.value)} /></label>
        <label className="shop-field">Кількість в упаковці<select value={capsules} onChange={event => setCapsules(event.target.value)}><option value="">Будь-яка</option>{packSizes.map(size => <option key={size} value={size}>{size} капсул</option>)}</select></label>
        <label className="shop-check"><input type="checkbox" checked={offer} onChange={event => setOffer(event.target.checked)} /> Тільки акційні товари</label>
        <button type="button" className="text-link" onClick={reset}>Скинути фільтри</button>
        </div></details>
      </aside>
      <section className="catalog-results" aria-label="Товари категорії">
        <div className="results-bar"><p role="status">Знайдено: <strong>{matches.length}</strong></p><label className="shop-field result-sort">Сортування<select value={sort} onChange={event => setSort(event.target.value)}><option value="popular">За популярністю</option><option value="low">Від дешевих</option><option value="high">Від дорогих</option><option value="new">Спочатку новинки</option></select></label></div>
        {matches.length ? <div className="product-grid catalog-products">{matches.map(product => <ProductCard key={product.id} product={product} />)}</div> : <div className="empty-state"><h2>Товарів не знайдено</h2><p>Змініть запит або скиньте фільтри.</p><button className="text-link" onClick={reset}>Очистити фільтри</button></div>}
      </section>
    </div>
  </main>
}
