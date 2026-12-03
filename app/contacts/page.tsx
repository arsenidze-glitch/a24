import Link from 'next/link'

export const metadata = { title: 'Контакти — A24', robots: { index: false, follow: true } }

export default function ContactsPage() {
  return (
    <main id="main" className="shell route-main">
      <section className="route-hero" aria-labelledby="contacts-title">
        <div><h1 id="contacts-title">Контакти</h1><p>Контактні дані магазину ще не опубліковані.</p></div>
      </section>
      <Link className="text-link" href="/">Повернутися на головну</Link>
    </main>
  )
}
