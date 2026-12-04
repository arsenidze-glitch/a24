import type { Metadata } from 'next'
import { getBrand, getCategory, isAvailable, productGalleryPhotos, productImage, productVariants, variantInStock, type Product } from './catalog'
import type { Review } from './reviews'
import { ratingSummary } from './reviews'
import { absoluteUrl, realCommerceData, siteConfig } from './site'

type PageMeta = { title: string; description: string; path: string; image?: string; noindex?: boolean; type?: 'website' | 'article' }

export function pageMetadata({ title, description, path, image = siteConfig.ogImage, noindex, type = 'website' }: PageMeta): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: { type, url: path, title, description, siteName: siteConfig.name, locale: 'uk_UA', images: [{ url: image, alt: title }] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}

export type Crumb = { name: string; path: string }

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({ '@type': 'ListItem', position: index + 1, name: crumb.name, item: absoluteUrl(crumb.path) })),
  }
}

export function organizationJsonLd() {
  return {
    '@type': 'Organization',
    '@id': absoluteUrl('/#organization'),
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    logo: absoluteUrl('/vitaflux-icon.svg'),
    email: siteConfig.email,
    sameAs: [siteConfig.telegram],
    contactPoint: [{ '@type': 'ContactPoint', telephone: siteConfig.phoneHref.replace('tel:', ''), contactType: 'customer service', areaServed: 'UA', availableLanguage: ['uk'] }],
  }
}

export function websiteJsonLd() {
  return {
    '@type': 'WebSite',
    '@id': absoluteUrl('/#website'),
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: 'uk-UA',
    publisher: { '@id': absoluteUrl('/#organization') },
    potentialAction: { '@type': 'SearchAction', target: { '@type': 'EntryPoint', urlTemplate: `${absoluteUrl('/catalog')}?q={search_term_string}` }, 'query-input': 'required name=search_term_string' },
  }
}

export function webPageJsonLd({ name, description, path, type = 'WebPage' }: { name: string; description: string; path: string; type?: string }) {
  return { '@type': type, '@id': absoluteUrl(path), url: absoluteUrl(path), name, description, inLanguage: 'uk-UA', isPartOf: { '@id': absoluteUrl('/#website') } }
}

export function itemListJsonLd(items: Product[], offset = 0) {
  return {
    '@type': 'ItemList',
    numberOfItems: items.length,
    itemListElement: items.map((product, index) => ({ '@type': 'ListItem', position: offset + index + 1, url: absoluteUrl(`/product/${product.id}`), name: product.name })),
  }
}

export function productJsonLd(product: Product, reviews: Review[]) {
  const brand = getBrand(product.brand)
  const category = getCategory(product.category)
  const url = absoluteUrl(`/product/${product.id}`)
  const data: Record<string, unknown> = {
    '@type': 'Product',
    '@id': `${url}#product`,
    name: product.name,
    description: product.description,
    sku: product.id.toUpperCase(),
    url,
    category: category?.name,
    image: [productImage(product), ...productGalleryPhotos(product).map(photo => photo.src)].map(src => absoluteUrl(src)),
    brand: brand ? { '@type': 'Brand', name: brand.name } : undefined,
  }
  if (!realCommerceData) return data
  const variants = productVariants(product)
  data.offers = variants.map(variant => ({
    '@type': 'Offer',
    sku: `${product.id.toUpperCase()}-${variant.id.toUpperCase()}`,
    name: `${product.name}, ${variant.label}`,
    price: variant.price.toFixed(2),
    priceCurrency: 'UAH',
    availability: variantInStock(product, variant) && isAvailable(product) ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    itemCondition: 'https://schema.org/NewCondition',
    url,
    seller: { '@id': absoluteUrl('/#organization') },
  }))
  const realReviews = reviews.filter(review => !review.demo)
  const summary = ratingSummary(realReviews)
  if (summary.count) {
    data.aggregateRating = { '@type': 'AggregateRating', ratingValue: summary.average, reviewCount: summary.count, bestRating: 5, worstRating: 1 }
    data.review = realReviews.slice(0, 10).map(review => ({ '@type': 'Review', author: { '@type': 'Person', name: review.name }, datePublished: review.date, reviewBody: review.text, reviewRating: { '@type': 'Rating', ratingValue: review.rating, bestRating: 5 } }))
  }
  return data
}

export function graph(...nodes: Record<string, unknown>[]) {
  return { '@context': 'https://schema.org', '@graph': nodes }
}
