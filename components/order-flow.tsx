'use client'

import Link from 'next/link'
import { useState, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2, PackageCheck, ShoppingBag, Trash2 } from 'lucide-react'
import { details, money } from '@/lib/catalog'
import { useCart } from './cart-context'
import { ProductPhoto } from './product-card'
import { Quantity } from './product-purchase'

const deliveryOptions = {
  branch: { label: 'Нова пошта · відділення', price: 70, field: 'Номер відділення', placeholder: 'Наприклад, 12' },
  courier: { label: 'Нова пошта · кур’єр', price: 110, field: 'Адреса доставки', placeholder: 'Вулиця та номер будинку' },
}

type Delivery = keyof typeof deliveryOptions
type Receipt = { total: number; count: number; delivery: string }

function CartItems() {
  const { lines, change, remove } = useCart()
  return <section className="shop-panel cart-panel" aria-labelledby="cart-items-title">
    <h2 id="cart-items-title">Товари в кошику</h2>
    <ul>{lines.map(({ id, product, quantity, demo }) => <li className="cart-row" key={id}>
      <Link href={`/product/${product.id}`} className="cart-thumbnail" aria-label={`Переглянути товар: ${product.name}`}><ProductPhoto product={product} decorative /></Link>
      <div className="cart-item-info"><h3><Link href={`/product/${product.id}`}>{product.name}</Link></h3><p>{details(product)}{demo && ' · демо'}</p><p>{money(product.price)} за упаковку</p></div>
      <Quantity value={quantity} label={`${product.name}, ${product.capsules} капсул`} decrement={() => change(id, -1)} increment={() => change(id, 1)} />
      <strong className="cart-line-total">{money(product.price * quantity)}</strong>
      <button type="button" className="icon-button cart-remove" aria-label={`Видалити: ${product.name}, ${product.capsules} капсул`} onClick={() => remove(id)}><Trash2 size={18} /></button>
    </li>)}</ul>
    <Link href="/catalog" className="text-link"><ArrowLeft size={17} /> Продовжити покупки</Link>
  </section>
}

function CheckoutFields({ delivery, onDelivery }: { delivery: Delivery; onDelivery: (value: Delivery) => void }) {
  const method = deliveryOptions[delivery]
  return <>
    <fieldset className="shop-panel"><legend>Контактні дані</legend><div className="checkout-fields">
      <label className="shop-field checkout-wide">Ім’я та прізвище<input type="text" required maxLength={100} placeholder="Олена Приклад" /></label>
      <label className="shop-field">Телефон<input type="tel" required pattern="[+]380[0-9]{9}" aria-describedby="phone-hint" placeholder="+380000000000" /><span id="phone-hint" className="field-hint">+380 і 9 цифр без пробілів</span></label>
      <label className="shop-field">Електронна пошта<input type="email" required maxLength={254} placeholder="name@example.com" /></label>
    </div></fieldset>
    <fieldset className="shop-panel"><legend>Доставка</legend><div className="checkout-fields">
      <label className="shop-field">Спосіб доставки<select value={delivery} onChange={event => onDelivery(event.target.value === 'courier' ? 'courier' : 'branch')}>{Object.entries(deliveryOptions).map(([key, option]) => <option key={key} value={key}>{option.label} — {money(option.price)}</option>)}</select></label>
      <label className="shop-field">Місто<input required maxLength={100} placeholder="Київ" /></label>
      <label className="shop-field">{method.field}<input key={delivery} required maxLength={150} placeholder={method.placeholder} /></label>
      {delivery === 'courier' && <label className="shop-field">Квартира / офіс (необов’язково)<input maxLength={30} placeholder="Наприклад, 24" /></label>}
    </div></fieldset>
    <fieldset className="shop-panel"><legend>Оплата й коментар</legend><div className="checkout-fields">
      <p className="checkout-wide"><strong>Оплата при отриманні</strong><br /><span className="field-hint">У демоверсії кошти не списуються.</span></p>
      <label className="shop-field checkout-wide">Коментар до замовлення (необов’язково)<textarea rows={3} maxLength={500} placeholder="Додаткові побажання до доставки" /></label>
    </div></fieldset>
  </>
}

export function CartPageContent() {
  const { count, subtotal } = useCart()
  const [delivery, setDelivery] = useState<Delivery>('branch')
  const [receipt, setReceipt] = useState<Receipt | null>(null)
  const method = deliveryOptions[delivery]
  const total = subtotal + method.price

  function reviewOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (count) setReceipt({ total, count, delivery: method.label })
  }

  return <main id="main" className="shell route-main">
    <nav className="breadcrumbs" aria-label="Хлібні крихти"><Link href="/">Головна</Link><span aria-hidden="true">/</span><span aria-current="page">Кошик</span></nav>
    <div className="route-heading"><p className="section-kicker">ВАШ КОШИК</p><h1>{receipt ? 'Демооформлення завершено' : count ? 'Оформлення замовлення' : 'Кошик'}</h1></div>
    {receipt ? <section className="shop-panel order-empty" aria-label="Результат оформлення" tabIndex={-1} ref={node => node?.focus()}>
      <span className="category-icon"><CheckCircle2 size={26} /></span><h2>Підсумок перевірено</h2>
      <p><strong>{receipt.count} шт. · {money(receipt.total)}</strong> · {receipt.delivery}</p>
      <p>Замовлення не створено, дані не надіслано й оплату не стягнуто. Товари залишилися в кошику.</p>
      <button type="button" className="primary-action" onClick={() => setReceipt(null)}>Повернутися до кошика <ArrowRight size={18} /></button>
    </section> : count ? <form className="route-columns order-columns" onSubmit={reviewOrder} autoComplete="off">
      <div className="checkout-form">
        <CartItems />
        <p className="checkout-notice"><PackageCheck size={20} aria-hidden="true" /> Це демонстрація. Вводьте вигадані дані: вони не надсилаються і не зберігаються.</p>
        <CheckoutFields delivery={delivery} onDelivery={setDelivery} />
      </div>
      <aside className="shop-panel order-summary" aria-labelledby="summary-title">
        <h2 id="summary-title">Підсумок замовлення</h2>
        <dl><div><dt>Товари · {count} шт.</dt><dd>{money(subtotal)}</dd></div><div><dt>Доставка</dt><dd>{money(method.price)}</dd></div><div className="summary-total" aria-live="polite"><dt>Разом</dt><dd>{money(total)}</dd></div></dl>
        <button type="submit" className="primary-action">Завершити демооформлення <ArrowRight size={18} /></button>
        <p className="summary-note">Вартість доставки наведено для прикладу.</p>
      </aside>
    </form> : <section className="shop-panel order-empty">
      <span className="category-icon"><ShoppingBag size={22} /></span><h2>Ваш кошик порожній</h2><p>Додайте товари з каталогу, щоб перейти до оформлення.</p><Link className="primary-action" href="/catalog">Перейти до каталогу <ArrowRight size={18} /></Link>
    </section>}
  </main>
}
