'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState, useSyncExternalStore, type FormEvent } from 'react'
import { ArrowRight, Building2, CircleCheck, CreditCard, Landmark, MapPin, PackageOpen, ShoppingBag, Store, Trash2, Truck, Wallet } from 'lucide-react'
import { money } from '@/lib/catalog'
import { siteConfig } from '@/lib/site'
import { useCart } from './cart-context'
import { ProductPhoto } from './product-card'
import { Quantity } from './product-purchase'

const cities = ['Київ', 'Харків', 'Одеса', 'Дніпро', 'Львів', 'Запоріжжя', 'Вінниця', 'Полтава', 'Чернігів', 'Черкаси', 'Житомир', 'Суми', 'Хмельницький', 'Рівне', 'Івано-Франківськ', 'Тернопіль', 'Луцьк', 'Ужгород', 'Чернівці', 'Кропивницький', 'Миколаїв', 'Херсон', 'Біла Церква', 'Кременчук']
const branches = Array.from({ length: 12 }, (_, index) => `Відділення №${index + 1}: вул. ${['Центральна', 'Шевченка', 'Соборна', 'Незалежності', 'Грушевського', 'Франка'][index % 6]}, ${10 + index * 7}`)
const lockers = Array.from({ length: 8 }, (_, index) => `Поштомат №${3100 + index * 13}: ${['ТЦ «Мегамол»', 'АТБ', 'Сільпо', 'ЖК «Сонячний»'][index % 4]}`)

const deliveryMethods = [
  { id: 'branch', label: 'Нова пошта — відділення', note: '1–2 дні', price: 80, icon: Building2 },
  { id: 'locker', label: 'Нова пошта — поштомат', note: '1–2 дні', price: 70, icon: PackageOpen },
  { id: 'courier', label: 'Кур’єр Нової пошти', note: '1–3 дні', price: 120, icon: Truck },
  { id: 'pickup', label: 'Самовивіз з магазину', note: siteConfig.address, price: 0, icon: Store },
] as const

const paymentMethods = [
  { id: 'card', label: 'Карткою онлайн', note: 'Visa, Mastercard, Apple Pay, Google Pay', icon: CreditCard },
  { id: 'cod', label: 'Оплата при отриманні', note: 'Накладений платіж, комісія за тарифами Нової пошти', icon: Wallet },
  { id: 'invoice', label: 'Безготівковий розрахунок', note: 'Рахунок для юридичних осіб і ФОП', icon: Landmark },
] as const

type DeliveryId = (typeof deliveryMethods)[number]['id']
type PaymentId = (typeof paymentMethods)[number]['id']
export type SavedOrder = { number: string; createdAt: string; name: string; phone: string; email: string; delivery: string; address: string; payment: string; items: { name: string; variant?: string; quantity: number; price: number }[]; subtotal: number; shipping: number; total: number }
export const ORDER_KEY = 'a24-last-order'

function deliveryCost(method: DeliveryId, subtotal: number) {
  const base = deliveryMethods.find(item => item.id === method)?.price ?? 0
  return (method === 'branch' || method === 'locker') && subtotal >= siteConfig.freeShippingFrom ? 0 : base
}

function normalizePhone(value: string) {
  const digits = value.replace(/\D/g, '')
  if (/^380\d{9}$/.test(digits)) return `+${digits}`
  if (/^0\d{9}$/.test(digits)) return `+38${digits}`
  return null
}

type Errors = Partial<Record<'name' | 'surname' | 'phone' | 'email' | 'city' | 'point' | 'street' | 'house' | 'consent', string>>

function Field({ label, name, error, children }: { label: string; name: string; error?: string; children: React.ReactNode }) {
  return <div className={`shop-field${error ? ' has-error' : ''}`}>
    <label htmlFor={`checkout-${name}`}>{label}</label>
    {children}
    {error && <p className="field-error" id={`checkout-${name}-error`}>{error}</p>}
  </div>
}

