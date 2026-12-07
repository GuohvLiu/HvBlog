import fs from 'node:fs/promises'
import path from 'node:path'
import matter from 'gray-matter'
import MarkdownIt from 'markdown-it'
import sharp from 'sharp'
import { loadEnv } from 'vite'

const root = path.resolve(import.meta.dirname, '../..')
const contentRoot = path.join(root, 'content')
const homeOutputFile = path.join(root, 'src', 'content', 'home.json')
const md = new MarkdownIt({ html: true, linkify: true, typographer: true })
const env = loadEnv('production', root, '')
const assetPrefix = (process.env.VITE_BASE_PATH || env.VITE_BASE_PATH || '/').replace(/\/+$/, '')

function pad(value) {
  return String(value).padStart(2, '0')
}

/** 统一补成 YYYY-MM-DD：字符串排序与 new Date 解析都依赖这个格式 */
function dateString(value) {
  if (value instanceof Date) return value.toISOString().slice(0, 10)

  const matched = String(value)
    .trim()
    .match(/^(\d{4})-(\d{1,2})(?:-(\d{1,2}))?$/)

  if (!matched) return String(value)

  const [, year, month, day] = matched

  return `${year}-${pad(month)}-${pad(day ?? 1)}`
}

function stripSortFields(row) {
  delete row.sortDate
  delete row.sortOrder

  return row
}

async function readMarkdown(file) {
  const { data, content } = matter(await fs.readFile(file, 'utf8'))
  return { data, html: md.render(content) }
}

function assertFields(data, fields, file) {
  for (const field of fields) {
    if (data[field] === undefined || data[field] === null || data[field] === '') {
      throw new Error(`${file} 缺少必填字段 ${field}`)
    }
  }
}

async function readDirs(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true })
  return entries.filter((entry) => entry.isDirectory()).map((entry) => path.join(dir, entry.name))
}

async function buildJobs() {
  const dirs = await readDirs(path.join(contentRoot, 'jobs'))
  const rows = await Promise.all(
    dirs.map(async (dir) => {
      const file = path.join(dir, 'index.md')
      const { data, html } = await readMarkdown(file)
      assertFields(data, ['date', 'title', 'company', 'range', 'url'], file)

      return {
        sortDate: dateString(data.date),
        title: data.title,
        company: data.company,
        range: data.range,
        url: data.url,
        html,
      }
    }),
  )

  return rows.sort((a, b) => b.sortDate.localeCompare(a.sortDate)).map(stripSortFields)
}

async function buildFeatured(dirName, imageSubdir) {
  const dirs = await readDirs(path.join(contentRoot, dirName))
  const rows = await Promise.all(
    dirs.map(async (dir) => {
      const file = path.join(dir, 'index.md')
      const { data, html } = await readMarkdown(file)
      assertFields(data, ['title', 'cover'], file)

      const slug = path.basename(dir)
      const cover = path.resolve(dir, data.cover)
      const ext = path.extname(cover)
      const target = path.join(root, 'public', 'images', imageSubdir, slug, `cover${ext}`)

      await fs.mkdir(path.dirname(target), { recursive: true })
      await fs.copyFile(cover, target)
      await createImageVariants(target)
      const coverMeta = await createCoverVariants(target)

      return {
        sortDate: dateString(data.date ?? ''),
        sortOrder: Number(data.order ?? 0),
        title: data.title,
        cover: `${assetPrefix}/images/${imageSubdir}/${slug}/cover${ext}`,
        coverAvif: `${assetPrefix}/images/${imageSubdir}/${slug}/cover.avif`,
        coverWebp: `${assetPrefix}/images/${imageSubdir}/${slug}/cover.webp`,
        coverSmallAvif: `${assetPrefix}/images/${imageSubdir}/${slug}/cover-700.avif`,
        coverSmallWebp: `${assetPrefix}/images/${imageSubdir}/${slug}/cover-700.webp`,
        coverWidth: coverMeta.width,
        coverHeight: coverMeta.height,
        coverSmallWidth: coverMeta.smallWidth,
        external: data.external ?? '',
        cta: data.cta ?? '',
        github: data.github ?? '',
        tech: data.tech ?? [],
        html,
      }
    }),
  )

  return rows
    .sort((a, b) => a.sortOrder - b.sortOrder || a.sortDate.localeCompare(b.sortDate))
    .map(stripSortFields)
}

