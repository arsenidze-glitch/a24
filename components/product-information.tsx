import Link from 'next/link'
import { Info } from 'lucide-react'
import { getBrand, getCategory, productVariants, type Product } from '@/lib/catalog'

const usage: Record<Product['form'], string> = {
  Капсули: 'Приймайте по 1 капсулі на день під час їжі, запиваючи склянкою води, або згідно з рекомендацією фахівця.',
  Таблетки: 'Приймайте по 1–2 таблетки на день під час їжі, не розжовуючи.',
  Порошок: 'Розмішайте одну мірну ложку в 250–300 мл води або молока за допомогою шейкера.',
  Аксесуар: 'Перед першим використанням промийте теплою водою. Не рекомендовано для гарячих напоїв понад 60 °C.',
  Набір: 'Приймайте кожен продукт набору згідно з інструкцією на його упаковці.',
}

const categoryPoints: Record<string, string[]> = {
  vitamins: ['Точне дозування в кожній капсулі', 'Без штучних барвників і ароматизаторів', 'Зручна форма для щоденного прийому', 'Виготовлено за стандартами GMP'],
  minerals: ['Вказано вміст саме елементарного мінералу', 'Органічна або хелатна форма сполуки', 'Без глютену та лактози', 'Виготовлено за стандартами GMP'],
  omega: ['Вміст EPA та DHA зазначено на етикетці', 'Молекулярна дистиляція олії', 'Захисна упаковка від світла', 'Без рибного післясмаку'],
  sport: ['Підходить для тренувань у залі та вдома', 'Склад без зайвих наповнювачів', 'Кілька варіантів фасування', 'Зручно брати з собою'],
  beauty: ['Для щоденної рутини догляду', 'Чисте маркування складу', 'Без штучних барвників', 'Вистачає на курс'],
  wellness: ['Підходить для щоденної рутини', 'Стандартизований склад', 'Без глютену та ГМО', 'Виготовлено за стандартами GMP'],
}

export function ProductInformation({ product }: { product: Product }) {
  const brand = getBrand(product.brand)
  const category = getCategory(product.category)
  const variants = productVariants(product)
  const specs = [
    ['Бренд', brand?.name],
    ['Країна бренду', brand?.country],
    ['Категорія', category?.name],
    ['Форма випуску', product.form],
    [product.variantName ?? 'Фасування', variants.map(variant => variant.label).join(', ')],
    ['Дозування', product.strength],
    ['Активний компонент', product.ingredient],
    ['Термін придатності', product.form === 'Аксесуар' ? 'Не обмежений' : '24 місяці'],
    ['Артикул', product.id.toUpperCase()],
  ].filter((spec): spec is [string, string] => Boolean(spec[1]))

  return <section id="description" className="section product-section" aria-labelledby="description-title">
    <header className="section-header"><h2 id="description-title">Опис і характеристики</h2></header>
    <div className="product-article">
      <aside className="product-facts" aria-labelledby="specs-title">
        <h3 id="specs-title">Характеристики</h3>
        <dl>{specs.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{term === 'Бренд' && brand ? <Link href={`/brands/${brand.slug}`}>{value}</Link> : value}</dd></div>)}</dl>
      </aside>
      <div className="product-article-body">
        <p className="product-description">{product.description}</p>
        <h3>Переваги</h3>
        <ul>{(categoryPoints[product.category] ?? categoryPoints.wellness).map(point => <li key={point}>{point}</li>)}</ul>
        <h3>Склад</h3>
        <p><strong>Активний компонент:</strong> {product.ingredient}. Дозування в одній порції — {product.strength}. Повний перелік допоміжних речовин та алергенів наведено на упаковці; перед покупкою звіряйте його з етикеткою конкретної партії.</p>
        <h3>Спосіб застосування</h3>
        <p>{usage[product.form]} Не перевищуйте рекомендовану добову дозу.</p>
        {variants.length > 1 && <>
          <h3>Як обрати {product.variantName?.toLocaleLowerCase('uk') ?? 'варіант'}</h3>
          <p>Товар доступний у кількох варіантах: {variants.map(variant => variant.label).join(', ')}. Ціна залежить від обраного варіанта — більша упаковка зазвичай вигідніша в перерахунку на порцію.</p>
        </>}
        <h3>Умови зберігання</h3>
        <p>Зберігайте в сухому, захищеному від світла місці за температури до 25 °C, у недоступному для дітей місці. Після відкриття щільно закривайте упаковку.</p>
        <p className="product-note"><Info size={18} aria-hidden="true" /> Харчова добавка не є лікарським засобом і не замінює повноцінного раціону. Перед застосуванням рекомендуємо проконсультуватися з лікарем.</p>
      </div>
    </div>
  </section>
}
