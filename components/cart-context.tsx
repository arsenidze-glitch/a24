'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { getProduct, productVariants, type Product, type Variant } from '@/lib/catalog'

export type CartLine = { key: string; product: Product; variant: Variant; hasVariants: boolean; quantity: number }
export type CartAddition = { productName: string; variantLabel?: string; source: HTMLElement | null; trigger: HTMLButtonElement; pathname: string }
type Cart = {
  lines: CartLine[]
  count: number
  subtotal: number
  quantityOf: (key: string) => number
  change: (key: string, delta: number) => void
  remove: (key: string) => void
  clear: () => void
  add: (product: Product, variant: Variant, quantity: number, trigger: HTMLButtonElement, source: HTMLElement | null) => void
  addition: CartAddition | null
  dismissAddition: () => void
}

const CartContext = createContext<Cart | null>(null)
const STORAGE_KEY = 'a24-cart'
export const MAX_QUANTITY = 20
export const lineKey = (productId: string, variantId: string) => `${productId}::${variantId}`

export function CartProvider({ children }: { children: ReactNode }) {
  const [quantities, setQuantities] = useState<Record<string, number>>({})
  const [addition, setAddition] = useState<CartAddition | null>(null)
  const loaded = useRef(false)

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
      if (saved && typeof saved === 'object') setQuantities(saved)
    } catch {}
    loaded.current = true
  }, [])

  useEffect(() => {
    if (loaded.current) localStorage.setItem(STORAGE_KEY, JSON.stringify(quantities))
  }, [quantities])

  const lines = useMemo(() => Object.entries(quantities).flatMap(([key, quantity]) => {
    const [productId, variantId] = key.split('::')
    const product = getProduct(productId)
    const variants = product ? productVariants(product) : []
    const variant = variants.find(item => item.id === variantId)
    return product && variant && quantity > 0 ? [{ key, product, variant, hasVariants: variants.length > 1, quantity: Math.min(quantity, MAX_QUANTITY) }] : []
  }), [quantities])

  const count = lines.reduce((sum, line) => sum + line.quantity, 0)
  const subtotal = lines.reduce((sum, line) => sum + line.quantity * line.variant.price, 0)
  const quantityOf = useCallback((key: string) => quantities[key] ?? 0, [quantities])
  const change = useCallback((key: string, delta: number) => setQuantities(current => ({ ...current, [key]: Math.min(MAX_QUANTITY, Math.max(1, (current[key] ?? 0) + delta)) })), [])
  const remove = useCallback((key: string) => setQuantities(({ [key]: _removed, ...rest }) => rest), [])
  const clear = useCallback(() => setQuantities({}), [])
  const dismissAddition = useCallback(() => setAddition(null), [])

  function add(product: Product, variant: Variant, quantity: number, trigger: HTMLButtonElement, source: HTMLElement | null) {
    const key = lineKey(product.id, variant.id)
    if (quantity <= 0 || (quantities[key] ?? 0) >= MAX_QUANTITY) return
    setQuantities(current => ({ ...current, [key]: Math.min(MAX_QUANTITY, (current[key] ?? 0) + quantity) }))
    const variants = productVariants(product)
    setAddition({ productName: product.name, variantLabel: variants.length > 1 ? variant.label : undefined, trigger, source, pathname: window.location.pathname })
  }

  return <CartContext.Provider value={{ lines, count, subtotal, quantityOf, change, remove, clear, add, addition, dismissAddition }}>{children}</CartContext.Provider>
}

export function useCart() {
  const cart = useContext(CartContext)
  if (!cart) throw new Error('CartProvider is required')
  return cart
}
