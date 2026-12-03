import { CirclePlus, Dumbbell, FlaskConical, Heart, Leaf, Sparkles } from 'lucide-react'

export const categories = [
  { slug: 'vitamins', name: 'Вітаміни', icon: CirclePlus, description: 'Вітамінні добавки в різних дозуваннях. Порівняйте склад і розмір упаковки перед вибором.' },
  { slug: 'minerals', name: 'Мінерали', icon: FlaskConical, description: 'Мінеральні добавки для щоденної рутини. Знайдіть потрібну форму та дозування.' },
  { slug: 'omega', name: 'Омега та жири', icon: Heart, description: 'Добавки з жирними кислотами. Перевірте склад і джерело на етикетці.' },
  { slug: 'sport', name: 'Спорт', icon: Dumbbell, description: 'Добірка добавок для тих, хто веде активний спосіб життя.' },
  { slug: 'beauty', name: 'Краса', icon: Sparkles, description: 'Добавки для щоденної рутини догляду.' },
  { slug: 'wellness', name: 'Здоров’я', icon: Leaf, description: 'Популярні добавки в різних форматах і дозуваннях.' },
]

type Product = {
  id: string
  name: string
  capsules: number
  strength: string
  price: number
  category: string
  image?: string
  groups: string[]
  collections: string[]
  description: string
  ingredient?: string
  photos?: { src: string; alt: string }[]
  variants?: { id: string; capsules: number; price: number; demo?: boolean }[]
}

export const products: Product[] = [
  { id: 'omega-3', name: 'Омега-3', capsules: 60, strength: '1000 мг', price: 649, category: 'omega', image: '0% 0%', variants: [{ id: '30', capsules: 30, price: 399, demo: true }, { id: '90', capsules: 90, price: 899, demo: true }], groups: ['Хіти', 'Акції'], collections: ['wellness'], description: 'Омега-3 у капсулах. Упаковка містить 60 капсул; інформацію про джерело та вміст окремих жирних кислот перевіряйте за маркуванням.' },
  { id: 'vitamin-d3', name: 'Вітамін D3', capsules: 90, strength: '2000 МО', price: 399, category: 'vitamins', image: '100% 0%', groups: ['Хіти'], collections: ['wellness'], description: 'Вітамін D3 у капсулах із заявленим дозуванням 2000 МО. В упаковці 90 капсул.' },
  { id: 'magnesium-glycinate', name: 'Магній гліцинат', capsules: 60, strength: '200 мг', price: 579, category: 'minerals', image: '0% 100%', groups: ['Хіти', 'Новинки'], collections: ['sport'], description: 'Магній у формі гліцинату в упаковці на 60 капсул. Точний вміст елементарного магнію наведено на етикетці виробника.' },
  { id: 'vitamin-c', name: 'Вітамін C', capsules: 60, strength: '500 мг', price: 429, category: 'vitamins', image: '100% 100%', groups: ['Хіти', 'Новинки'], collections: ['beauty'], description: 'Вітамін C у капсулах із заявленим дозуванням 500 мг. В упаковці 60 капсул.' },
  { id: 'b12', name: 'Вітамін B12', capsules: 60, strength: '500 мкг', price: 389, category: 'vitamins', groups: ['Новинки'], collections: [], ingredient: 'Метилкобаламін', description: 'Вітамін B12 у формі метилкобаламіну. Окрема позиція для тих, хто порівнює монодобавку B12 з комплексом вітамінів групи B.' },
  { id: 'b-complex', name: 'B-комплекс', capsules: 90, strength: '8 вітамінів', price: 469, category: 'vitamins', groups: [], collections: [], ingredient: 'Вітаміни B1, B2, B3, B5, B6, B7, B9 і B12', description: 'Капсульний комплекс із вісьмома вітамінами групи B. На відміну від монодобавок, поєднує кілька компонентів в одній формулі.' },
  { id: 'zinc', name: 'Цинк піколінат', capsules: 60, strength: '15 мг', price: 319, category: 'minerals', groups: ['Акції'], collections: [], ingredient: 'Цинк у формі піколінату', description: 'Цинк у формі піколінату в упаковці на 60 капсул. Перевіряйте, чи вказано на етикетці масу самого цинку або його сполуки.' },
  { id: 'selenium', name: 'Селен', capsules: 90, strength: '100 мкг', price: 379, category: 'minerals', groups: [], collections: [], ingredient: 'L-селенометіонін', description: 'Капсули із селеном у формі L-селенометіоніну. Кількість компонента вказано в мікрограмах.' },
  { id: 'algal-omega', name: 'Омега-3 з водоростей', capsules: 60, strength: '250 мг DHA', price: 799, category: 'omega', groups: ['Новинки'], collections: [], ingredient: 'Олія мікроводоростей, джерело DHA', description: 'Омега-3 на основі олії мікроводоростей. Для порівняння з іншими омега-добавками звертайте увагу на вміст DHA, а не лише на загальну масу олії.' },
  { id: 'flax-oil', name: 'Лляна олія', capsules: 90, strength: '1000 мг', price: 429, category: 'omega', groups: [], collections: [], ingredient: 'Олія насіння льону, джерело ALA', description: 'Лляна олія в капсулах. Її основна омега-3 жирна кислота — ALA; це не те саме, що DHA або EPA.' },
  { id: 'l-carnitine', name: 'L-карнітин', capsules: 60, strength: '500 мг', price: 529, category: 'sport', groups: ['Новинки'], collections: [], ingredient: 'L-карнітин', description: 'L-карнітин у капсульному форматі. Не потребує відмірювання порошку; кількість компонента зазначено на упаковці.' },
  { id: 'creatine', name: 'Креатин моногідрат', capsules: 120, strength: '750 мг', price: 689, category: 'sport', groups: [], collections: [], ingredient: 'Креатин моногідрат', description: 'Креатин моногідрат у капсулах. Порівнюючи з порошковим форматом, враховуйте масу компонента на капсулу та кількість капсул в упаковці.' },
  { id: 'biotin', name: 'Біотин', capsules: 90, strength: '1000 мкг', price: 359, category: 'beauty', groups: ['Акції'], collections: [], ingredient: 'Біотин (вітамін B7)', description: 'Біотин у капсулах. Цей компонент також позначають як вітамін B7, зокрема на етикетках B-комплексів.' },
  { id: 'hyaluronic-acid', name: 'Гіалуронова кислота', capsules: 60, strength: '120 мг', price: 619, category: 'beauty', groups: ['Новинки'], collections: [], ingredient: 'Гіалуронова кислота', description: 'Гіалуронова кислота в капсулах. Це харчова добавка, а не косметичний засіб для зовнішнього нанесення.' },
  { id: 'inulin', name: 'Інулін цикорію', capsules: 90, strength: '500 мг', price: 449, category: 'wellness', groups: [], collections: [], ingredient: 'Інулін із кореня цикорію', description: 'Харчове волокно з кореня цикорію в капсулах. Інулін не містить живих бактеріальних культур.' },
  { id: 'probiotic', name: 'Пробіотичний комплекс', capsules: 30, strength: '5 млрд КУО', price: 599, category: 'wellness', groups: ['Новинки'], collections: [], ingredient: 'Лакто- та біфідобактерії', description: 'Капсули з бактеріальними культурами. Кількість живих мікроорганізмів позначено в КУО; умови зберігання перевіряйте на етикетці.' },
]