export function CheckoutPage() {
  const cart = useCart()
  const router = useRouter()
  const [delivery, setDelivery] = useState<DeliveryId>('branch')
  const [payment, setPayment] = useState<PaymentId>('cod')
  const [city, setCity] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [submitting, setSubmitting] = useState(false)
  const shipping = deliveryCost(delivery, cart.subtotal)
  const total = cart.subtotal + shipping
  const toFree = siteConfig.freeShippingFrom - cart.subtotal
  const needsCity = delivery !== 'pickup'
  const needsPoint = delivery === 'branch' || delivery === 'locker'

  const fieldProps = (name: keyof Errors, extra?: object) => ({ id: `checkout-${name}`, name, 'aria-invalid': errors[name] ? true : undefined, 'aria-describedby': errors[name] ? `checkout-${name}-error` : undefined, ...extra })

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>
    const next: Errors = {}
    if (!data.name?.trim()) next.name = 'Вкажіть ім’я'
    if (!data.surname?.trim()) next.surname = 'Вкажіть прізвище'
    const phone = normalizePhone(data.phone ?? '')
    if (!phone) next.phone = 'Введіть номер у форматі +380 XX XXX XX XX'
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) next.email = 'Перевірте адресу email'
    if (needsCity && !data.city?.trim()) next.city = 'Вкажіть населений пункт'
    if (needsPoint && !data.point) next.point = delivery === 'branch' ? 'Оберіть відділення' : 'Оберіть поштомат'
    if (delivery === 'courier' && !data.street?.trim()) next.street = 'Вкажіть вулицю'
    if (delivery === 'courier' && !data.house?.trim()) next.house = 'Вкажіть будинок'
    if (!data.consent) next.consent = 'Потрібна ваша згода'
    setErrors(next)
    const firstError = Object.keys(next)[0]
    if (firstError) {
      document.getElementById(`checkout-${firstError}`)?.focus()
      return
    }
    setSubmitting(true)
    const method = deliveryMethods.find(item => item.id === delivery)!
    const address = delivery === 'pickup' ? siteConfig.address : delivery === 'courier' ? `${data.city}, ${data.street}, ${data.house}${data.apartment ? `, кв. ${data.apartment}` : ''}` : `${data.city}, ${data.point}`
    const order: SavedOrder = {
      number: `A24-${String(Date.now()).slice(-6)}`,
      createdAt: new Date().toISOString(),
      name: `${data.name.trim()} ${data.surname.trim()}`,
      phone: phone!,
      email: data.email?.trim() ?? '',
      delivery: method.label,
      address,
      payment: paymentMethods.find(item => item.id === payment)!.label,
      items: cart.lines.map(line => ({ name: line.product.name, variant: line.hasVariants ? line.variant.label : undefined, quantity: line.quantity, price: line.variant.price })),
      subtotal: cart.subtotal,
      shipping,
      total,
    }
    sessionStorage.setItem(ORDER_KEY, JSON.stringify(order))
    router.push('/checkout/success')
    cart.clear()
  }

  if (!cart.lines.length && !submitting) return <section className="shop-panel empty-cart" aria-labelledby="empty-cart-title">
    <ShoppingBag size={40} strokeWidth={1.5} aria-hidden="true" />
    <h2 id="empty-cart-title">Кошик порожній</h2>
    <p>Додайте товари з каталогу, щоб оформити замовлення.</p>
    <Link className="primary-action" href="/catalog">Перейти до каталогу <ArrowRight size={18} aria-hidden="true" /></Link>
  </section>

  return <form className="checkout-layout" onSubmit={submit} noValidate>
    <div className="checkout-main">
      <section className="shop-panel checkout-step" aria-labelledby="step-cart">
        <h2 id="step-cart"><span className="step-number">1</span> Товари в кошику</h2>
        <ul className="cart-list">
          {cart.lines.map(line => <li key={line.key} className="cart-line">
            <Link href={`/product/${line.product.id}`} className="cart-thumb" tabIndex={-1} aria-hidden="true"><ProductPhoto product={line.product} size={80} /></Link>
            <div className="cart-line-info">
              <Link href={`/product/${line.product.id}`}>{line.product.name}</Link>
              <small>{line.hasVariants ? line.variant.label : line.product.unit} · {money(line.variant.price)}</small>
            </div>
            <Quantity value={line.quantity} label={line.product.name} decrement={() => cart.change(line.key, -1)} increment={() => cart.change(line.key, 1)} />
            <strong className="cart-line-total">{money(line.variant.price * line.quantity)}</strong>
            <button type="button" className="icon-button remove-line" aria-label={`Видалити з кошика: ${line.product.name}`} onClick={() => cart.remove(line.key)}><Trash2 size={17} /></button>
          </li>)}
        </ul>
      </section>

      <section className="shop-panel checkout-step" aria-labelledby="step-contacts">
        <h2 id="step-contacts"><span className="step-number">2</span> Контактні дані</h2>
        <div className="form-grid">
          <Field label="Ім’я *" name="name" error={errors.name}><input {...fieldProps('name')} autoComplete="given-name" maxLength={60} /></Field>
          <Field label="Прізвище *" name="surname" error={errors.surname}><input {...fieldProps('surname')} autoComplete="family-name" maxLength={60} /></Field>
          <Field label="Телефон *" name="phone" error={errors.phone}><input {...fieldProps('phone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="+380 __ ___ __ __" maxLength={19} /></Field>
          <Field label="Email" name="email" error={errors.email}><input {...fieldProps('email')} type="email" autoComplete="email" placeholder="Для підтвердження замовлення" maxLength={100} /></Field>
        </div>
      </section>

      <section className="shop-panel checkout-step" aria-labelledby="step-delivery">
        <h2 id="step-delivery"><span className="step-number">3</span> Доставка</h2>
        <fieldset className="choice-list">
          <legend className="sr-only">Спосіб доставки</legend>
          {deliveryMethods.map(({ id, label, note, icon: Icon }) => {
            const cost = deliveryCost(id, cart.subtotal)
            return <label key={id} className="choice-card">
              <input type="radio" name="delivery" value={id} checked={delivery === id} onChange={() => { setDelivery(id); setErrors({}) }} />
              <Icon size={22} aria-hidden="true" />
              <span><strong>{label}</strong><small>{note}</small></span>
              <b>{cost ? `від ${money(cost)}` : 'Безкоштовно'}</b>
            </label>
          })}
        </fieldset>
        {toFree > 0 && needsPoint && <p className="free-shipping-hint"><Truck size={16} aria-hidden="true" /> Додайте товарів ще на {money(toFree)} — і доставка у відділення чи поштомат буде безкоштовною.</p>}
        {needsCity && <div className="form-grid">
          <Field label="Населений пункт *" name="city" error={errors.city}>
            <input {...fieldProps('city')} list="checkout-cities" autoComplete="address-level2" placeholder="Почніть вводити назву" value={city} onChange={event => setCity(event.target.value)} maxLength={80} />
            <datalist id="checkout-cities">{cities.map(item => <option key={item} value={item} />)}</datalist>
          </Field>
          {needsPoint && <Field label={delivery === 'branch' ? 'Відділення *' : 'Поштомат *'} name="point" error={errors.point}>
            <select key={delivery} {...fieldProps('point')} defaultValue="" disabled={!city.trim()}>
              <option value="" disabled>{city.trim() ? 'Оберіть зі списку' : 'Спочатку вкажіть місто'}</option>
              {(delivery === 'branch' ? branches : lockers).map(item => <option key={item} value={item}>{item}</option>)}
            </select>
          </Field>}
          {delivery === 'courier' && <>
            <Field label="Вулиця *" name="street" error={errors.street}><input {...fieldProps('street')} autoComplete="address-line1" maxLength={100} /></Field>
            <div className="form-row-split">
              <Field label="Будинок *" name="house" error={errors.house}><input {...fieldProps('house')} maxLength={10} /></Field>
              <Field label="Квартира" name="apartment"><input id="checkout-apartment" name="apartment" maxLength={10} /></Field>
            </div>
          </>}
        </div>}
        {delivery === 'pickup' && <p className="pickup-note"><MapPin size={17} aria-hidden="true" /> {siteConfig.address}. {siteConfig.workingHours}. Ми повідомимо, коли замовлення буде готове.</p>}
      </section>

      <section className="shop-panel checkout-step" aria-labelledby="step-payment">
        <h2 id="step-payment"><span className="step-number">4</span> Оплата</h2>
        <fieldset className="choice-list">
          <legend className="sr-only">Спосіб оплати</legend>
          {paymentMethods.map(({ id, label, note, icon: Icon }) => <label key={id} className="choice-card">
            <input type="radio" name="payment" value={id} checked={payment === id} onChange={() => setPayment(id)} />
            <Icon size={22} aria-hidden="true" />
            <span><strong>{label}</strong><small>{note}</small></span>
          </label>)}
        </fieldset>
        <div className="shop-field">
          <label htmlFor="checkout-comment">Коментар до замовлення</label>
          <textarea id="checkout-comment" name="comment" rows={3} maxLength={500} placeholder="Наприклад, зручний час для дзвінка" />
        </div>
      </section>
    </div>

    <aside className="checkout-summary shop-panel" aria-labelledby="summary-title">
      <h2 id="summary-title">Ваше замовлення</h2>
      <dl className="summary-rows">
        <div><dt>Товари ({cart.count})</dt><dd>{money(cart.subtotal)}</dd></div>
        <div><dt>Доставка</dt><dd>{shipping ? money(shipping) : 'Безкоштовно'}</dd></div>
        <div className="summary-total"><dt>До сплати</dt><dd>{money(total)}</dd></div>
      </dl>
      <label className={`check-row consent${errors.consent ? ' has-error' : ''}`}>
        <input type="checkbox" id="checkout-consent" name="consent" aria-invalid={errors.consent ? true : undefined} aria-describedby={errors.consent ? 'checkout-consent-error' : undefined} />
        <span>Погоджуюся з <Link href="/privacy">політикою конфіденційності</Link> та <Link href="/delivery">умовами доставки</Link></span>
      </label>
      {errors.consent && <p className="field-error" id="checkout-consent-error">{errors.consent}</p>}
      <button type="submit" className="primary-action checkout-submit" disabled={submitting}>{submitting ? 'Оформлюємо…' : 'Підтвердити замовлення'}</button>
      <p className="summary-note">Менеджер зателефонує для підтвердження протягом робочого дня.</p>
    </aside>
  </form>
}

const subscribe = () => () => {}

export function OrderSuccess() {
  const raw = useSyncExternalStore(subscribe, () => sessionStorage.getItem(ORDER_KEY), () => null)
  const [order, setOrder] = useState<SavedOrder | null>(null)
  const [checked, setChecked] = useState(false)
  useEffect(() => {
    try { setOrder(raw ? JSON.parse(raw) : null) } catch { setOrder(null) }
    setChecked(true)
  }, [raw])

  if (!checked) return <section className="shop-panel success-panel" aria-busy="true"><p>Завантаження…</p></section>
  if (!order) return <section className="shop-panel success-panel">
    <h1>Замовлення не знайдено</h1>
    <p>Схоже, сторінку відкрито напряму. Перегляньте каталог або зв’яжіться з нами.</p>
    <Link className="primary-action" href="/catalog">До каталогу <ArrowRight size={18} aria-hidden="true" /></Link>
  </section>

  return <section className="shop-panel success-panel" aria-labelledby="success-title">
    <CircleCheck className="success-icon" size={52} strokeWidth={1.5} aria-hidden="true" />
    <p className="section-kicker">ЗАМОВЛЕННЯ ПРИЙНЯТО</p>
    <h1 id="success-title">Дякуємо, {order.name.split(' ')[0]}!</h1>
    <p className="success-lead">Номер вашого замовлення <strong>{order.number}</strong>. Менеджер зателефонує на {order.phone} для підтвердження.</p>
    <dl className="success-details">
      <div><dt>Доставка</dt><dd>{order.delivery}<br /><small>{order.address}</small></dd></div>
      <div><dt>Оплата</dt><dd>{order.payment}</dd></div>
    </dl>
    <ul className="success-items">{order.items.map(item => <li key={`${item.name}-${item.variant}`}><span>{item.name}{item.variant && <small> · {item.variant}</small>} × {item.quantity}</span><strong>{money(item.price * item.quantity)}</strong></li>)}</ul>
    <dl className="summary-rows">
      <div><dt>Товари</dt><dd>{money(order.subtotal)}</dd></div>
      <div><dt>Доставка</dt><dd>{order.shipping ? money(order.shipping) : 'Безкоштовно'}</dd></div>
      <div className="summary-total"><dt>Разом</dt><dd>{money(order.total)}</dd></div>
    </dl>
    <div className="success-actions">
      <Link className="primary-action" href="/catalog">Продовжити покупки <ArrowRight size={18} aria-hidden="true" /></Link>
      <a className="icon-button" href={siteConfig.telegram} target="_blank" rel="noopener noreferrer">Написати в Telegram</a>
    </div>
  </section>
}
