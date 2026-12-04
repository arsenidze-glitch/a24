import { CirclePlus, Dumbbell, FlaskConical, Heart, Leaf, Sparkles } from 'lucide-react'

export const categories = [
  { slug: 'vitamins', name: 'Вітаміни', icon: CirclePlus, title: 'Вітаміни — купити в Україні', description: 'Вітаміни D3, C, групи B та мультивітамінні комплекси в капсулах і таблетках. Порівнюйте дозування, форму та розмір упаковки.' },
  { slug: 'minerals', name: 'Мінерали', icon: FlaskConical, title: 'Мінерали — магній, цинк, залізо, селен', description: 'Магній, цинк, селен, залізо та кальцій у різних формах. Обирайте за формою сполуки, дозуванням і кількістю капсул.' },
  { slug: 'omega', name: 'Омега та жири', icon: Heart, title: 'Омега-3 та жирні кислоти', description: 'Риб’ячий жир, олія криля, омега-3 з водоростей і лляна олія. Звертайте увагу на вміст EPA та DHA в порції.' },
  { slug: 'sport', name: 'Спорт', icon: Dumbbell, title: 'Спортивне харчування та добавки', description: 'Протеїн, креатин, BCAA, L-карнітин і аксесуари для тренувань з доставкою по Україні.' },
  { slug: 'beauty', name: 'Краса', icon: Sparkles, title: 'Добавки для краси — колаген, біотин', description: 'Колаген, біотин і гіалуронова кислота для щоденної рутини догляду.' },
  { slug: 'wellness', name: 'Здоров’я', icon: Leaf, title: 'Добавки для щоденного здоров’я', description: 'Пробіотики, адаптогени, коензим Q10 та набори для щоденної рутини.' },
]

export const brands = [
  { slug: 'daily-grove', name: 'Daily Grove', country: 'Нідерланди', description: 'Daily Grove випускає монодобавки та комплекси вітамінів у капсулах. Бренд робить ставку на прості формули з невеликою кількістю допоміжних речовин і чітким маркуванням дозувань.' },
  { slug: 'mineral-field', name: 'Mineral Field', country: 'Німеччина', description: 'Mineral Field спеціалізується на мінеральних добавках у хелатних та органічних формах: гліцинатах, піколінатах і бісгліцинатах. На етикетці завжди вказано вміст елементарного мінералу.' },
  { slug: 'green-tide', name: 'Green Tide', country: 'Норвегія', description: 'Green Tide — норвезький виробник омега-3: риб’ячого жиру, олії криля та омега з мікроводоростей. Для кожної партії публікує вміст EPA та DHA.' },
  { slug: 'kinetic-form', name: 'Kinetic Form', country: 'Польща', description: 'Kinetic Form виробляє спортивне харчування: протеїни, амінокислоти, креатин і аксесуари для тренувань. Продукти мають кілька смаків та розмірів упаковки.' },
  { slug: 'bloom-root', name: 'Bloom Root', country: 'Франція', description: 'Bloom Root створює добавки для щоденного догляду та балансу: колаген, біотин, пробіотики та харчові волокна.' },
  { slug: 'carpathian-herbs', name: 'Carpathian Herbs', country: 'Україна', description: 'Український бренд Carpathian Herbs працює з рослинними екстрактами та адаптогенами. Виробництво розташоване на Закарпатті.' },
]

export type Variant = { id: string; label: string; price: number; oldPrice?: number; inStock?: boolean }

export type Product = {
  id: string
  name: string
  brand: string
  category: string
  collections: string[]
  groups: ('Хіти' | 'Новинки')[]
  form: 'Капсули' | 'Таблетки' | 'Порошок' | 'Аксесуар' | 'Набір'
  unit: string
  strength: string
  ingredient: string
  description: string
  price: number
  oldPrice?: number
  inStock: boolean
  variantName?: string
  variants?: Variant[]
  image?: string
  gallery?: string
  addedAt: string
}

