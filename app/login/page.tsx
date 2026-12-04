import { Heart, Leaf, PackageCheck, Truck } from 'lucide-react'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { LoginForm } from '@/components/login-form'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({ title: 'Вхід до особистого кабінету', description: 'Вхід і реєстрація в особистому кабінеті A24.', path: '/login', noindex: true })

export default function LoginPage() {
  return <main id="main" className="shell route-main">
    <Breadcrumbs items={[{ name: 'Головна', path: '/' }, { name: 'Особистий кабінет', path: '/login' }]} />
    <div className="login-grid">
      <section className="login-brand" aria-labelledby="login-brand-title">
        <Leaf size={39} strokeWidth={1.5} aria-hidden="true" />
        <div>
          <p className="section-kicker">ОСОБИСТИЙ КАБІНЕТ</p>
          <h1 id="login-brand-title">Ваш простір щоденної турботи.</h1>
          <ul className="login-benefits">
            <li><PackageCheck size={18} aria-hidden="true" /> Історія та статус замовлень</li>
            <li><Truck size={18} aria-hidden="true" /> Збережені адреси доставки</li>
            <li><Heart size={18} aria-hidden="true" /> Обрані товари</li>
          </ul>
        </div>
      </section>
      <LoginForm />
    </div>
  </main>
}
