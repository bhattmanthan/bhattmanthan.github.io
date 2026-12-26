// Runs after `vite build`: writes the home page's HTML into dist/index.html so crawlers
// see it without running JavaScript, and generates 404.html and sitemap.xml.
// Fails the build if a write-up is missing its SEO tags.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs'
import assert from 'node:assert'
import { createElement, StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'

const SITE = `https://${readFileSync('CNAME', 'utf8').trim()}`
const shell = readFileSync('dist/index.html', 'utf8')

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
const { default: App } = await vite.ssrLoadModule('/src/App.jsx')
const html = renderToString(createElement(StrictMode, null, createElement(App, { path: '/' })))
await vite.close()

const home = shell.replace('<div id="root"></div>', () => `<div id="root">${html}</div>`)
assert(home.includes('<h1>Manthan Bhatt</h1>'), 'home page was not prerendered')
writeFileSync('dist/index.html', home)

const notFound = shell
  .replace(/<title>.*?<\/title>/, '<title>Not found | Manthan Bhatt</title>\n    <meta name="robots" content="noindex" />')
  .replace(/\s*<link rel="canonical"[^>]*>/, '')
  .replace(/\s*<script type="application\/ld\+json">.*?<\/script>/, '')
writeFileSync('dist/404.html', notFound)

const jsonLd = (page) => JSON.parse(page.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])
jsonLd(home)

const urls = readdirSync('dist/writeups')
  .filter((dir) => existsSync(`dist/writeups/${dir}/index.html`))
  .map((dir) => {
    const page = readFileSync(`dist/writeups/${dir}/index.html`, 'utf8')
    const loc = `${SITE}/writeups/${dir}/`
    assert(page.includes(`<link rel="canonical" href="${loc}">`), `${dir}: missing canonical`)
    assert(home.includes(`href="/writeups/${dir}/"`), `${dir}: not linked from the home page`)
    return { loc, lastmod: jsonLd(page).dateModified }
  })
assert(urls.every((u) => u.lastmod), 'a write-up is missing dateModified')

const latest = urls.map((u) => u.lastmod).sort().at(-1)
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[{ loc: `${SITE}/`, lastmod: latest }, ...urls].map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod></url>`).join('\n')}
</urlset>
`,
)
console.log(`prerendered home, 404 and sitemap (${urls.length + 1} URLs)`)
