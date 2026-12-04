export type Review = { id: string; name: string; date: string; rating: number; text: string; demo: boolean }

const authors = ['Олена К.', 'Андрій П.', 'Марія Г.', 'Ігор С.', 'Наталія В.', 'Олександр М.', 'Ірина Д.', 'Тарас Б.', 'Юлія Р.', 'Дмитро Л.', 'Світлана Ч.', 'Богдан Ф.', 'Катерина О.', 'Василь Н.', 'Оксана Т.', 'Роман Ж.']

const texts: [number, string][] = [
  [5, 'Замовляла вперше, посилка прийшла у відділення Нової пошти наступного дня. Упаковка ціла, термін придатності ще майже два роки.'],
  [5, 'Беру вже втретє. Капсули невеликі, ковтати зручно, запаху немає. Ціна нижча, ніж в аптеці поруч.'],
  [4, 'Товар відповідає опису, склад на етикетці збігається з тим, що вказано на сайті. Мінус зірка за те, що коробка трохи пом’ялася в дорозі.'],
  [5, 'Менеджер зателефонував за 10 хвилин після замовлення, уточнив відділення. Все чітко й швидко, дякую!'],
  [5, 'Зручно, що можна обрати більшу упаковку — виходить вигідніше. Відправили в день замовлення.'],
  [4, 'Якість хороша, але хотілося б, щоб у кошику одразу показували вартість доставки до поштомата.'],
  [5, 'Порадила подруга. Сподобалось, що на сторінці товару є всі характеристики й форма сполуки — легко порівняти з іншими.'],
  [3, 'Сам продукт нормальний, але чекав відправлення два дні через вихідні. В іншому без претензій.'],
  [5, 'Замовляю для всієї родини. Оплата при отриманні дуже зручна, все акуратно запаковано.'],
  [5, 'Дата виробництва свіжа, кришка з контролем першого відкриття. Буду замовляти ще.'],
  [4, 'Гарний вибір брендів. Одну позицію не було в наявності, але менеджер запропонував аналог.'],
  [5, 'Ціна приємно здивувала, тим паче з акцією. Доставка кур’єром прямо до дверей.'],
  [5, 'Вже не перша банка. Етикетка українською, інструкція зрозуміла.'],
  [4, 'Все добре, тільки кольори упаковки на фото трохи яскравіші, ніж наживо.'],
]

function hash(value: string) {
  let result = 2166136261
  for (const char of value) result = Math.imul(result ^ char.charCodeAt(0), 16777619)
  return result >>> 0
}

const reviewCounts: Record<string, number> = { 'omega-3': 14, 'immunity-set': 0, 'vitamin-d3': 11, 'whey-protein': 9 }
const baseDate = Date.UTC(2026, 10, 30)

export function getProductReviews(productId: string): Review[] {
  const seed = hash(productId)
  const count = reviewCounts[productId] ?? 2 + (seed % 8)
  let daysAgo = seed % 5
  return Array.from({ length: count }, (_, index) => {
    const [rating, text] = texts[(seed + index * 5) % texts.length]
    daysAgo += 3 + ((seed >> (index % 16)) % 11)
    return {
      id: `${productId}-${index}`,
      name: authors[(seed + index * 3) % authors.length],
      date: new Date(baseDate - daysAgo * 86400000).toISOString().slice(0, 10),
      rating,
      text,
      demo: true,
    }
  })
}

export function ratingSummary(reviews: { rating: number }[]) {
  const count = reviews.length
  const average = count ? Math.round((reviews.reduce((sum, review) => sum + review.rating, 0) / count) * 10) / 10 : 0
  return { count, average }
}

export function productRating(productId: string) {
  return ratingSummary(getProductReviews(productId))
}

export function reviewWord(count: number) {
  const mod10 = count % 10
  const mod100 = count % 100
  if (mod10 === 1 && mod100 !== 11) return 'відгук'
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'відгуки'
  return 'відгуків'
}