export const products: Product[] = [
  { id: 'omega-3', name: 'Омега-3 1000 мг', brand: 'green-tide', category: 'omega', collections: ['wellness'], groups: ['Хіти'], form: 'Капсули', unit: '60 капсул', strength: '1000 мг', ingredient: 'Риб’ячий жир (EPA 180 мг, DHA 120 мг)', description: 'Омега-3 з риб’ячого жиру глибоководних риб у м’яких желатинових капсулах. Одна капсула містить 1000 мг олії, з них 180 мг EPA та 120 мг DHA.', price: 649, inStock: true, variantName: 'Фасування', variants: [{ id: '30', label: '30 капсул', price: 399 }, { id: '60', label: '60 капсул', price: 649, oldPrice: 749 }, { id: '90', label: '90 капсул', price: 899 }, { id: '180', label: '180 капсул', price: 1590, inStock: false }], image: '0% 0%', gallery: 'Золотисті м’які капсули на керамічній тарілці', addedAt: '2026-03-02' },
  { id: 'vitamin-d3', name: 'Вітамін D3', brand: 'daily-grove', category: 'vitamins', collections: ['wellness'], groups: ['Хіти'], form: 'Капсули', unit: '90 капсул', strength: '2000 МО', ingredient: 'Холекальциферол в оливковій олії', description: 'Вітамін D3 (холекальциферол) у м’яких капсулах на основі оливкової олії. Доступний у двох дозуваннях — 2000 МО та 5000 МО.', price: 399, inStock: true, variantName: 'Дозування', variants: [{ id: '2000', label: '2000 МО · 90 капс.', price: 399 }, { id: '5000', label: '5000 МО · 60 капс.', price: 459 }], image: '100% 0%', gallery: 'Зелена гілочка й керамічна тарілка в сонячному світлі', addedAt: '2026-02-10' },
  { id: 'magnesium-glycinate', name: 'Магній гліцинат', brand: 'mineral-field', category: 'minerals', collections: ['sport'], groups: ['Хіти', 'Новинки'], form: 'Капсули', unit: '60 капсул', strength: '200 мг', ingredient: 'Магнію бісгліцинат', description: 'Магній у формі бісгліцинату — хелатної сполуки з амінокислотою гліцином. В одній капсулі 200 мг елементарного магнію.', price: 579, inStock: true, variantName: 'Фасування', variants: [{ id: '60', label: '60 капсул', price: 579 }, { id: '120', label: '120 капсул', price: 999, oldPrice: 1158 }], image: '0% 100%', gallery: 'Дві світлі капсули на сіро-зеленій тарілці', addedAt: '2026-10-14' },
  { id: 'vitamin-c', name: 'Вітамін C 500 мг', brand: 'daily-grove', category: 'vitamins', collections: ['beauty'], groups: ['Хіти'], form: 'Капсули', unit: '60 капсул', strength: '500 мг', ingredient: 'Аскорбінова кислота, біофлавоноїди цитрусових', description: 'Вітамін C у формі аскорбінової кислоти з біофлавоноїдами цитрусових. Рослинні капсули без барвників.', price: 429, inStock: true, variantName: 'Фасування', variants: [{ id: '60', label: '60 капсул', price: 429 }, { id: '120', label: '120 капсул', price: 749 }], image: '100% 100%', gallery: 'Половинка апельсина та скибочка на світлому тлі', addedAt: '2026-01-20' },
  { id: 'b12', name: 'Вітамін B12 метилкобаламін', brand: 'daily-grove', category: 'vitamins', collections: [], groups: ['Новинки'], form: 'Капсули', unit: '60 капсул', strength: '500 мкг', ingredient: 'Метилкобаламін', description: 'Вітамін B12 в активній формі метилкобаламіну. Окрема позиція для тих, хто порівнює монодобавку B12 з комплексом вітамінів групи B.', price: 389, inStock: true, gallery: 'Дві рожеві капсули на бузковій таці', addedAt: '2026-11-02' },
  { id: 'b-complex', name: 'B-комплекс', brand: 'daily-grove', category: 'vitamins', collections: [], groups: [], form: 'Капсули', unit: '90 капсул', strength: '8 вітамінів', ingredient: 'Вітаміни B1, B2, B3, B5, B6, B7, B9 і B12', description: 'Капсульний комплекс із вісьмома вітамінами групи B. На відміну від монодобавок, поєднує кілька компонентів в одній формулі.', price: 469, oldPrice: 549, inStock: true, gallery: 'Три золотисті капсули на бежевій таці', addedAt: '2026-04-11' },
  { id: 'multivitamin', name: 'Мультивітаміни Daily', brand: 'daily-grove', category: 'vitamins', collections: ['wellness'], groups: ['Хіти'], form: 'Таблетки', unit: '60 таблеток', strength: '23 компоненти', ingredient: '13 вітамінів і 10 мінералів', description: 'Щоденний комплекс із 13 вітамінів і 10 мінералів у таблетках. Дві формули — жіноча з підвищеним вмістом заліза та фолату і чоловіча з цинком та селеном.', price: 549, inStock: true, variantName: 'Формула', variants: [{ id: 'women', label: 'Жіноча', price: 549 }, { id: 'men', label: 'Чоловіча', price: 549 }], addedAt: '2026-05-05' },
  { id: 'vitamin-d3-k2', name: 'Вітамін D3 + K2', brand: 'daily-grove', category: 'vitamins', collections: [], groups: ['Новинки'], form: 'Капсули', unit: '60 капсул', strength: '2000 МО + 100 мкг', ingredient: 'Холекальциферол, менахінон-7 (K2 MK-7)', description: 'Поєднання вітаміну D3 та вітаміну K2 у формі MK-7 в одній м’якій капсулі.', price: 519, oldPrice: 599, inStock: true, addedAt: '2026-11-18' },
  { id: 'zinc', name: 'Цинк піколінат', brand: 'mineral-field', category: 'minerals', collections: [], groups: [], form: 'Капсули', unit: '60 капсул', strength: '15 мг', ingredient: 'Цинку піколінат', description: 'Цинк у формі піколінату в упаковці на 60 капсул. На етикетці зазначено масу саме елементарного цинку.', price: 279, oldPrice: 319, inStock: true, gallery: 'Дві світлі капсули на сіро-блакитній таці', addedAt: '2026-03-21' },
  { id: 'selenium', name: 'Селен', brand: 'mineral-field', category: 'minerals', collections: [], groups: [], form: 'Капсули', unit: '90 капсул', strength: '100 мкг', ingredient: 'L-селенометіонін', description: 'Капсули із селеном у формі L-селенометіоніну. Кількість компонента вказано в мікрограмах.', price: 379, inStock: false, gallery: 'Цілі та розламаний бразильські горіхи', addedAt: '2026-02-28' },
  { id: 'iron', name: 'Залізо бісгліцинат', brand: 'mineral-field', category: 'minerals', collections: [], groups: ['Новинки'], form: 'Капсули', unit: '60 капсул', strength: '25 мг', ingredient: 'Заліза бісгліцинат, вітамін C', description: 'Залізо у формі бісгліцинату разом із вітаміном C. Хелатна форма, яку часто обирають замість сульфату заліза.', price: 349, inStock: true, addedAt: '2026-10-30' },
  { id: 'calcium-magnesium', name: 'Кальцій + Магній + D3', brand: 'mineral-field', category: 'minerals', collections: [], groups: [], form: 'Таблетки', unit: '90 таблеток', strength: '1000 / 400 мг', ingredient: 'Кальцію цитрат, магнію оксид, холекальциферол', description: 'Комплекс кальцію, магнію та вітаміну D3 у таблетках. Добова порція — дві таблетки.', price: 489, inStock: true, addedAt: '2026-06-12' },
  { id: 'algal-omega', name: 'Омега-3 з водоростей', brand: 'green-tide', category: 'omega', collections: [], groups: ['Новинки'], form: 'Капсули', unit: '60 капсул', strength: '250 мг DHA', ingredient: 'Олія мікроводоростей Schizochytrium', description: 'Рослинна омега-3 на основі олії мікроводоростей. Для порівняння з іншими омега-добавками звертайте увагу на вміст DHA, а не лише на загальну масу олії.', price: 799, inStock: true, gallery: 'Крапля бурштинової олії в зеленій ложці поруч із м’якими капсулами', addedAt: '2026-09-15' },
  { id: 'krill-oil', name: 'Олія криля', brand: 'green-tide', category: 'omega', collections: [], groups: ['Хіти'], form: 'Капсули', unit: '60 капсул', strength: '500 мг', ingredient: 'Олія антарктичного криля, астаксантин', description: 'Олія антарктичного криля: омега-3 у формі фосфоліпідів із природним астаксантином.', price: 1190, oldPrice: 1390, inStock: true, addedAt: '2026-07-07' },
  { id: 'flax-oil', name: 'Лляна олія', brand: 'green-tide', category: 'omega', collections: [], groups: [], form: 'Капсули', unit: '90 капсул', strength: '1000 мг', ingredient: 'Олія насіння льону, джерело ALA', description: 'Лляна олія холодного віджиму в капсулах. Її основна омега-3 жирна кислота — ALA; це не те саме, що DHA або EPA.', price: 429, inStock: true, gallery: 'Насіння льону в мисочці та олія в скляній чашці', addedAt: '2026-01-08' },
  { id: 'whey-protein', name: 'Сироватковий протеїн', brand: 'kinetic-form', category: 'sport', collections: [], groups: ['Хіти'], form: 'Порошок', unit: '900 г', strength: '24 г білка / порція', ingredient: 'Концентрат сироваткового білка', description: 'Сироватковий протеїн із 24 г білка в порції 30 г. Добре розчиняється у воді чи молоці, доступний у трьох смаках і двох розмірах банки.', price: 1290, inStock: true, variantName: 'Смак і вага', variants: [{ id: 'choco-900', label: 'Шоколад · 900 г', price: 1290 }, { id: 'vanilla-900', label: 'Ваніль · 900 г', price: 1290 }, { id: 'straw-900', label: 'Полуниця · 900 г', price: 1290, inStock: false }, { id: 'choco-2000', label: 'Шоколад · 2 кг', price: 2490, oldPrice: 2790 }], addedAt: '2026-04-02' },
  { id: 'creatine', name: 'Креатин моногідрат', brand: 'kinetic-form', category: 'sport', collections: [], groups: [], form: 'Капсули', unit: '120 капсул', strength: '750 мг', ingredient: 'Креатин моногідрат', description: 'Креатин моногідрат у капсулах. Порівнюючи з порошковим форматом, враховуйте масу компонента на капсулу та кількість капсул в упаковці.', price: 689, inStock: true, variantName: 'Фасування', variants: [{ id: '120', label: '120 капсул', price: 689 }, { id: '240', label: '240 капсул', price: 1190 }], gallery: 'Дві світлі капсули та чайна ложка на бежевій таці', addedAt: '2026-05-19' },
  { id: 'bcaa', name: 'BCAA 2:1:1', brand: 'kinetic-form', category: 'sport', collections: [], groups: ['Новинки'], form: 'Порошок', unit: '300 г', strength: '5 г / порція', ingredient: 'L-лейцин, L-ізолейцин, L-валін', description: 'Амінокислоти з розгалуженим ланцюгом у співвідношенні 2:1:1. Порошок легко розчиняється у воді.', price: 749, inStock: true, variantName: 'Смак', variants: [{ id: 'lemon', label: 'Лимон', price: 749 }, { id: 'watermelon', label: 'Кавун', price: 749 }, { id: 'neutral', label: 'Без смаку', price: 699, inStock: false }], addedAt: '2026-11-10' },
  { id: 'l-carnitine', name: 'L-карнітин', brand: 'kinetic-form', category: 'sport', collections: [], groups: [], form: 'Капсули', unit: '60 капсул', strength: '500 мг', ingredient: 'L-карнітину тартрат', description: 'L-карнітин у капсульному форматі. Не потребує відмірювання порошку; кількість компонента зазначено на упаковці.', price: 459, oldPrice: 529, inStock: true, gallery: 'Дві білі капсули на зеленій таці', addedAt: '2026-03-30' },
  { id: 'shaker', name: 'Шейкер A24 700 мл', brand: 'kinetic-form', category: 'sport', collections: [], groups: [], form: 'Аксесуар', unit: '700 мл', strength: 'Сітка-змішувач', ingredient: 'Поліпропілен без BPA', description: 'Шейкер з вбудованою сіткою для змішування протеїну та амінокислот. Герметична кришка із засувкою, шкала об’єму на корпусі.', price: 249, inStock: true, variantName: 'Колір', variants: [{ id: 'navy', label: 'Темно-синій', price: 249 }, { id: 'orange', label: 'Помаранчевий', price: 249 }, { id: 'white', label: 'Білий', price: 229, oldPrice: 249 }], addedAt: '2026-08-08' },
  { id: 'collagen', name: 'Колаген морський', brand: 'bloom-root', category: 'beauty', collections: [], groups: ['Хіти'], form: 'Порошок', unit: '300 г', strength: '10 г / порція', ingredient: 'Гідролізований морський колаген, вітамін C', description: 'Гідролізований морський колаген типу I з вітаміном C. Доступний як порошок для розчинення або в капсулах.', price: 890, inStock: true, variantName: 'Форма випуску', variants: [{ id: 'powder', label: 'Порошок 300 г', price: 890 }, { id: 'caps', label: '120 капсул', price: 790 }], addedAt: '2026-06-25' },
  { id: 'biotin', name: 'Біотин 1000 мкг', brand: 'bloom-root', category: 'beauty', collections: [], groups: [], form: 'Капсули', unit: '90 капсул', strength: '1000 мкг', ingredient: 'Біотин (вітамін B7)', description: 'Біотин у капсулах. Цей компонент також позначають як вітамін B7, зокрема на етикетках B-комплексів.', price: 299, oldPrice: 359, inStock: true, gallery: 'Дві рожеві капсули на світлій круглій тарілці', addedAt: '2026-02-17' },
  { id: 'hyaluronic-acid', name: 'Гіалуронова кислота', brand: 'bloom-root', category: 'beauty', collections: [], groups: ['Новинки'], form: 'Капсули', unit: '60 капсул', strength: '120 мг', ingredient: 'Натрію гіалуронат', description: 'Гіалуронова кислота в капсулах. Це харчова добавка, а не косметичний засіб для зовнішнього нанесення.', price: 619, inStock: true, gallery: 'Краплі води на прозорій скляній тарілці', addedAt: '2026-10-01' },
  { id: 'inulin', name: 'Інулін цикорію', brand: 'bloom-root', category: 'wellness', collections: [], groups: [], form: 'Капсули', unit: '90 капсул', strength: '500 мг', ingredient: 'Інулін із кореня цикорію', description: 'Харчове волокно з кореня цикорію в капсулах. Інулін не містить живих бактеріальних культур.', price: 449, inStock: true, gallery: 'Корінь цикорію із зеленим листям', addedAt: '2026-01-29' },
  { id: 'probiotic', name: 'Пробіотичний комплекс', brand: 'bloom-root', category: 'wellness', collections: [], groups: ['Новинки'], form: 'Капсули', unit: '30 капсул', strength: '5 млрд КУО', ingredient: '8 штамів лакто- та біфідобактерій', description: 'Капсули з вісьмома штамами бактеріальних культур. Кількість живих мікроорганізмів позначено в КУО; умови зберігання перевіряйте на етикетці.', price: 599, inStock: true, variantName: 'Фасування', variants: [{ id: '30', label: '30 капсул', price: 599 }, { id: '60', label: '60 капсул', price: 1049 }], gallery: 'Дві світлі капсули на м’ятній тарілці', addedAt: '2026-09-28' },
  { id: 'ashwagandha', name: 'Ашваганда KSM-66', brand: 'carpathian-herbs', category: 'wellness', collections: [], groups: ['Хіти'], form: 'Капсули', unit: '60 капсул', strength: '600 мг', ingredient: 'Екстракт кореня ашваганди KSM-66', description: 'Стандартизований екстракт кореня ашваганди KSM-66 у рослинних капсулах.', price: 589, oldPrice: 690, inStock: true, addedAt: '2026-07-21' },
  { id: 'coenzyme-q10', name: 'Коензим Q10', brand: 'carpathian-herbs', category: 'wellness', collections: [], groups: [], form: 'Капсули', unit: '60 капсул', strength: '100 мг', ingredient: 'Убіхінон', description: 'Коензим Q10 у формі убіхінону в м’яких капсулах з олією.', price: 699, inStock: true, addedAt: '2026-05-30' },
  { id: 'immunity-set', name: 'Набір «Сезон»', brand: 'daily-grove', category: 'wellness', collections: ['vitamins'], groups: ['Новинки'], form: 'Набір', unit: '2–3 упаковки', strength: 'D3 + C (+ цинк)', ingredient: 'Вітамін D3, вітамін C, цинк піколінат', description: 'Набір із популярних позицій каталогу у фірмовій коробці. Базова комплектація — вітамін D3 і вітамін C, розширена — ще й цинк.', price: 690, inStock: true, variantName: 'Комплектація', variants: [{ id: 'basic', label: 'Базова: D3 + C', price: 690, oldPrice: 828 }, { id: 'plus', label: 'Розширена: D3 + C + цинк', price: 899, oldPrice: 1107 }], addedAt: '2026-11-25' },
]

