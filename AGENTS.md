
## SEO / dados estruturados
- Public business facts (FAQ, plans, contact) live in `src/lib/siteData.ts`, which must stay import-free: `vite.config.ts` reads it to inject JSON-LD into the static `index.html`. Why: crawlers and AI bots don't run the SPA, and one source keeps the page and the structured data in sync.
- When plans, prices or rules change, update `public/llms.txt` and the `lastmod` in `public/sitemap.xml` too.
