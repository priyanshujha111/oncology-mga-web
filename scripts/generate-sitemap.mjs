// Writes public/sitemap.xml from the fixed pages and the live course list. Run it with
// `npm run sitemap` after courses are added or removed, then commit the file.
import { writeFile } from 'node:fs/promises'
import { loadOncologyCourses } from '../src/data/oncologyCourseApi.js'
import { SITE_URL } from '../src/data/site.js'
import { courseRoute, INDEXED_ROUTES } from './routes.mjs'

const courses = await loadOncologyCourses()
const today = new Date().toISOString().slice(0, 10)
const urls = [...INDEXED_ROUTES, ...courses.map(courseRoute)].map(
  (route) => `  <url>\n    <loc>${SITE_URL}${encodeURI(route)}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`,
)

await writeFile(
  new URL('../public/sitemap.xml', import.meta.url),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
)
console.log(`public/sitemap.xml: ${urls.length} URLs (${courses.length} courses)`)