export function getProduct(id: string) {
  return products.find(product => product.id === id)
}

export function getCategory(slug: string) {
  return categories.find(category => category.slug === slug)
}

export function getBrand(slug: string) {
  return brands.find(brand => brand.slug === slug)
}

export function productVariants(product: Product): Variant[] {
  return product.variants ?? [{ id: 'base', label: product.unit, price: product.price, oldPrice: product.oldPrice, inStock: product.inStock }]
}

export function defaultVariant(product: Product) {
  const variants = productVariants(product)
  return variants.find(variant => variant.inStock !== false) ?? variants[0]
}

export function variantInStock(product: Product, variant: Variant) {
  return product.inStock && variant.inStock !== false
}

export function priceRange(product: Product) {
  const prices = productVariants(product).map(variant => variant.price)
  return { min: Math.min(...prices), max: Math.max(...prices) }
}

export function isOnSale(product: Product) {
  return productVariants(product).some(variant => variant.oldPrice && variant.oldPrice > variant.price)
}

export function isAvailable(product: Product) {
  return product.inStock && productVariants(product).some(variant => variant.inStock !== false)
}

export function discountPercent(price: number, oldPrice?: number) {
  return oldPrice && oldPrice > price ? Math.round((1 - price / oldPrice) * 100) : 0
}

