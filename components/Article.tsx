import type { Item } from '@/lib/bizzcms'

/** The text from the BizzCMS editor. It is your own content, so it is shown as HTML. */
export function Prose({ html }: { html: string }) {
  return <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
}

export function Hero({ item }: { item: Item }) {
  if (!item.featuredImage) return null
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="hero" src={item.featuredImage} alt={item.featuredImageAlt} width={1200} height={630} />
}

/** Title, description and share tags for a post or page. */
export function itemMetadata(item: Item, path: string) {
  const description = item.seoDescription || item.excerpt
  return {
    title: item.seoTitle || item.title,
    description,
    alternates: { canonical: path },
    openGraph: { title: item.seoTitle || item.title, description, images: item.featuredImage ? [item.featuredImage] : undefined },
    twitter: { card: item.featuredImage ? 'summary_large_image' as const : 'summary' as const }
  }
}
