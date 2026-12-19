// Runs after `vite build`. Renders every page to its own HTML file in dist/ (/terms becomes
// dist/terms/index.html), so crawlers that do not run JS get the content and the head tags.
// Uses React's own static renderer, so the server needs no browser.
import { createHash } from 'node:crypto'
import { copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'
import { courseRoute, INDEXED_ROUTES, NOINDEX_ROUTES } from './routes.mjs'

process.env.NODE_ENV = 'production'

const root = path.resolve(import.meta.dirname, '..')
const dist = path.join(root, 'dist')
// Inside node_modules, so the bundle finds react and the rest there, and git ignores it.
const serverDir = path.join(root, 'node_modules', '.prerender')

const ATTEMPTS = 3
const RETRY_DELAY_MS = 2000
const DETAIL_REQUESTS_AT_ONCE = 6

// These pages show no course data, so they do not load the course list before starting.
const ROUTES_WITHOUT_COURSES = ['/about', '/doctor', '/terms', '/refund', '/privacy-policy']

async function withRetry(load) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await load()
    } catch (error) {
      if (attempt === ATTEMPTS) throw error
      await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS))
    }
  }
}

// React writes the page's title, meta and link tags in front of the markup. They belong in <head>.
function splitHead(html) {
  const head = html.match(/^(?:<title[^>]*>[^<]*<\/title>|<(?:meta|link)\b[^>]*>)*/)[0]
  return { head, body: html.slice(head.length) }
}

function toDocument(shell, html, data) {
  const { head, body } = splitHead(html)
  // "<" is escaped so that no text in the data can close the script tag.
  const json = JSON.stringify(data).replaceAll('<', '\\u003c')
  const preload = data.coursesUrl ? `<link rel="preload" href="${data.coursesUrl}" as="fetch" crossorigin="anonymous">` : ''
  return shell
    .replace(/<title>[^<]*<\/title>/, () => head + preload)
    .replace(
      '<div id="root"></div>',
      () => `<div id="root">${body}</div>\n    <script type="application/json" id="prerender-data">${json}</script>`,
    )
}

function checkDocument(route, html, siteUrl) {
  const canonicals = [...html.matchAll(/<link rel="canonical" href="([^"]*)"/g)].map((match) => match[1])
  const expected = `${siteUrl}${encodeURI(route)}`
  if (canonicals.length !== 1 || canonicals[0] !== expected || html.indexOf('rel="canonical"') > html.indexOf('</head>')) {
    throw new Error(`${route}: expected one canonical ${expected} in <head>, found ${JSON.stringify(canonicals)}`)
  }
  if ((html.match(/<h1\b/g) ?? []).length !== 1) throw new Error(`${route}: expected one <h1>`)
}

// public/sitemap.xml is a committed file, so it can fall behind the course list.
async function warnIfSitemapIsOld(routes, siteUrl) {
  const sitemap = await readFile(path.join(dist, 'sitemap.xml'), 'utf8')
  const listed = new Set([...sitemap.matchAll(/<loc>([^<]*)<\/loc>/g)].map((match) => match[1]))
  const wanted = new Set(routes.map((route) => `${siteUrl}${encodeURI(route)}`))
  const changed = [...wanted].filter((url) => !listed.has(url)).concat([...listed].filter((url) => !wanted.has(url)))
  if (changed.length > 0) {
    console.warn(`WARNING: sitemap.xml is out of date. Run "npm run sitemap" and commit it. Changed:\n  ${changed.join('\n  ')}`)
  }
}

// The untouched SPA page, for URLs with no file of their own. index.html becomes the Home page, so it
// can no longer do that job. Copied first, so it exists even if a later step fails.
const shell = await readFile(path.join(dist, 'index.html'), 'utf8')
if (!shell.includes('<div id="root"></div>')) throw new Error('dist/ is already prerendered. Run "npm run build" instead.')
await copyFile(path.join(dist, 'index.html'), path.join(dist, 'app-shell.html'))

await build({
  root,
  logLevel: 'warn',
  build: { ssr: 'src/entry-server.jsx', outDir: serverDir, emptyOutDir: true, copyPublicDir: false },
})
const server = await import(pathToFileURL(path.join(serverDir, 'entry-server.js')).href)
const { SITE_URL } = await import('../src/data/site.js')

// No course list means no course pages, so a failure here stops the build.
const courses = await withRetry(server.loadOncologyCourses)
if (courses.length === 0) throw new Error('The course API returned no oncology courses')
server.seedCourses(courses)

// The catalogue counts ("MGA at a Glance" on Home, and About) are fixed here, once per build, so they are the
// same on every visit. loadOncologyCourses has already downloaded the full list, so this sends no request.
const stats = server.countCourses(await server.loadCourseList())
if (stats.total === 0) throw new Error('The course API returned an empty course list')
server.seedCourseStats(stats)

const details = new Map()
const failedDetails = []
const queue = courses.map((course) => course.slug)
await Promise.all(
  Array.from({ length: DETAIL_REQUESTS_AT_ONCE }, async () => {
    while (queue.length > 0) {
      const slug = queue.shift()
      try {
        const detail = await withRetry(() => server.loadCourseDetail(slug))
        details.set(slug, detail)
        server.seedCourseDetail(slug, detail)
      } catch {
        failedDetails.push(slug)
      }
    }
  }),
)
if (failedDetails.length > 0) {
  console.warn(`WARNING: no curriculum in the HTML of ${failedDetails.length} course pages:\n  ${failedDetails.join('\n  ')}`)
}

// One shared file rather than a copy in every page, so browsers download it once.
const coursesJson = JSON.stringify(courses)
const coursesUrl = `/assets/courses-${createHash('sha256').update(coursesJson).digest('hex').slice(0, 8)}.json`
await writeFile(path.join(dist, coursesUrl), coursesJson)

const pages = [
  ...[...INDEXED_ROUTES, ...NOINDEX_ROUTES].map((route) => ({ route })),
  ...courses.map((course) => ({ route: courseRoute(course), slug: course.slug })),
]
for (const { route, slug } of pages) {
  const data = { path: route, stats }
  if (!ROUTES_WITHOUT_COURSES.includes(route)) data.coursesUrl = coursesUrl
  if (details.has(slug)) data.detail = { slug, data: details.get(slug) }

  const html = toDocument(shell, await server.renderPage(route), data)
  checkDocument(route, html, SITE_URL)
  const file = path.join(dist, route, 'index.html')
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, html)
}

await warnIfSitemapIsOld([...INDEXED_ROUTES, ...courses.map(courseRoute)], SITE_URL)
await rm(serverDir, { recursive: true, force: true })
console.log(`Prerendered ${pages.length} pages (${courses.length} courses)`)
console.log(`Catalogue stats: ${JSON.stringify(stats)}`)
