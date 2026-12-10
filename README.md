# BizzCMS Next.js starter

A fast static website built with Next.js that reads its pages and posts from [BizzCMS](https://bizzcms.com). Editors write in BizzCMS; the site is built into plain HTML and served by Vercel, Netlify, GitHub Pages or any static host. When an editor publishes, a BizzCMS webhook starts a new build.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FBizzCMS%2Fbizzcms-nextjs-starter&project-name=bizzcms-site&repository-name=bizzcms-site&env=BIZZCMS_URL,BIZZCMS_API_KEY&envDescription=Your%20BizzCMS%20address%20and%20an%20API%20key%20from%20Admin%20%E2%80%BA%20Plugins%20%E2%80%BA%20API%20Keys.&envLink=https%3A%2F%2Fgithub.com%2FBizzCMS%2Fbizzcms-nextjs-starter%23readme)
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/BizzCMS/bizzcms-nextjs-starter)

Before you click a button, create an API key in BizzCMS (step 1 below); the host asks for it.

What you get:
- Home page with the latest posts, a paginated blog (`/blog/`, older posts at `/blog/page/2/` and on), one page per post (`/blog/<slug>/`) and one per BizzCMS page (`/<slug>/`).
- Featured images, images inside posts and links to files from the BizzCMS Media library.
- SEO title and description from the BizzCMS SEO panel, canonical links, social share tags.
- Light and dark mode, readable on phones.
- Only published content: drafts never reach the site.

Prefer Astro? Use the [BizzCMS Astro starter](https://github.com/BizzCMS/bizzcms-astro-starter) (same pages and look).

## Requirements

- A BizzCMS site ([how to run one](https://github.com/BizzCMS/bizzcms)).
- Node.js 22 or newer (24 recommended).

## 1. Create an API key in BizzCMS

BizzCMS keeps its API closed; the starter reads it with a key.

1. In BizzCMS: **Admin › Plugins › API Keys › Create API key**. Name it, for example, "Website build".
2. Copy the key (it starts with `sk_`). It is shown only once.

The key is used only while the site is built, on your computer or on your host. It is never sent to visitors.

## 2. Run it on your computer

```bash
git clone https://github.com/BizzCMS/bizzcms-nextjs-starter.git my-site
cd my-site
npm install
cp .env.example .env
```

Fill in `.env`:

| Variable | What |
|---|---|
| `BIZZCMS_URL` | Your BizzCMS address, for example `https://cms.example.com` (no slash at the end) |
| `BIZZCMS_API_KEY` | The key from step 1 |
| `SITE_URL` | Optional: this website's address, for canonical links |
| `SITE_NAME` | Optional: the name in the header and page titles |

Then:

```bash
npm run dev      # http://localhost:3000
npm run build    # the finished site in out/
npm run preview  # look at the finished site
```

If the build stops with "BizzCMS is not connected" or "BizzCMS refused the API key", check the two variables above.

## 3. Put it online

The site is plain files in `out/`, so any static host works.

**With a button** (copies this starter into your own GitHub account and deploys it):
- **Deploy with Vercel** asks for `BIZZCMS_URL` and `BIZZCMS_API_KEY`. Add `SITE_NAME` later under Project › Settings › Environment Variables if you want it.
- **Deploy to Netlify** asks for `BIZZCMS_URL`, `BIZZCMS_API_KEY` and `SITE_NAME`, and creates a build hook named **BizzCMS** (Site configuration › Build & deploy › Build hooks) for step 4.

**By hand**: add the variables from the table as **environment variables** first, then:

- **Vercel**: Add New › Project › Import. Vercel recognises Next.js; keep the suggested settings.
- **Netlify**: Add new site › Import an existing project. Build settings come from `netlify.toml` (`npm run build`, folder `out`).
- **Cloudflare Pages**: Workers & Pages › Create › Pages › Connect to Git. Build command `npm run build`, output folder `out`.
- **GitHub Pages**: the workflow `.github/workflows/github-pages.yml` builds and publishes the site. In your copy of the repository:
  1. Settings › Pages › Source: **GitHub Actions**.
  2. Settings › Secrets and variables › Actions: secret `BIZZCMS_API_KEY`; on the Variables tab `BIZZCMS_URL` and, if you want, `SITE_NAME`.
  3. Actions › GitHub Pages › **Run workflow** (until `BIZZCMS_URL` is set, the workflow skips the build). The site appears at `https://<user>.github.io/<repo>/`; every link already works in that sub-folder.

## 4. Rebuild on every publish

1. On your host, create a build hook:
   - Vercel: Project › Settings › Git › Deploy Hooks
   - Netlify: Site configuration › Build & deploy › Build hooks › Add build hook (the Netlify button already made one named BizzCMS)
   - Cloudflare Pages: Settings › Builds › Deploy hooks
   - GitHub Pages: no build hook; use `https://api.github.com/repos/<user>/<repo>/dispatches` as the URL and fill in **GitHub token** in the plugin (a fine-grained token for this repository only, with Contents: Read and write; GitHub › Settings › Developer settings › Fine-grained tokens).
2. In BizzCMS: **Admin › Plugins › Webhooks**, install it, paste the build hook URL, **Save settings**, then **Send a test call**. A new build should start on your host.

From then on every save, publish or delete in BizzCMS rebuilds the site, usually within a minute. Details: [BizzCMS webhooks](https://github.com/BizzCMS/bizzcms/blob/main/docs/webhooks.md).

## Make it yours

- Look: `app/globals.css` (colours at the top), header and footer in `app/layout.tsx`, the icon in `app/icon.svg`.
- Pages: `app/`. The home page is `page.tsx`, the blog `blog/`, BizzCMS pages `[slug]/page.tsx`.
- Content: `lib/bizzcms.ts`. `getPublished('posts')` returns every published item of a collection, newest first; use your own collection names the same way. Every field from the BizzCMS editor is in `item.data`.
- Images are loaded from your BizzCMS address. Lists load them lazily; each has a fixed width and height so the page doesn't jump.
- A new site with no posts or pages still builds: Next.js needs at least one page per route in a static export, so a placeholder `_none` page is built that answers "Page not found".

## Licence

MIT
