import { brands, categories } from './catalog'

export const popularBrands = brands

export const footerMenu = [
  {
    title: 'Покупцям',
    links: [
      { label: 'Оплата і доставка', href: '/delivery' },
      { label: 'Обмін і повернення', href: '/returns' },
      { label: 'Особистий кабінет', href: '/login' },
      { label: 'Кошик', href: '/checkout' },
    ],
  },
  {
    title: 'Каталог',
    links: [...categories.map(category => ({ label: category.name, href: `/catalog/${category.slug}` })), { label: 'Акції', href: '/catalog?sale=1' }],
  },
  {
    title: 'A24',
    links: [
      { label: 'Про магазин', href: '/about' },
      { label: 'Бренди', href: '/brands' },
      { label: 'Контакти', href: '/contacts' },
      { label: 'Політика конфіденційності', href: '/privacy' },
    ],
  },
]

export const utilityLinks = [
  { label: 'Про магазин', href: '/about' },
  { label: 'Оплата і доставка', href: '/delivery' },
  { label: 'Контакти', href: '/contacts' },
]
