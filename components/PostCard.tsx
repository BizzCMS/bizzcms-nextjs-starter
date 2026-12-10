import Link from 'next/link'
import { formatDate, type Item } from '@/lib/bizzcms'

export default function PostCard({ post }: { post: Item }) {
  const href = `/blog/${post.slug}/`
  return (
    <article className="card">
      {post.featuredImage && (
        <Link href={href} className="card-image" tabIndex={-1} aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={post.featuredImage} alt="" loading="lazy" decoding="async" width={1200} height={630} />
        </Link>
      )}
      <div className="card-body">
        <p className="meta">
          <time dateTime={post.createdAt.toISOString()}>{formatDate(post.createdAt)}</time>
          {post.section && <span> · {post.section.charAt(0).toUpperCase() + post.section.slice(1)}</span>}
        </p>
        <h2><Link href={href}>{post.title}</Link></h2>
        {post.excerpt && <p>{post.excerpt}</p>}
      </div>
    </article>
  )
}
