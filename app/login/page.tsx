import Link from 'next/link'
import { ArrowRight, Leaf, LockKeyhole, UserRound } from 'lucide-react'

export const metadata = { title: 'Вхід до кабінету — A24' }

export default function LoginPage() {
  return <main id="main" className="shell route-main">
    <nav className="breadcrumbs" aria-label="Хлібні крихти"><Link href="/">Головна</Link><span aria-hidden="true">/</span><span aria-current="page">Вхід</span></nav>
    <div className="login-grid">
      <section className="login-brand"><Leaf size={39} strokeWidth={1.5} /><div><p className="section-kicker">ОСОБИСТИЙ КАБІНЕТ</p><h1>Ваш простір щоденної турботи.</h1><p>Особистий кабінет — місце для ваших замовлень і контактних даних після підключення облікових записів.</p></div></section>
      <section className="shop-panel login-panel" aria-labelledby="login-heading"><span className="category-icon"><UserRound size={22} /></span><h2 id="login-heading">Вхід до кабінету</h2><p>У цій версії облікові записи не підключені. Вводити пошту або пароль не потрібно.</p><div className="login-note"><LockKeyhole size={20} /> Вхід і реєстрація поки недоступні.</div><Link className="primary-action" href="/catalog">Продовжити без входу <ArrowRight size={18} /></Link></section>
    </div>
  </main>
}
