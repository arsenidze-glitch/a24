import { notFound } from 'next/navigation'
import { CatalogView } from '@/components/catalog-view'
import { categories } from '@/lib/catalog'

type Props = { params: Promise<{ category?: string[] }>; searchParams: Promise<{ q?: string | string[]; offer?: string | string[] }> }

export async function generateMetadata({ params }: Props) {
  const { category } = await params
  const entry = categories.find(item => item.slug === category?.[0])
  return { title: `${entry?.name ?? 'Каталог'} — A24`, description: entry?.description ?? 'Каталог вітамінів, мінералів і добавок A24.' }
}

export default async function CatalogPage({ params, searchParams }: Props) {
  const [{ category }, { q, offer }] = await Promise.all([params, searchParams])
  const slug = category?.[0]
  if (category && (category.length !== 1 || !categories.some(item => item.slug === slug))) notFound()
  const query = typeof q === 'string' ? q.slice(0, 100) : ''
  return <CatalogView key={JSON.stringify([slug, query, offer === '1'])} slug={slug} initialQuery={query} initialOffer={offer === '1'} />
}
