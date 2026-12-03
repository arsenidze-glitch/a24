'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Minus, Plus, ShoppingBag } from 'lucide-react'
import { money, productPacks, type Product } from '@/lib/catalog'
import { MAX_QUANTITY, useCart } from './cart-context'

export function Quantity({ value, min = 1, max = MAX_QUANTITY, decrement, increment, label }: { value: number; min?: number; max?: number; decrement: () => void; increment: () => void; label: string }) {
  return <div className="quantity quantity-control" role="group" aria-label={`Кількість: ${label}`}>
    <button type="button" className="icon-button" aria-label={`Зменшити кількість: ${label}`} disabled={value <= min} onClick={decrement}><Minus size={16} /></button>
    <span aria-live="polite">{value}</span>
    <button type="button" className="icon-button" aria-label={`Збільшити кількість: ${label}`} disabled={value >= max} onClick={increment}><Plus size={16} /></button>
  </div>
}

export function ProductPurchase({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1)
  const [packId, setPackId] = useState(product.id)
  const packs = productPacks(product)
  const pack = packs.find(option => option.id === packId) ?? packs[0]
  const { add, lines } = useCart()
  const inCart = lines.find(line => line.id === pack.id)?.quantity ?? 0
  const remaining = MAX_QUANTITY - inCart
  const selected = Math.max(1, Math.min(quantity, remaining))
  return <div className="purchase-block">
    {packs.length > 1 && <fieldset className="product-pack-field">
      <legend>Кількість капсул в упаковці</legend>
      <div className="product-pack-options">
        {packs.map(option => <label key={option.id}>
          <input type="radio" name={`pack-${product.id}`} value={option.id} checked={option.id === pack.id} onChange={() => { setPackId(option.id); setQuantity(1) }} />
          <span><strong>{option.capsules} капсул</strong><span>{money(option.price)}{option.demo && ' · демо'}</span></span>
        </label>)}
      </div>
    </fieldset>}
    <p className="purchase-price" aria-live="polite">{money(pack.price)} <span>за упаковку{pack.demo && ' · демоціна'}</span></p>
    <div className="purchase-actions">
      <Quantity value={selected} max={remaining} label={product.name} decrement={() => setQuantity(selected - 1)} increment={() => setQuantity(selected + 1)} />
      <button className="primary-action" type="button" disabled={!remaining} onClick={event => {
        const photo = document.querySelector<HTMLElement>('.product-gallery-trigger > :first-child')
        add(pack.id, selected, product.name, event.currentTarget, photo)
        setQuantity(1)
      }}><ShoppingBag size={19} /> Додати в кошик</button>
    </div>
    <div className="purchase-status" role="status">{inCart > 0 && <Link className="text-link" href="/cart">У кошику: {inCart} шт. · Переглянути кошик</Link>}{!remaining && <p>Досягнуто ліміту на цю упаковку.</p>}</div>
  </div>
}
