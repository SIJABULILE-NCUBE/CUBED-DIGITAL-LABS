import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { notFoundMeta, pages, type PageMeta } from './src/content/pages.ts'
import { site } from './src/content/site.ts'

const esc = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function metaTags(page: PageMeta) {
  const url = site.url + page.path
  const tags = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
  ]
  if (page === notFoundMeta) return [...tags, '<meta name="robots" content="noindex" />'].join('\n    ')
  return [
    ...tags,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${site.name}" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${site.url}/social-preview.png" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].join('\n    ')
}

// Writes one HTML file per page, plus the sitemap. This gives Google, WhatsApp and
// LinkedIn the right title and description for each page without needing a server.
function pageFiles(): Plugin {
  let outDir = 'dist'
  return {
    name: 'page-files',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    transformIndexHtml: {
      order: 'pre',
      handler: (html, ctx) => (ctx.server ? html.replace('<!--page-meta-->', metaTags(pages[0])) : html),
    },
    writeBundle() {
      const template = readFileSync(resolve(outDir, 'index.html'), 'utf8')
      const write = (file: string, page: PageMeta) => {
        const target = resolve(outDir, file)
        mkdirSync(dirname(target), { recursive: true })
        writeFileSync(target, template.replace('<!--page-meta-->', metaTags(page)))
      }
      for (const page of pages) write(page.path === '/' ? 'index.html' : `${page.path.slice(1)}.html`, page)
      write('404.html', notFoundMeta)
      const urls = pages.map((page) => `  <url><loc>${site.url}${page.path}</loc></url>`).join('\n')
      writeFileSync(
        resolve(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      )
    },
  }
}

export default defineConfig({ plugins: [react(), tailwindcss(), pageFiles()] })
