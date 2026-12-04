'use client'

import { useState, type FormEvent } from 'react'
import { ChevronLeft, ChevronRight, MessageSquare, Star } from 'lucide-react'
import { ratingSummary, reviewWord, type Review } from '@/lib/reviews'
import { Stars } from './stars'

const PAGE_SIZE = 5
const dateFormat = new Intl.DateTimeFormat('uk-UA', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

function ReviewForm({ onSubmit }: { onSubmit: (review: Review) => void }) {
  const [rating, setRating] = useState(0)
  const [hover, setHover] = useState(0)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const text = String(data.get('text') ?? '').trim()
    if (!rating) return setError('Оберіть оцінку від 1 до 5 зірок.')
    setError('')
    onSubmit({ id: `new-${Date.now()}`, name, text, rating, date: new Date().toISOString().slice(0, 10), demo: true })
    event.currentTarget.reset()
    setRating(0)
    setSent(true)
  }

  return <form className="review-form" onSubmit={submit} aria-labelledby="review-form-title">
    <h3 id="review-form-title">Залишити відгук</h3>
    <fieldset className="rating-input">
      <legend>Ваша оцінка</legend>
      <div onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map(value => <label key={value} onMouseEnter={() => setHover(value)} className={(hover || rating) >= value ? 'is-active' : undefined}>
          <input type="radio" name="rating" value={value} checked={rating === value} onChange={() => { setRating(value); setError('') }} className="sr-only" />
          <Star size={28} aria-hidden="true" /><span className="sr-only">{value} з 5</span>
        </label>)}
      </div>
    </fieldset>
    <label className="shop-field">Ім’я<input name="name" required maxLength={60} autoComplete="given-name" placeholder="Як до вас звертатися" /></label>
    <label className="shop-field">Відгук<textarea name="text" required minLength={10} maxLength={1000} rows={4} placeholder="Що сподобалося, а що ні?" /></label>
    <p className="form-message" role="alert">{error || (sent ? 'Дякуємо! Ваш відгук додано до списку.' : '')}</p>
    <button type="submit" className="primary-action">Надіслати відгук</button>
  </form>
}

export function ProductReviews({ initialReviews }: { initialReviews: Review[] }) {
  const [reviews, setReviews] = useState(initialReviews)
  const [page, setPage] = useState(1)
  const summary = ratingSummary(reviews)
  const pages = Math.max(1, Math.ceil(reviews.length / PAGE_SIZE))
  const current = Math.min(page, pages)
  const visible = reviews.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE)
  const goTo = (value: number) => {
    setPage(value)
    document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return <section id="reviews" className="section product-section" aria-labelledby="reviews-title">
    <header className="section-header"><h2 id="reviews-title">Відгуки покупців <span className="heading-count">{summary.count}</span></h2></header>
    <div className="reviews-layout">
      <div className="reviews-aside">
        <div className="review-summary">
          {summary.count ? <>
            <p className="review-average">{summary.average.toLocaleString('uk-UA')}<span>/5</span></p>
            <Stars value={summary.average} size={20} />
            <p>{summary.count} {reviewWord(summary.count)}</p>
            <ul className="rating-bars" aria-label="Розподіл оцінок">
              {[5, 4, 3, 2, 1].map(value => {
                const total = reviews.filter(review => review.rating === value).length
                return <li key={value}><span>{value} <Star size={12} aria-hidden="true" /></span><span className="rating-bar"><span style={{ width: `${(total / summary.count) * 100}%` }} /></span><span>{total}</span></li>
              })}
            </ul>
          </> : <p className="review-empty"><MessageSquare size={20} aria-hidden="true" /> Відгуків ще немає. Будьте першим!</p>}
        </div>
        <ReviewForm onSubmit={review => { setReviews(list => [review, ...list]); setPage(1) }} />
      </div>
      <div className="reviews-main">
        {visible.length > 0 && <ol className="review-list">
          {visible.map(review => <li key={review.id}>
            <article className="review-card">
              <header>
                <span className="review-avatar" aria-hidden="true">{review.name.charAt(0)}</span>
                <div><h3>{review.name}</h3><time dateTime={review.date}>{dateFormat.format(new Date(review.date))}</time></div>
                <Stars value={review.rating} size={15} />
              </header>
              <p>{review.text}</p>
            </article>
          </li>)}
        </ol>}
        {pages > 1 && <nav className="pagination" aria-label="Сторінки відгуків">
          <button type="button" className="icon-button" aria-label="Попередня сторінка відгуків" disabled={current === 1} onClick={() => goTo(current - 1)}><ChevronLeft size={18} /></button>
          {Array.from({ length: pages }, (_, index) => <button key={index} type="button" className="icon-button" aria-current={current === index + 1 ? 'page' : undefined} aria-label={`Сторінка ${index + 1}`} onClick={() => goTo(index + 1)}>{index + 1}</button>)}
          <button type="button" className="icon-button" aria-label="Наступна сторінка відгуків" disabled={current === pages} onClick={() => goTo(current + 1)}><ChevronRight size={18} /></button>
        </nav>}
      </div>
    </div>
  </section>
}
