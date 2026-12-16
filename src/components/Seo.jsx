import { Helmet } from 'react-helmet-async'
import { site } from '../data/site.js'

// Use it once per page: on React 19 Helmet does not remove duplicates, so a second one would add a
// second canonical. `canonical` is the page's own full URL, with no query string or hash.
// `image`, `ogTitle` and `ogDescription` only change the social share preview (Open Graph and Twitter).
export default function Seo({ title, description, noindex = false, canonical, robots, image, ogTitle, ogDescription }) {
  const robotsContent = noindex ? 'noindex' : robots
  const shareTitle = ogTitle || title
  const shareDescription = ogDescription || description
  const shareImage = image || site.logoUrl
  return (
    <Helmet>
      <title>{title}</title>
      {description && <meta name="description" content={description} />}
      {canonical && <link rel="canonical" href={canonical} />}
      {robotsContent && <meta name="robots" content={robotsContent} />}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={shareTitle} />
      {shareDescription && <meta property="og:description" content={shareDescription} />}
      {canonical && <meta property="og:url" content={canonical} />}
      <meta property="og:image" content={shareImage} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={shareTitle} />
      {shareDescription && <meta name="twitter:description" content={shareDescription} />}
      <meta name="twitter:image" content={shareImage} />
    </Helmet>
  )
}
