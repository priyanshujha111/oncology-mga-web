import { COURSE_TYPE_SLUGS, COURSES_PATH } from '../src/data/courseTypes.js'

// The fixed pages in src/App.jsx, without its redirects. A new page there needs a line here, or it is
// left out of the sitemap and is not prerendered.
export const INDEXED_ROUTES = [
  '/',
  '/about',
  COURSES_PATH,
  ...Object.values(COURSE_TYPE_SLUGS).map((slug) => `${COURSES_PATH}/${slug}`),
  '/doctor',
  '/contact',
]

// These pages are "noindex, follow", so they are prerendered but stay out of sitemap.xml.
export const NOINDEX_ROUTES = ['/terms', '/refund', '/privacy-policy', '/sitemap']

export const courseRoute = (course) => `${COURSES_PATH}/${course.slug}`
