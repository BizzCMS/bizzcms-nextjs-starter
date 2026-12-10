import BlogList from '@/components/BlogList'

export const metadata = { title: 'Blog', description: 'All posts', alternates: { canonical: '/blog/' } }

export default function Blog() {
  return <BlogList page={1} />
}
