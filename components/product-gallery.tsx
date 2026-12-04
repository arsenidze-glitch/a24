'use client'

import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { productGalleryPhotos, type Product } from '@/lib/catalog'
import { ProductPhoto } from './product-card'

export function ProductGallery({ product }: { product: Product }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const swipeStart = useRef<number | null>(null)
  const [index, setIndex] = useState(0)
  const photos = productGalleryPhotos(product)
  const count = photos.length + 1
  const photo = photos[index - 1]
  const mainAlt = `${product.name}, ${product.unit} — фото упаковки`
  const move = (delta: number) => setIndex(current => (current + delta + count) % count)
  const slide = (position: number, eager = false) => position === 0
    ? <ProductPhoto product={product} alt={mainAlt} eager={eager} size={600} />
    : <img className="product-photo" src={photos[position - 1].src} alt={photos[position - 1].alt} width={600} height={600} decoding="async" />

  return <>
    <button ref={trigger} type="button" className="product-gallery-trigger" aria-label={`Відкрити збільшену галерею: ${product.name}`} aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
      {slide(index, true)}
      <span className="product-gallery-hint" aria-hidden="true"><Maximize2 size={16} /> Збільшити</span>
    </button>
    <div className="product-gallery-thumbnails" role="group" aria-label="Мініатюри фото товару">
      {Array.from({ length: count }, (_, position) => <button key={position} type="button" className="product-gallery-thumbnail" aria-label={`Фото ${position + 1}: ${position ? photos[position - 1].alt : mainAlt}`} aria-pressed={index === position} onClick={() => setIndex(position)}>
        {position === 0 ? <ProductPhoto product={product} size={72} /> : <img src={photos[position - 1].src} alt="" width={72} height={72} loading="lazy" decoding="async" />}
      </button>)}
    </div>
    <dialog ref={dialog} className="product-gallery-dialog" aria-labelledby="gallery-title" onClose={() => trigger.current?.focus({ preventScroll: true })} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }} onKeyDown={event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        move(event.key === 'ArrowLeft' ? -1 : 1)
      }
    }}>
      <div className="product-gallery-content">
        <header className="product-gallery-header">
          <h2 id="gallery-title">{product.name}</h2>
          <button type="button" className="icon-button" aria-label="Закрити галерею" onClick={() => dialog.current?.close()}><X size={22} /></button>
        </header>
        <div className="product-gallery-stage" onPointerDown={event => { swipeStart.current = event.clientX }} onPointerUp={event => {
          if (swipeStart.current === null) return
          const distance = event.clientX - swipeStart.current
          swipeStart.current = null
          if (Math.abs(distance) > 40) move(distance > 0 ? -1 : 1)
        }}>
          <button type="button" className="icon-button gallery-arrow is-prev" aria-label="Попереднє фото" onClick={() => move(-1)}><ChevronLeft size={22} /></button>
          {slide(index)}
          <button type="button" className="icon-button gallery-arrow is-next" aria-label="Наступне фото" onClick={() => move(1)}><ChevronRight size={22} /></button>
        </div>
        <p className="gallery-counter" aria-live="polite">Фото {index + 1} з {count}</p>
        <div className="product-gallery-thumbnails is-dialog" role="group" aria-label="Мініатюри в галереї">
          {Array.from({ length: count }, (_, position) => <button key={position} type="button" className="product-gallery-thumbnail" aria-label={`Показати фото ${position + 1}`} aria-pressed={index === position} onClick={() => setIndex(position)}>
            {position === 0 ? <ProductPhoto product={product} size={72} /> : <img src={photos[position - 1].src} alt="" width={72} height={72} loading="lazy" />}
          </button>)}
        </div>
      </div>
    </dialog>
  </>
}
