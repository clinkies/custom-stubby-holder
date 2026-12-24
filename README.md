# Stubby Studio — custom drink sleeve website
Astro-generated global inquiry site with a homepage, five product detail pages, product index, six Markdown blog posts, blog index and quote page.

## Development and publishing
Uses Astro 7.5.3 and Node 22.23.4+. A project-local Node 22.23.4 runtime is installed through devDependencies so npm scripts use the supported version without replacing system Node.
1. `npm ci`
2. `npm run dev` for local development (URLs use /custom-stubby-holder/).
3. `npm run build` generates Astro output and copies static deployment files to repository root.
4. `npm run check` verifies routes, links, contacts and forms.
5. Commit changed source and generated HTML, then push the `site` branch. GitHub Pages uses branch-based publishing; no workflow token required.

## Editing
- Homepage source: `site/home.html` (not generated root index.html).
- Blog posts: `content/blog/*.md`. Frontmatter requires title, description, category, image asset suffix, minutes, published (YYYY-MM-DD) and order. Add a new Markdown file and rebuild; routes and sitemap are generated automatically.
- Products: `src/data/products.js`.
- Shared layout: `src/layouts/Layout.astro`.
- Styling: `styles.css`, `editorial.css`.
- Deployment base and domain: `astro.config.mjs`; base URLs also appear in templates and publishing script. Update consistently before using a custom domain.
- Root `assets/` contains supplied product photos. Sources recorded in docs/image-sources.md.

## Quote service
Both forms POST to https://formsubmit.co/clinkies5@gmail.com. CAPTCHA remains enabled. First submission requires the mailbox owner to click the FormSubmit activation email. After activation, send a second test and verify actual receipt. Delivery has not been independently confirmed. The submit button shows immediate progress, prevents duplicate clicks, and displays slow-submission guidance after 15 seconds. FormSubmit handles verification and errors on its page and redirects to /thanks/ after successful processing; this is not proof of inbox delivery. The confirmation page is excluded from the sitemap and marked noindex. direct email and WhatsApp are independent contact options.
Email: clinkies5@gmail.com. WhatsApp: https://wa.me/8614781848245.

## Content limitations
Stubby Studio is a provisional display brand. Photos were included at the user's direction from The Cheers Co.; no independent rights verification claimed. Confirm factory material availability, image permissions and actual specifications. No invented certifications, factory history, reviews or guaranteed delivery times. Range-wide US$0.18 starting price is qualified; exact prices and shipping require a quote. Factory-about and use-case pages are deferred until real supporting details are available.

## Build dependency audit
The build succeeds and deployment consists only of static HTML/CSS/images. npm audit currently reports 5 transitive build-tool advisories (3 moderate, 2 high), through the SVG optimization dependency tree. No server or image optimization endpoint is deployed. Track upstream fixes; do not run the suggested forced downgrade automatically.
