'use client'

import Link from 'next/link'
import { Check, Plus } from 'lucide-react'
import { brands, defaultVariant, discountPercent, isAvailable, isOnSale, money, priceRange, productVariants, variantInStock, type Product } from '@/lib/catalog'
import { productRating } from '@/lib/reviews'
import { lineKey, MAX_QUANTITY, useCart } from './cart-context'
import { Stars } from './stars'

export function ProductPhoto({ product, alt, eager = false, size = 286 }: { product: Product; alt?: string; eager?: boolean; size?: number }) {
  if (product.image) return <span className="product-image" style={{ backgroundPosition: product.image }} role={alt ? 'img' : undefined} aria-label={alt} />
  return <img className="product-photo" src={`/product-${product.id}.webp`} alt={alt ?? ''} width={size} height={size} loading={eager ? 'eager' : 'lazy'} decoding="async" />
}

export function ProductCard({ product, eager = false }: { product: Product; eager?: boolean }) {
  const { add, quantityOf } = useCart()
  const variant = defaultVariant(product)
  const quantity = quantityOf(lineKey(product.id, variant.id))
  const available = isAvailable(product) && variantInStock(product, variant)
  const { min, max } = priceRange(product)
  const multiple = productVariants(product).length > 1
  const discount = discountPercent(variant.price, variant.oldPrice)
  const rating = productRating(product.id)
  const brand = brands.find(item => item.slug === product.brand)
  const tag = isOnSale(product) ? (discount ? `−${discount}%` : 'Акція') : product.groups.includes('Новинки') ? 'Новинка' : product.groups.includes('Хіти') ? 'Хіт' : null
  const href = `/product/${product.id}`

  return <article className={`product${available ? '' : ' is-unavailable'}`}>
    <div className="product-visual">
      <ProductPhoto product={product} alt={`${product.name}, ${product.unit}`} eager={eager} />
      {tag && <span className={`product-tag${tag.startsWith('−') || tag === 'Акція' ? ' is-sale' : ''}`}>{tag}</span>}
    </div>
    <div className="product-info">
      {brand && <span className="product-brand">{brand.name}</span>}
      <h3><Link className="product-link" href={href}>{product.name}</Link></h3>
      <p>{product.unit} · {product.strength}</p>
      {rating.count > 0 && <span className="product-rating"><Stars value={rating.average} size={13} /> <span>{rating.average.toLocaleString('uk-UA')} · {rating.count}</span></span>}
      <div className="product-bottom">
        <div className="product-price">
          {variant.oldPrice && variant.oldPrice > variant.price && <s>{money(variant.oldPrice)}</s>}
          <strong>{multiple && min !== max ? `від ${money(min)}` : money(variant.price)}</strong>
          {!available && <small>Немає в наявності</small>}
        </div>
        <button type="button" className="icon-button add-button" disabled={!available || quantity >= MAX_QUANTITY} aria-label={available ? `Додати в кошик: ${product.name}${multiple ? `, ${variant.label}` : ''}` : `${product.name} — немає в наявності`} onClick={event => add(product, variant, 1, event.currentTarget, event.currentTarget.closest('article')?.querySelector<HTMLElement>('.product-visual > :first-child') ?? null)}>
          {quantity ? <><Check size={17} aria-hidden="true" /><span>{quantity}</span></> : <Plus size={20} aria-hidden="true" />}
        </button>
      </div>
    </div>
  </article>
}
