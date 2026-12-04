import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Mail, MapPin, Phone } from 'lucide-react'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { ContactButtons } from '@/components/contact-buttons'
import { JsonLd } from '@/components/json-ld'
import { getInfoPage, infoPages } from '@/lib/pages'
import { breadcrumbJsonLd, graph, pageMetadata, webPageJsonLd, type Crumb } from '@/lib/seo'
import { siteConfig } from '@/lib/site'

type Props = { params: Promise<{ page: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return infoPages.map(({ slug }) => ({ page: slug }))
}

export async function generateMetadata({ params }: Props) {
  const page = getInfoPage((await params).page)
  return page ? pageMetadata({ title: page.title, description: page.description, path: `/${page.slug}`, type: 'article' }) : {}
}

export default async function InfoPage({ params }: Props) {
  const page = getInfoPage((await params).page)
  if (!page) notFound()
  const path = `/${page.slug}`
  const crumbs: Crumb[] = [{ name: 'Головна', path: '/' }, { name: page.title, path }]
  const schemaType = page.slug === 'about' ? 'AboutPage' : page.slug === 'contacts' ? 'ContactPage' : 'WebPage'

  return <main id="main" className="shell route-main">
    <JsonLd data={graph(webPageJsonLd({ name: page.title, description: page.description, path, type: schemaType }), breadcrumbJsonLd(crumbs))} />
    <Breadcrumbs items={crumbs} />
    <div className="info-layout">
      <article className="info-article">
        <header><h1>{page.title}</h1><p className="info-lead">{page.lead}</p></header>
        {page.sections.map(section => <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs?.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          {section.list && <ul>{section.list.map(item => <li key={item}>{item}</li>)}</ul>}
        </section>)}
      </article>
      <aside className="info-aside" aria-label="Інформаційні сторінки">
        <nav className="shop-panel info-nav" aria-label="Покупцям">
          <h2>Покупцям</h2>
          <ul>{infoPages.map(item => <li key={item.slug}><Link href={`/${item.slug}`} aria-current={item.slug === page.slug ? 'page' : undefined}>{item.title}</Link></li>)}</ul>
        </nav>
        <div className="shop-panel info-contact">
          <h2>Потрібна допомога?</h2>
          <p><Phone size={16} aria-hidden="true" /> <a href={siteConfig.phoneHref}>{siteConfig.phone}</a></p>
          <p><Mail size={16} aria-hidden="true" /> <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></p>
          <p><MapPin size={16} aria-hidden="true" /> {siteConfig.address}</p>
          <ContactButtons />
        </div>
      </aside>
    </div>
  </main>
}
