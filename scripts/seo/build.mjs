import fs from 'node:fs'
import path from 'node:path'
import { loadEnv } from 'vite'

/**
 * 扫描预渲染产物生成 sitemap 与 robots。
 * 路由不写死，新增页面只要生成 index.html 就会自动进入 sitemap。
 */
const root = path.resolve(import.meta.dirname, '../..')
const dist = path.join(root, 'dist')

if (!fs.existsSync(dist)) {
  throw new Error('dist 不存在，请先执行 vite-ssg build')
}

const env = loadEnv(process.env.NODE_ENV || 'production', root, '')
const siteUrl = (process.env.VITE_SITE_URL || env.VITE_SITE_URL || 'https://example.com').replace(
  /\/+$/,
  '',
)
const basePath = (process.env.VITE_BASE_PATH || env.VITE_BASE_PATH || '/').replace(/\/+$/, '')

function joinPath(prefix, pathname) {
  const segments = [prefix, pathname]
    .map((segment) => segment.replace(/^\/+|\/+$/g, ''))
    .filter(Boolean)

  return segments.length > 0 ? `/${segments.join('/')}` : '/'
}

function absolute(pathname) {
  return `${siteUrl}${pathname}`
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function collectRoutes(dir, prefix = '') {
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  const routes = []

  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (['assets', 'files', 'images', 'icons'].includes(entry.name)) continue
      routes.push(...collectRoutes(path.join(dir, entry.name), `${prefix}/${entry.name}`))
    } else if (entry.name === 'index.html') {
      routes.push(prefix || '/')
    }
  }

  return routes
}

const routes = collectRoutes(dist).filter((route) => route !== '/404')
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map((route) =>
    [
      '  <url>',
      `    <loc>${escapeXml(absolute(joinPath(basePath, route)))}</loc>`,
      '  </url>',
    ].join('\n'),
  ),
  '</urlset>',
].join('\n')

fs.writeFileSync(path.join(dist, 'sitemap.xml'), `${sitemap}\n`)

const robots = [
  'User-agent: *',
  'Allow: /',
  'Disallow: /404',
  '',
  `Sitemap: ${absolute(joinPath(basePath, '/sitemap.xml'))}`,
].join('\n')

fs.writeFileSync(path.join(dist, 'robots.txt'), `${robots}\n`)

console.log(`seo: sitemap ${routes.length} urls / robots ready`)
