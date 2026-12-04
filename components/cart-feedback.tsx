'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { ArrowRight, Check, X } from 'lucide-react'
import { useCart, type CartAddition } from './cart-context'

const size = 72
const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)
const center = (rect: DOMRect) => ({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })

function flyToCart({ source, trigger }: CartAddition, target: HTMLElement | null) {
  if (!source || !target || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  if (source instanceof HTMLImageElement && !source.naturalWidth) return

  const photo = source.getBoundingClientRect()
  const start = center(photo.bottom > 0 && photo.top < window.innerHeight ? photo : trigger.getBoundingClientRect())
  const end = center(target.getBoundingClientRect())
  start.x = clamp(start.x, size / 2, window.innerWidth - size / 2)
  start.y = clamp(start.y, size / 2, window.innerHeight - size / 2)
  end.x = clamp(end.x, 16, window.innerWidth - 16)
  end.y = clamp(end.y, 16, window.innerHeight - 16)

  const thumbnail = source.cloneNode(false) as HTMLElement
  thumbnail.classList.add('cart-flight')
  thumbnail.setAttribute('aria-hidden', 'true')
  Object.assign(thumbnail.style, { left: `${start.x - size / 2}px`, top: `${start.y - size / 2}px` })
  document.body.append(thumbnail)

  const x = end.x - start.x
  const y = end.y - start.y
  const animation = thumbnail.animate([
    { transform: 'scale(1)', opacity: 1 },
    { transform: `translate(${x * 0.55}px, ${y * 0.55 - 36}px) scale(.78)`, opacity: 1, offset: 0.55 },
    { transform: `translate(${x}px, ${y}px) scale(.2)`, opacity: 0 },
  ], { duration: 620, easing: 'cubic-bezier(.25,.65,.35,1)', fill: 'forwards' })
  return { animation, cleanup: () => { animation.cancel(); thumbnail.remove() } }
}

export function CartFeedback() {
  const { addition, dismissAddition } = useCart()
  const pathname = usePathname()
  const dialog = useRef<HTMLDialogElement>(null)
  const current = addition?.pathname === pathname ? addition : null

  useEffect(() => {
    if (addition && !current) dismissAddition()
  }, [addition, current, dismissAddition])

  useEffect(() => {
    if (!current) return
    const element = dialog.current
    if (!element || element.open) return
    const target = document.querySelector<HTMLElement>('[data-cart-target]')
    const flight = flyToCart(current, target)
    if (!flight) {
      element.showModal()
      return
    }
    void flight.animation.finished.then(() => {
      flight.cleanup()
      if (element.isConnected && !element.open) element.showModal()
    }, () => {})
    return flight.cleanup
  }, [current])

  if (!current) return null

  return <dialog ref={dialog} className="cart-feedback" aria-labelledby="cart-feedback-title" aria-describedby="cart-feedback-description" onClose={() => {
    dismissAddition()
    if (current.trigger.disabled) document.querySelector<HTMLElement>('[data-cart-target]')?.focus({ preventScroll: true })
    else current.trigger.focus({ preventScroll: true })
  }}>
    <div className="cart-feedback-header">
      <span className="cart-feedback-mark"><Check size={20} aria-hidden="true" /></span>
      <h2 id="cart-feedback-title">Додано до кошика</h2>
      <button type="button" className="icon-button" aria-label="Закрити підтвердження" onClick={() => dialog.current?.close()}><X size={20} aria-hidden="true" /></button>
    </div>
    <p id="cart-feedback-description"><strong>{current.productName}</strong>{current.variantLabel && ` (${current.variantLabel})`} у кошику. Бажаєте оформити замовлення чи продовжити покупки?</p>
    <div className="cart-feedback-actions">
      <button type="button" className="icon-button" onClick={() => dialog.current?.close()}>Продовжити покупки</button>
      <Link href="/checkout" className="primary-action" onNavigate={() => dismissAddition()}>Оформити замовлення <ArrowRight size={17} aria-hidden="true" /></Link>
    </div>
  </dialog>
}
