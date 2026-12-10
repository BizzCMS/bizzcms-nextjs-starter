# Changelog

## [Unreleased]

### Added
- First version: home page with the latest posts, paginated blog, post and page templates, featured images and Media library images, SEO title and description, canonical links, social tags, light and dark mode, 404 page. Static export (`out/`), reads only published content from BizzCMS with an API key at build time. "Deploy with Vercel" and "Deploy to Netlify" buttons; the Netlify button asks for the BizzCMS settings and creates a build hook named BizzCMS. GitHub Pages workflow (on push, by hand and on the `bizzcms` event from the BizzCMS Webhooks plugin), links work in a sub-folder (`BASE_PATH`).
