import type { Product } from '@/lib/catalog'

export function ProductInformation({ product }: { product: Product }) {
  return (
    <section id="description" className="section product-section" aria-labelledby="description-title">
      <header className="section-header"><h2 id="description-title">Опис товару</h2></header>
      <div className="product-information">
        <div className="product-information-copy">
          <p className="product-description">{product.description}</p>
          <h3>Склад і застосування</h3>
          {product.ingredient && <p><strong>Основний компонент:</strong> {product.ingredient}</p>}
          <p>Перевіряйте повний склад, алергени та спосіб застосування на упаковці. Харчова добавка не замінює різноманітне харчування.</p>
        </div>
        <div className="product-facts">
          <h3>{product.variants?.length ? 'Характеристики базової упаковки' : 'Характеристики'}</h3>
          <dl>
            <div><dt>Формат</dt><dd>Капсули</dd></div>
            <div><dt>В упаковці</dt><dd>{product.capsules} капсул</dd></div>
            <div><dt>На етикетці</dt><dd>{product.strength}</dd></div>
            <div><dt>Артикул</dt><dd className="font-mono">{product.id.toUpperCase()}</dd></div>
          </dl>
        </div>
      </div>
    </section>
  )
}
