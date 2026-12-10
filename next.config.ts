// Static site: every page is built from BizzCMS content at build time (`out/`).
// A BizzCMS webhook (Admin › Plugins › Webhooks) calls your host's build hook, so the site rebuilds after each publish.
import type { NextConfig } from 'next'

const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  // Images come from your BizzCMS Media library as they are; a static site has no image server.
  images: { unoptimized: true },
  // For a site in a sub-folder (for example GitHub Pages project sites: /<repo>).
  basePath: process.env.BASE_PATH || undefined
}

export default config
