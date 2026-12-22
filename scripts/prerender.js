/**
 * Runs after `vite build`. Puts the real page content, SEO tags, structured data
 * and a Content-Security-Policy into dist/index.html, then writes robots.txt and
 * sitemap.xml. Set SITE_URL (e.g. https://example.com) for the absolute-URL parts.
 */
import { readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { brand } from '../src/data/brand.js'
import { allProducts, categories, getCategory } from '../src/data/products.js'
import { render } from '../.prerender/entry-server.js'

const site = process.env.SITE_URL?.replace(/\/$/, '')
const dist = new URL('../dist/', import.meta.url)
const page = new URL('index.html', dist)

const escape = (text) => text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const meta = (key, name, content) => `<meta ${key}="${name}" content="${escape(content)}" />`

const organisation = {
  '@type': 'Organization',
  name: brand.name,
  alternateName: brand.fullName,
  description: brand.description,
  ...(site && { url: site, logo: `${site}/logo.svg` }),
  ...(brand.contact.email && { email: brand.contact.email }),
  ...(brand.social.some((s) => s.url) && { sameAs: brand.social.map((s) => s.url).filter(Boolean) }),
}
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    organisation,
    {
      '@type': 'ItemList',
      name: 'The Hatke range',
      itemListElement: allProducts.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Product',
          name: p.name,
          description: p.description,
          category: getCategory(p.categoryId).name,
          brand: { '@type': 'Brand', name: brand.name },
        },
      })),
    },
  ],
}

let html = await readFile(page, 'utf8')
const csp = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'", // animation libraries set inline styles
  "img-src 'self' data:",
  "font-src 'self' data:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ')

// The three latin brand fonts are needed for the first paint; fetching them early avoids a layout jump.
const fonts = (await readdir(new URL('assets/', dist))).filter((f) => /^(baloo-2-latin-wght|caprasimo-latin-400|londrina-solid-latin-900).*\.woff2$/.test(f))

const head = [
  `<meta http-equiv="Content-Security-Policy" content="${csp}" />`,
  ...fonts.map((f) => `<link rel="preload" as="font" type="font/woff2" href="/assets/${f}" crossorigin />`),
  meta('name', 'description', brand.description),
  meta('property', 'og:type', 'website'),
  meta('property', 'og:site_name', brand.name),
  meta('property', 'og:title', brand.title),
  meta('property', 'og:description', brand.description),
  meta('property', 'og:locale', 'en_IN'),
  meta('name', 'twitter:card', 'summary_large_image'),
  ...(site ? [`<link rel="canonical" href="${site}/" />`, meta('property', 'og:url', `${site}/`), meta('property', 'og:image', `${site}/og.jpg`)] : []),
  `<script type="application/ld+json">${JSON.stringify(structuredData).replaceAll('<', '\\u003c')}</script>`,
].join('\n    ')

html = html
  .replace(/<title>.*<\/title>/, () => `<title>${escape(brand.title)}</title>`)
  .replace('<!--seo-->', () => head)
  .replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`)

await writeFile(page, html)
await writeFile(new URL('robots.txt', dist), `User-agent: *\nAllow: /\n${site ? `\nSitemap: ${site}/sitemap.xml\n` : ''}`)
await writeFile(
  new URL('llms.txt', dist),
  `# ${brand.fullName}\n\n> ${brand.description}\n\n${categories
    .map((c) => `## ${c.name}\n\n${c.products.map((p) => `- ${p.name}: ${p.description}`).join('\n')}`)
    .join('\n\n')}\n`,
)
if (site) {
  await writeFile(
    new URL('sitemap.xml', dist),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${escape(site)}/</loc></url>\n</urlset>\n`,
  )
} else {
  console.warn('SITE_URL is not set: skipped sitemap.xml, canonical and og:image.')
}
await rm(new URL('../.prerender', import.meta.url), { recursive: true })
