export const siteConfig = {
  name: 'A24',
  legalName: 'Інтернет-магазин A24',
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://a24.com.ua').replace(/\/$/, ''),
  description: 'Вітаміни, мінерали, омега-3 та спортивні добавки з доставкою Новою поштою по всій Україні. Замовляйте онлайн на A24.',
  phone: '(067) 123-45-67',
  phoneHref: 'tel:+380671234567',
  email: 'hello@a24.com.ua',
  telegram: 'https://t.me/a24_shop',
  viber: 'viber://chat?number=%2B380671234567',
  address: 'Київ, вул. Прикладна, 24',
  workingHours: 'Пн–Пт 9:00–19:00, Сб 10:00–16:00',
  ogImage: '/a24-mountains.webp',
  freeShippingFrom: 1500,
}

// Demo prices, ratings and reviews must not be published as real commerce data.
// The backend sets NEXT_PUBLIC_REAL_COMMERCE_DATA=true once the catalog comes from a real source.
export const realCommerceData = process.env.NEXT_PUBLIC_REAL_COMMERCE_DATA === 'true'

export function absoluteUrl(path = '/') {
  return `${siteConfig.url}${path.startsWith('/') ? path : `/${path}`}`
}
