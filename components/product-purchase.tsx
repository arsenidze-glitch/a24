'use client'

import Link from 'next/link'
import { useState } from 'react'
import { CircleCheck, CircleX, Minus, Plus, ShoppingBag } from 'lucide-react'
import { defaultVariant, discountPercent, money, productVariants, variantInStock, type Product } from '@/lib/catalog'
import { lineKey, MAX_QUANTITY, useCart } from './cart-context'

export function Quantity({ value, min = 1, max = MAX_QUANTITY, decrement, increment, label }: { value: number; min?: number; max?: number; decrement: () => void; increment: () => void; label: string }) {
  return <div className="quantity quantity-control" role="group" aria-label={`Кількість: ${label}`}>
    <button type="button" className="icon-button" aria-label={`Зменшити кількість: ${label}`} disabled={value <= min} onClick={decrement}><Minus size={16} /></button>
    <span aria-live="polite">{value}</span>
    <button type="button" className="icon-button" aria-label={`Збільшити кількість: ${label}`} disabled={value >= max} onClick={increment}><Plus size={16} /></button>
  </div>
}

export function ProductPurchase({ product }: { product: Product }) {
  const variants = productVariants(product)
  const [variantId, setVariantId] = useState(defaultVariant(product).id)
  const [quantity, setQuantity] = useState(1)
  const variant = variants.find(option => option.id === variantId) ?? variants[0]
  const { add, quantityOf } = useCart()
  const inCart = quantityOf(lineKey(product.id, variant.id))
  const available = variantInStock(product, variant)
  const remaining = MAX_QUANTITY - inCart
  const selected = Math.max(1, Math.min(quantity, remaining))
  const discount = discountPercent(variant.price, variant.oldPrice)

  return <div className="purchase-block">
    {variants.length > 1 && <fieldset className="product-pack-field">
      <legend>{product.variantName ?? 'Варіант'}: <strong>{variant.label}</strong></legend>
      <div className="product-pack-options">
        {variants.map(option => {
          const optionAvailable = variantInStock(product, option)
          return <label key={option.id} className={optionAvailable ? undefined : 'is-unavailable'}>
            <input type="radio" name={`variant-${product.id}`} value={option.id} checked={option.id === variant.id} onChange={() => { setVariantId(option.id); setQuantity(1) }} />
            <span>
              <strong>{option.label}</strong>
              <span>{optionAvailable ? money(option.price) : 'Немає'}</span>
              {optionAvailable && <span className="pack-stock"><CircleCheck size={13} aria-hidden="true" /> В наявності</span>}
            </span>
          </label>
        })}
      </div>
    </fieldset>}
    <div className="purchase-price-row">
      <p className="purchase-price" aria-live="polite">
        {money(variant.price)}
        {discount > 0 && <><s>{money(variant.oldPrice!)}</s><span className="discount-badge">−{discount}%</span></>}
      </p>
      {variants.length <= 1 && <p className={`stock-status${available ? '' : ' is-out'}`}>{available ? <><CircleCheck size={17} aria-hidden="true" /> В наявності</> : <><CircleX size={17} aria-hidden="true" /> Немає в наявності</>}</p>}
    </div>
    <div className="purchase-actions">
      <Quantity value={selected} max={Math.max(1, remaining)} label={product.name} decrement={() => setQuantity(selected - 1)} increment={() => setQuantity(selected + 1)} />
      <button className="primary-action buy-button" type="button" disabled={!available || remaining <= 0} onClick={event => {
        const photo = document.querySelector<HTMLElement>('.product-gallery-trigger > :first-child')
        add(product, variant, selected, event.currentTarget, photo)
        setQuantity(1)
      }}><ShoppingBag size={19} aria-hidden="true" /> {available ? 'Додати в кошик' : 'Немає в наявності'}</button>
    </div>
    <div className="purchase-status" role="status">{inCart > 0 && <Link className="text-link" href="/checkout">У кошику: {inCart} шт. · Оформити замовлення</Link>}{available && remaining <= 0 && <p>Досягнуто ліміту {MAX_QUANTITY} шт. на цей варіант.</p>}</div>
  </div>
}
