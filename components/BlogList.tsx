import Link from 'next/link'
import PostCard from '@/components/PostCard'
import { getPublished, PAGE_SIZE } from '@/lib/bizzcms'

const pageHref = (n: number) => (n <= 1 ? '/blog/' : `/blog/page/${n}/`)

/** One page of the blog: /blog/ is page 1, /blog/page/2/ and on are the older posts. */
export default async function BlogList({ page }: { page: number }) {
  const all = await getPublished('posts')
  const last = Math.max(1, Math.ceil(all.length / PAGE_SIZE))
  const posts = all.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  return (
    <>
      <section className="intro"><h1>Blog</h1></section>
      {posts.length ? (
        <div className="grid">{posts.map(post => <PostCard key={post.id} post={post} />)}</div>
      ) : (
        <p className="empty">No posts yet.</p>
      )}
      {last > 1 && (
        <nav className="pager" aria-label="Pages">
          {page > 1 ? <Link href={pageHref(page - 1)}>← Newer</Link> : <span />}
          <span>Page {page} of {last}</span>
          {page < last ? <Link href={pageHref(page + 1)}>Older →</Link> : <span />}
        </nav>
      )}
    </>
  )
}
