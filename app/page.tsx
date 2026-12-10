import Link from 'next/link'
import PostCard from '@/components/PostCard'
import { getPublished } from '@/lib/bizzcms'

export const metadata = { description: 'Latest posts', alternates: { canonical: '/' } }

export default async function Home() {
  const posts = (await getPublished('posts')).slice(0, 6)
  return (
    <>
      <section className="intro">
        <h1>Latest posts</h1>
        <p>Everything on this site is written in BizzCMS and built into fast static pages.</p>
      </section>
      {posts.length ? (
        <div className="grid">{posts.map(post => <PostCard key={post.id} post={post} />)}</div>
      ) : (
        <p className="empty">No posts yet. Publish one in BizzCMS and the site rebuilds.</p>
      )}
      {posts.length > 0 && <p className="more"><Link href="/blog/">All posts →</Link></p>}
    </>
  )
}
