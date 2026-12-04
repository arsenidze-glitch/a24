import type { MetadataRoute } from 'next'
import { brands, categories, productImage, products } from '@/lib/catalog'
import { infoPages } from '@/lib/pages'
import { absoluteUrl } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    { url: absoluteUrl('/'), lastModified: now, changeFrequency: 'daily', priority: 1 },
    { url: absoluteUrl('/catalog'), lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    ...categories.map(category => ({ url: absoluteUrl(`/catalog/${category.slug}`), lastModified: now, changeFrequency: 'daily' as const, priority: 0.8 })),
    ...products.map(product => ({ url: absoluteUrl(`/product/${product.id}`), lastModified: new Date(product.addedAt), changeFrequency: 'weekly' as const, priority: 0.7, images: [absoluteUrl(productImage(product))] })),
    { url: absoluteUrl('/brands'), lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    ...brands.map(brand => ({ url: absoluteUrl(`/brands/${brand.slug}`), lastModified: now, changeFrequency: 'weekly' as const, priority: 0.6 })),
    ...infoPages.map(page => ({ url: absoluteUrl(`/${page.slug}`), lastModified: now, changeFrequency: 'monthly' as const, priority: 0.4 })),
  ]
}
