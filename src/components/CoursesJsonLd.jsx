import { Helmet } from 'react-helmet-async'

const SITE_URL = 'https://oncologycourses.com'

// ItemList for the /courses page: one entry per course card currently shown, in displayed order.
// The page passes the filtered list already cut to the "Load more" count, so this follows filters,
// search and paging. Name and URL only; fees and duration belong on each course's own page.
export default function CoursesJsonLd({ courses }) {
  if (courses.length === 0) return null

  const data = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: courses.map((course, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: course.title,
      url: `${SITE_URL}/courses/${course.slug}`,
    })),
  }

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(data)}</script>
    </Helmet>
  )
}
