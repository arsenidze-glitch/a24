import type { MetadataRoute } from 'next'
import { absoluteUrl } from '@/lib/site'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/checkout', '/cart', '/login', '/*?*q=', '/*?*sort=', '/*?*brand=', '/*?*form=', '/*?*min=', '/*?*max=', '/*?*stock=', '/*?*sale='] }],
    sitemap: absoluteUrl('/sitemap.xml'),
  }
}
