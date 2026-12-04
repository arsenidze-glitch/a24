import { Storefront } from '@/components/storefront'
import { JsonLd } from '@/components/json-ld'
import { graph, pageMetadata, webPageJsonLd } from '@/lib/seo'
import { siteConfig } from '@/lib/site'

const title = 'A24 — вітаміни та добавки з доставкою по Україні'

export const metadata = { ...pageMetadata({ title, description: siteConfig.description, path: '/' }), title: { absolute: title } }

export default function Page() {
  return <>
    <JsonLd data={graph(webPageJsonLd({ name: title, description: siteConfig.description, path: '/' }))} />
    <Storefront />
  </>
}
