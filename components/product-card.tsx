'use client'

import Link from 'next/link'
import { ArrowUpRight, Check, Plus } from 'lucide-react'
import { details, money, type Product } from '@/lib/catalog'
import { MAX_QUANTITY, useCart } from './cart-context'

export function ProductPhoto({ product, decorative = false }: { product: Product; decorative?: boolean }) {
  const label = decorative ? undefined : `Ілюстрація упаковки: ${product.name}`
  return product.image ? <span className="product-image" style={{ backgroundPosition: product.image }} role={label ? 'img' : undefined} aria-label={label} /> : <img className="product-photo" src={`/product-${product.id}.webp`} alt={label ?? ''} width={286} height={286} loading={decorative ? 'lazy' : 'eager'} />
}

export function ProductCard({ product }: { product: Product }) {
  const { add, lines } = useCart()
  const quantity = lines.find(line => line.id === product.id)?.quantity ?? 0
  const tag = product.groups.includes('Акції') ? 'Акція' : product.groups.includes('Новинки') ? 'Новинка' : null
  const href = `/product/${product.id}`
  return <article className="product">
    <div className="product-visual"><ProductPhoto product={product} decorative />{tag && <span className="product-tag">{tag}</span>}<span className="product-open" aria-hidden="true"><ArrowUpRight size={18} /></span></div>
    <div className="product-info"><h3><Link className="product-link" href={href}>{product.name}</Link></h3><p>{details(product)}</p>
      <div className="product-bottom"><strong>{money(product.price)}</strong><button type="button" className="icon-button add-button" disabled={quantity === MAX_QUANTITY} aria-label={`Додати в кошик: ${product.name}`} onClick={event => add(product.id, 1, product.name, event.currentTarget, event.currentTarget.closest('article')?.querySelector<HTMLElement>('.product-visual > :first-child') ?? null)}>{quantity ? <><Check size={17} /><span>{quantity}</span></> : <Plus size={20} />}</button></div>
      <span className="sr-only" role="status">{quantity > 0 ? `У кошику: ${product.name}, ${quantity} шт.` : ''}</span>
    </div>
  </article>
}
