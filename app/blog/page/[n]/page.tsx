import BlogList from '@/components/BlogList'
import { notFound } from 'next/navigation'
import { atLeastOne, getPublished, PAGE_SIZE, PLACEHOLDER } from '@/lib/bizzcms'

export const dynamicParams = false

// Page 1 is /blog/; pages 2 and on are built here.
export async function generateStaticParams() {
  const last = Math.ceil((await getPublished('posts')).length / PAGE_SIZE)
  return atLeastOne(Array.from({ length: Math.max(0, last - 1) }, (_, i) => ({ n: String(i + 2) })), { n: PLACEHOLDER })
}

export async function generateMetadata({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params
  if (n === PLACEHOLDER) return {}
  return { title: `Blog, page ${n}`, description: 'All posts', alternates: { canonical: `/blog/page/${n}/` }, robots: { index: false } }
}

export default async function BlogPage({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params
  if (n === PLACEHOLDER) notFound()
  return <BlogList page={Number(n)} />
}
