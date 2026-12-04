import { Star } from 'lucide-react'

export function Stars({ value, size = 16, label }: { value: number; size?: number; label?: string }) {
  return <span className="stars" role="img" aria-label={label ?? `Оцінка ${value.toLocaleString('uk-UA')} з 5`} style={{ '--stars-fill': `${(value / 5) * 100}%` } as React.CSSProperties}>
    <span className="stars-base" aria-hidden="true">{Array.from({ length: 5 }, (_, index) => <Star key={index} size={size} />)}</span>
    <span className="stars-fill" aria-hidden="true">{Array.from({ length: 5 }, (_, index) => <Star key={index} size={size} />)}</span>
  </span>
}