export type { Product }

const galleryIllustrations: Partial<Record<string, string>> = {
  'omega-3': 'Золотисті м’які капсули на керамічній тарілці',
  'vitamin-d3': 'Зелена гілочка й керамічна тарілка в сонячному світлі',
  'magnesium-glycinate': 'Дві світлі капсули на сіро-зеленій тарілці',
  'vitamin-c': 'Половинка апельсина та скибочка на світлому тлі',
  b12: 'Дві рожеві капсули на бузковій таці',
  'b-complex': 'Три золотисті капсули на бежевій таці',
  zinc: 'Дві світлі капсули на сіро-блакитній таці',
  selenium: 'Цілі та розламаний бразильські горіхи',
  'algal-omega': 'Крапля бурштинової олії в зеленій ложці поруч із м’якими капсулами',
  'flax-oil': 'Насіння льону в мисочці та олія в скляній чашці',
  'l-carnitine': 'Дві білі капсули на зеленій таці',
  creatine: 'Дві світлі капсули та чайна ложка на бежевій таці',
  biotin: 'Дві рожеві капсули на світлій круглій тарілці',
  'hyaluronic-acid': 'Краплі води на прозорій скляній тарілці',
  inulin: 'Корінь цикорію із зеленим листям',
  probiotic: 'Дві світлі капсули на м’ятній тарілці',
}

export function productGalleryPhotos(product: Product) {
  const illustration = galleryIllustrations[product.id]
  return [
    ...(product.photos ?? []),
    ...(illustration ? [{ src: `/gallery/${product.id}.webp`, alt: illustration, illustrative: true }] : []),
  ]
}

export function productPacks(product: Product) {
  const base = { id: product.id, capsules: product.capsules, price: product.price, demo: false }
  return [base, ...(product.variants ?? []).map(pack => ({ ...pack, id: `${product.id}:${pack.id}`, demo: pack.demo ?? false }))].sort((a, b) => a.capsules - b.capsules)
}

export function belongsToCategory(product: Product, slug: string) {
  return product.category === slug || product.collections.includes(slug)
}

export function details(product: Product) {
  return `${product.capsules} капсул · ${product.strength}`
}

export function money(value: number) {
  return `${value.toLocaleString('uk-UA')} ₴`
}
