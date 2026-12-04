import { Breadcrumbs } from '@/components/breadcrumbs'
import { CheckoutPage } from '@/components/order-flow'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({ title: 'Кошик і оформлення замовлення', description: 'Оформлення замовлення в A24 на одній сторінці.', path: '/checkout', noindex: true })

export default function Checkout() {
  return <main id="main" className="shell route-main">
    <Breadcrumbs items={[{ name: 'Головна', path: '/' }, { name: 'Оформлення замовлення', path: '/checkout' }]} />
    <header className="catalog-heading"><h1>Оформлення замовлення</h1></header>
    <CheckoutPage />
  </main>
}