async function buildProjects(dirName, { includeHidden = false } = {}) {
  const entries = await fs.readdir(path.join(contentRoot, dirName), { withFileTypes: true })
  const files = entries
    .filter((entry) => entry.isFile() && entry.name.endsWith('.md'))
    .map((entry) => path.join(contentRoot, dirName, entry.name))

  const rows = await Promise.all(
    files.map(async (file) => {
      const { data, html } = await readMarkdown(file)
      assertFields(data, ['date', 'title'], file)

      if (!includeHidden && data.showInProjects === false) {
        return null
      }

      return {
        date: dateString(data.date),
        title: data.title,
        github: data.github ?? '',
        external: data.external ?? '',
        tech: data.tech ?? [],
        company: data.company ?? '',
        ios: data.ios ?? '',
        android: data.android ?? '',
        html,
      }
    }),
  )

  return rows.filter(Boolean).sort((a, b) => b.date.localeCompare(a.date))
}

function variantPaths(file) {
  const stem = file.replace(/\.(png|jpe?g)$/i, '')
  return { avif: `${stem}.avif`, webp: `${stem}.webp` }
}

async function createImageVariants(file) {
  if (!/\.(png|jpe?g)$/i.test(file)) return

  const { avif, webp } = variantPaths(file)
  const image = sharp(file)

  await Promise.all([
    image.clone().avif({ quality: 55, effort: 4 }).toFile(avif),
    image.clone().webp({ quality: 80, effort: 4 }).toFile(webp),
  ])
}

async function createCoverVariants(file) {
  if (!/\.(png|jpe?g)$/i.test(file)) return { width: 0, height: 0, smallWidth: 0 }

  const stem = file.replace(/\.(png|jpe?g)$/i, '')
  const { width, height } = await sharp(file).metadata()
  const smallWidth = Math.min(700, width ?? 700)
  const image = sharp(file).resize({ width: smallWidth })

  await Promise.all([
    image.clone().avif({ quality: 50, effort: 4 }).toFile(`${stem}-700.avif`),
    image.clone().webp({ quality: 72, effort: 4 }).toFile(`${stem}-700.webp`),
  ])

  return { width: width ?? 0, height: height ?? 0, smallWidth }
}

const [
  jobs,
  worksFeatured,
  worksProjects,
  worksArchiveProjects,
  codeFeatured,
  codeProjects,
  codeArchiveProjects,
] = await Promise.all([
  buildJobs(),
  buildFeatured('works/featured', 'featured'),
  buildProjects('works/projects'),
  buildProjects('works/projects', { includeHidden: true }),
  buildFeatured('code/featured', 'code-featured'),
  buildProjects('code/projects'),
  buildProjects('code/projects', { includeHidden: true }),
])

await fs.mkdir(path.dirname(homeOutputFile), { recursive: true })
await fs.writeFile(
  homeOutputFile,
  `${JSON.stringify(
    {
      jobs,
      worksFeatured,
      worksProjects,
      worksArchiveProjects,
      codeFeatured,
      codeProjects,
      codeArchiveProjects,
    },
    null,
    2,
  )}\n`,
)

console.log(
  `content: jobs ${jobs.length} / works featured ${worksFeatured.length} / works projects ${worksProjects.length} / works archive ${worksArchiveProjects.length} / code featured ${codeFeatured.length} / code projects ${codeProjects.length} / code archive ${codeArchiveProjects.length}`,
)
