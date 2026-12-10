import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'
import { getPublished, siteName, siteUrl } from '@/lib/bizzcms'

export async function generateMetadata(): Promise<Metadata> {
  const name = siteName()
  return {
    metadataBase: new URL(siteUrl()),
    title: { default: name, template: `%s | ${name}` },
    openGraph: { siteName: name }
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const name = siteName()
  const pages = (await getPublished('pages')).filter(p => p.slug !== 'blog').sort((a, b) => a.title.localeCompare(b.title))
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="wrap header-inner">
            <Link href="/" className="brand">{name}</Link>
            <nav aria-label="Main">
              <Link href="/blog/">Blog</Link>
              {pages.map(p => <Link key={p.slug} href={`/${p.slug}/`}>{p.title}</Link>)}
            </nav>
          </div>
        </header>
        <main className="wrap">{children}</main>
        <footer className="site-footer">
          <div className="wrap">© {new Date().getFullYear()} {name}</div>
        </footer>
      </body>
    </html>
  )
}