export function belongsToCategory(product: Product, slug: string) {
  return product.category === slug || product.collections.includes(slug)
}

export function productImage(product: Product) {
  return product.image ? '/vitaflux-products.webp' : `/product-${product.id}.webp`
}

const categoryPhotoAlt: Record<string, string> = {
  vitamins: 'Капсули вітамінів на світлому тлі',
  minerals: 'Мінеральні добавки крупним планом',
  omega: 'Золотисті капсули омега-3',
  sport: 'Спортивні добавки та шейкер',
  beauty: 'Добавки для краси на світлому тлі',
  wellness: 'Добавки для щоденної рутини',
}

export function productGalleryPhotos(product: Product) {
  const photos: { src: string; alt: string }[] = []
  if (product.gallery) photos.push({ src: `/gallery/${product.id}.webp`, alt: product.gallery })
  for (const slug of [product.category, ...product.collections, 'wellness', 'vitamins']) {
    if (photos.length >= 3) break
    const src = `/a24-${slug}.webp`
    if (!photos.some(photo => photo.src === src)) photos.push({ src, alt: categoryPhotoAlt[slug] })
  }
  return photos
}

export function details(product: Product) {
  return `${product.unit} · ${product.strength}`
}

export function money(value: number) {
  return `${value.toLocaleString('uk-UA')} ₴`
}
