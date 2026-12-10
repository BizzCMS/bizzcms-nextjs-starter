// Reads published content from BizzCMS while the site is built.
// Needs BIZZCMS_URL and BIZZCMS_API_KEY (see .env.example). The key is sent only from the build, never to visitors.

export interface Item {
  id: string
  title: string
  slug: string
  status: string
  collection: string
  createdAt: Date
  updatedAt: Date
  content: string
  excerpt: string
  featuredImage: string | null
  featuredImageAlt: string
  author: string | null
  section: string | null
  seoTitle: string | null
  seoDescription: string | null
  data: Record<string, unknown>
}

interface ApiItem {
  id: string
  title?: string
  slug?: string
  status?: string
  collectionId?: string
  created_at?: number
  updated_at?: number
  data?: Record<string, unknown>
}

// .env locally; the host's environment variables on Vercel, Netlify and others.
const env = (name: string): string => String(process.env[name] ?? '').trim()

/** The site name for the header and titles (SITE_NAME). */
export const siteName = (): string => env('SITE_NAME') || 'My website'

function settings() {
  const url = env('BIZZCMS_URL').replace(/\/+$/, '')
  const key = env('BIZZCMS_API_KEY')
  if (!url || !key) {
    throw new Error('BizzCMS is not connected: set BIZZCMS_URL and BIZZCMS_API_KEY (locally in .env, on your host in its environment variables). See README.md.')
  }
  return { url, key }
}

/** The CMS address, for links to images and files. */
export const cmsUrl = (): string => settings().url

/** Image and file paths from the Media library (/files/…) as full addresses on your CMS. */
export function absolute(path: string | null | undefined): string | null {
  if (!path) return null
  if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:')) return path
  return `${cmsUrl()}${path.startsWith('/') ? '' : '/'}${path}`
}

/** Rich text from the editor: images and file links from the Media library point to the CMS. */
export function fixHtml(html: string): string {
  const base = cmsUrl()
  return html.replace(/(\s(?:src|href|poster)=["'])(\/files\/[^"']*)/gi, (_m, attr: string, path: string) => `${attr}${base}${path}`)
}

const text = (v: unknown): string => (typeof v === 'string' ? v : '')
const stripTags = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim()

function toItem(raw: ApiItem, collection: string): Item {
  const d = raw.data ?? {}
  const content = text(d.content)
  const excerpt = text(d.excerpt) || (stripTags(content).slice(0, 180).replace(/\s+\S*$/, '') + (stripTags(content).length > 180 ? '…' : ''))
  return {
    id: raw.id,
    title: raw.title || text(d.title) || 'Untitled',
    slug: raw.slug || text(d.slug) || raw.id,
    status: raw.status || text(d.status),
    collection: raw.collectionId || collection,
    createdAt: new Date(raw.created_at ?? Date.now()),
    updatedAt: new Date(raw.updated_at ?? raw.created_at ?? Date.now()),
    content: fixHtml(content),
    excerpt,
    featuredImage: absolute(text(d.featuredImage) || null),
    featuredImageAlt: text(d.featuredImageAlt),
    author: text(d.authorName) || null,
    section: text(d.section) || null,
    seoTitle: text(d.seoTitle) || null,
    seoDescription: text(d.seoDescription) || null,
    data: d
  }
}

const cache = new Map<string, Promise<Item[]>>()

/** Every published item of a collection (pages, posts or your own), newest first. Fetched once per build. */
export function getPublished(collection: string): Promise<Item[]> {
  if (!cache.has(collection)) cache.set(collection, fetchAll(collection))
  return cache.get(collection)!
}

async function fetchAll(collection: string): Promise<Item[]> {
  const { url, key } = settings()
  const pageSize = 100
  const items: Item[] = []
  for (let offset = 0; ; offset += pageSize) {
    const res = await fetch(`${url}/api/collections/${encodeURIComponent(collection)}/content?status=published&limit=${pageSize}&offset=${offset}`, {
      headers: { 'x-api-key': key, accept: 'application/json' }
    })
    if (res.status === 401 || res.status === 403) throw new Error(`BizzCMS refused the API key (${res.status}). Create a new key under Admin › Plugins › API Keys.`)
    if (res.status === 404) throw new Error(`BizzCMS has no collection "${collection}".`)
    if (!res.ok) throw new Error(`BizzCMS answered ${res.status} for ${collection}.`)
    const json = await res.json() as { data?: ApiItem[] }
    const batch = json.data ?? []
    // The status filter is applied by the API; checked again so a draft can never end up on the public site.
    items.push(...batch.filter(i => (i.status ?? i.data?.status) === 'published').map(i => toItem(i, collection)))
    if (batch.length < pageSize) break
  }
  return items.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
}

export const formatDate = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

/** Posts per page on /blog/. */
export const PAGE_SIZE = 12

/** This website's address, for canonical links: SITE_URL, else what Netlify or Vercel set. */
export function siteUrl(): string {
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
  return (env('SITE_URL') || env('URL') || (vercel ? `https://${vercel}` : '') || 'http://localhost:3000').replace(/\/+$/, '')
}

/** A static export must build at least one page per route. With nothing to show (a new site without posts),
 *  one placeholder is built and answers "Page not found"; nothing links to it. */
export const PLACEHOLDER = '_none'
export const atLeastOne = <T extends Record<string, string>>(params: T[], placeholder: T): T[] => (params.length ? params : [placeholder])
