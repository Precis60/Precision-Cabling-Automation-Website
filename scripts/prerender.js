// Runs after the two Vite builds. Writes a complete HTML file for every page,
// so search engines and link previews see real content at a real address.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { render, PAGES, SITE_URL } from '../dist-ssr/entry-server.js'

const template = await readFile('dist/index.html', 'utf8')

async function write(file, path) {
  const { html, head } = render(path)
  const page = template
    .replace(/<!--head-->[\s\S]*<!--\/head-->/, () => head)
    .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`)
  if (!page.includes('<h1')) throw new Error(`No heading rendered for ${path}`)
  await mkdir(dirname(join('dist', file)), { recursive: true })
  await writeFile(join('dist', file), page)
}

for (const page of PAGES) await write(`${page.path.slice(1)}index.html`, page.path)
await write('404.html', '/404/')

const urls = PAGES.filter((page) => !page.noindex)
  .map((page) => `  <url><loc>${SITE_URL}${page.path.slice(1)}</loc></url>`)
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`)
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}sitemap.xml\n`)

const { hostname } = new URL(SITE_URL)
if (!hostname.endsWith('github.io')) await writeFile('dist/CNAME', `${hostname}\n`)

await rm('dist-ssr', { recursive: true, force: true })
console.log(`Wrote ${PAGES.length} pages for ${SITE_URL}`)
