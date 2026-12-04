import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import type { Crumb } from '@/lib/seo'

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return <nav className="breadcrumbs" aria-label="Хлібні крихти">
    <ol>
      {items.map((item, index) => <li key={item.path}>
        {index > 0 && <ChevronRight size={14} aria-hidden="true" />}
        {index === items.length - 1 ? <span aria-current="page">{item.name}</span> : <Link href={item.path}>{item.name}</Link>}
      </li>)}
    </ol>
  </nav>
}
