import { notFound } from 'next/navigation'
import { Hero, Prose, itemMetadata } from '@/components/Article'
import { atLeastOne, getPublished, PLACEHOLDER } from '@/lib/bizzcms'

export const dynamicParams = false

// Pages from BizzCMS at /<slug>/. "blog" is taken by the blog list.
const pages = async () => (await getPublished('pages')).filter(p => p.slug !== 'blog')
const find = async (slug: string) => (await pages()).find(p => p.slug === slug)

export async function generateStaticParams() {
  return atLeastOne((await pages()).map(page => ({ slug: page.slug })), { slug: PLACEHOLDER })
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const page = await find((await params).slug)
  return page ? itemMetadata(page, `/${page.slug}/`) : {}
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const page = await find((await params).slug)
  if (!page) notFound()
  return (
    <article className="article">
      <h1>{page.title}</h1>
      <Hero item={page} />
      <Prose html={page.content} />
    </article>
  )
}
