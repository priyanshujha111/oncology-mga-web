// Each course type has its own listing page at /courses/<slug>, e.g. /courses/pg-diploma.
// Keys are the type names exactly as the course API sends them. A type the API adds later still
// filters, through /courses?type=<name>, until it gets a slug here.
// These slugs share the /courses/ path with course pages, and a type page wins over a course with
// the same slug (App.jsx lists the type routes first), so no course may use one of them as its slug.
export const COURSE_TYPE_SLUGS = {
  Fellowship: 'fellowship',
  'Pg Diploma': 'pg-diploma',
  Certificate: 'certificate',
}

export const COURSES_PATH = '/courses'

const typeBySlug = Object.fromEntries(Object.entries(COURSE_TYPE_SLUGS).map(([type, slug]) => [slug, type]))

export function courseTypeFromSlug(slug) {
  return typeBySlug[slug] ?? null
}

// The type name for a ?type= value from an old link, matched case-insensitively ("pg diploma" too).
export function courseTypeFromName(name) {
  const wanted = name.trim().toLowerCase()
  return Object.keys(COURSE_TYPE_SLUGS).find((type) => type.toLowerCase() === wanted) ?? null
}

// Where the listing for a type lives. `null` (All) is the plain /courses page.
export function courseTypePath(type) {
  if (!type) return COURSES_PATH
  const slug = COURSE_TYPE_SLUGS[type]
  return slug ? `${COURSES_PATH}/${slug}` : `${COURSES_PATH}?type=${encodeURIComponent(type)}`
}

// True for /courses and the type pages, not for a course's own page. Case and a trailing slash are
// ignored, as the router ignores them.
export function isCourseListPath(pathname) {
  const path = pathname.replace(/\/+$/, '').toLowerCase()
  if (path === COURSES_PATH) return true
  return path.startsWith(`${COURSES_PATH}/`) && courseTypeFromSlug(path.slice(COURSES_PATH.length + 1)) !== null
}
