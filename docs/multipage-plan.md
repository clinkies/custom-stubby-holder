# Multi-page expansion
Approved: continue proposed structure with Astro, repository-managed blog, 5 products, 6 posts, independent inquiry page; preserve contacts and pricing qualifications. No invented factory history or specs beyond supplied categories. Defer factory about page and use-case pages pending real factory information.
- [x] Build shared layout/navigation/footer and direct inquiry links.
- [x] Add product index and five product detail routes.
- [x] Add six substantive Markdown articles and blog index.
- [x] Reuse existing form at /quote/ and preserve homepage hero form.
- [x] Generate sitemap, robots and canonical metadata using current deployment base.
- [x] Verify build, local route links and required contacts; publish built static pages on existing branch.
Architecture: Astro generates pages into work-build; publish script copies output into repository root for existing branch-based Pages deployment (OAuth lacks workflow scope). Markdown stays in content/blog. Home source stays in site/home.html. Keep stable URLs.

Current contact update (2026-12-24): submission forms and FormSubmit have been removed at the user’s request. Direct email and WhatsApp are primary; a fixed bottom-right contact dock appears on every page. Earlier form implementation details above are historical.
