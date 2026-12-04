import { OrderSuccess } from '@/components/order-flow'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({ title: 'Замовлення оформлено', description: 'Дякуємо за замовлення в A24.', path: '/checkout/success', noindex: true })

export default function SuccessPage() {
  return <main id="main" className="shell route-main"><OrderSuccess /></main>
}
