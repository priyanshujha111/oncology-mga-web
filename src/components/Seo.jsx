import { Helmet } from 'react-helmet-async'

// Use it once per page: on React 19 Helmet does not remove duplicates, so a second one would add a
// second canonical. `canonical` is the page's own full URL, with no query string or hash.
export default function Seo({ title, description, noindex = false, canonical, robots }) {
  const robotsContent = noindex ? 'noindex' : robots
  return (
    <Helmet>
      <title>{title}</title>
      {description && <meta name="description" content={description} />}
      {canonical && <link rel="canonical" href={canonical} />}
      {robotsContent && <meta name="robots" content={robotsContent} />}
    </Helmet>
  )
}
