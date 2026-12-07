import { Helmet } from 'react-helmet-async'

export default function Seo({ title, description, noindex = false, canonical, robots }) {
  const robotsContent = noindex ? 'noindex' : robots
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {canonical && <link rel="canonical" href={canonical} />}
      {robotsContent && <meta name="robots" content={robotsContent} />}
    </Helmet>
  )
}
