import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Hero, Prose, itemMetadata } from '@/components/Article'
import { atLeastOne, formatDate, getPublished, PLACEHOLDER } from '@/lib/bizzcms'

export const dynamicParams = false

const find = async (slug: string) => (await getPublished('posts')).find(p => p.slug === slug)

export async function generateStaticParams() {
  return atLeastOne((await getPublished('posts')).map(post => ({ slug: post.slug })), { slug: PLACEHOLDER })
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const post = await find((await params).slug)
  return post ? itemMetadata(post, `/blog/${post.slug}/`) : {}
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const post = await find((await params).slug)
  if (!post) notFound()
  return (
    <article className="article">
      <header>
        <p className="meta">
          <time dateTime={post.createdAt.toISOString()}>{formatDate(post.createdAt)}</time>
          {post.author && <span> · {post.author}</span>}
        </p>
        <h1>{post.title}</h1>
      </header>
      <Hero item={post} />
      <Prose html={post.content} />
      <p className="more"><Link href="/blog/">← All posts</Link></p>
    </article>
  )
}
