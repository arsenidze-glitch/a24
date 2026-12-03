import Link from 'next/link'
import { ChevronLeft, ChevronRight, MessageSquare } from 'lucide-react'

const pageSize = 3
const demoComments = [
  'Чи зазначено на етикетці, скільки EPA та DHA в одній капсулі?',
  'Чи можна переглянути фото зворотного боку упаковки?',
  'Де на упаковці вказано джерело риб’ячого жиру?',
  'Чи є менша упаковка для порівняння?',
  'Де перевірити термін придатності цієї партії?',
  'Чи є в каталозі омега-3 з водоростей?',
  'Де знайти умови зберігання після відкриття?',
]

type Query = { reviews?: string | string[]; demoReviews?: string | string[] }

export function ProductReviews({ productId, query }: { productId: string; query: Query }) {
  const hasDemo = productId === 'omega-3'
  const showDemo = hasDemo && query.demoReviews === '1'
  const comments = showDemo ? demoComments : []
  const totalPages = Math.max(1, Math.ceil(comments.length / pageSize))
  const rawPage = typeof query.reviews === 'string' && /^[1-9]\d*$/.test(query.reviews) ? Number(query.reviews) : 1
  const page = Math.min(rawPage, totalPages)
  const offset = (page - 1) * pageSize
  const productPath = `/product/${productId}`
  const pageLink = (number: number) => `${productPath}?demoReviews=1${number > 1 ? `&reviews=${number}` : ''}#reviews`

  return (
    <section id="reviews" className="section product-section" aria-labelledby="reviews-title">
      <header className="section-header"><h2 id="reviews-title">Відгуки та коментарі</h2></header>
      {!showDemo ? (
        <div className="product-review-empty">
          <MessageSquare size={22} aria-hidden="true" />
          <div>
            <p><strong>Поки немає відгуків про цей товар.</strong></p>
            {hasDemo && <Link className="text-link" href={pageLink(1)}>Переглянути приклад</Link>}
          </div>
        </div>
      ) : (
        <>
          <div className="product-review-toolbar">
            <p id="demo-review-note">Демонстраційні коментарі, не відгуки покупців.</p>
            <Link className="text-link" href={`${productPath}#reviews`}>Приховати приклад</Link>
          </div>
          <ol className="product-review-list" start={offset + 1} aria-describedby="demo-review-note">
            {comments.slice(offset, offset + pageSize).map((comment, index) => (
              <li key={comment}><p><strong>Приклад {offset + index + 1}</strong></p><p>{comment}</p></li>
            ))}
          </ol>
          {totalPages > 1 && (
            <nav className="product-review-pagination" aria-label="Сторінки коментарів">
              {page > 1 && <Link href={pageLink(page - 1)} aria-label="Попередня сторінка коментарів"><ChevronLeft size={18} aria-hidden="true" /></Link>}
              <span>Сторінка {page} з {totalPages}</span>
              {page < totalPages && <Link href={pageLink(page + 1)} aria-label="Наступна сторінка коментарів"><ChevronRight size={18} aria-hidden="true" /></Link>}
            </nav>
          )}
        </>
      )}
    </section>
  )
}
