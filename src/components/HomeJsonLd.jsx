import { Helmet } from 'react-helmet-async'
import { useOncologyCourses } from '../data/oncologyCourseApi.js'
import { oncologyDoctors } from '../data/oncologyDoctors.js'
import { site } from '../data/site.js'

// Structured data for the Home page ("/") only. Courses and faculty are built from the same data the
// page shows, so the markup can't drift from the visible cards. The FAQPage block comes from
// FaqSection. WebSite has no SearchAction: the site has no search endpoint.

const SITE_URL = 'https://oncologycourses.com/'
const ORG_ID = `${SITE_URL}#organization`

// The three fellowship cards the markup covers, in carousel order.
const SCHEMA_COURSE_SLUGS = ['fellowship-in-oncology', 'fellowship-in-surgical-oncology', 'fellowship-in-hemato-oncology']

const organization = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  '@id': ORG_ID,
  name: site.name,
  alternateName: 'MGA Oncology',
  url: SITE_URL,
  logo: site.logoUrl,
  description:
    'Oncology fellowship, PG Diploma and certificate programs for MBBS doctors, CPD accredited and ACTD aligned.',
  telephone: '+91-93100-27474',
  email: site.contact.email,
  sameAs: [
    'https://www.facebook.com/medicalglobalacademy1',
    'https://www.instagram.com/medicalglobalacademy/',
    'https://www.linkedin.com/company/medical-global-academy/',
    'https://www.youtube.com/@MedicalGlobalAcademy',
    'https://x.com/MGA_Courses',
  ],
}

const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}#website`,
  url: SITE_URL,
  name: 'Medical Global Academy – Oncology',
  publisher: { '@id': ORG_ID },
}

// Same list as the "Meet Our Faculty" cards. oncologyDoctors.js is still dummy data until the real list arrives.
const faculty = oncologyDoctors.map((doctor) => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: doctor.name,
  jobTitle: `${doctor.designation}, ${doctor.department}`,
  worksFor: { '@id': ORG_ID },
}))

function toCourseSchema(course) {
  const item = {
    '@type': 'Course',
    name: course.title,
    description: course.description,
    provider: { '@id': ORG_ID },
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: ['online', 'blended'],
      // The same duration the card shows.
      ...(course.durationMonths ? { duration: `P${course.durationMonths}M` } : {}),
    },
    coursePrerequisites: 'MBBS, MD, MS, DNB, DGO, DCH, DM, MCh, BAMS, BHMS, BUMS, BDS or MDS',
    educationalCredentialAwarded: 'Fellowship Certificate, CPD accredited and ACTD aligned',
  }
  if (Number.isFinite(course.registrationFee)) {
    item.offers = {
      '@type': 'Offer',
      category: 'Registration Fee',
      price: course.registrationFee,
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      url: SITE_URL,
    }
  }
  return item
}

// A plain function, not a component: Helmet accepts only native tags as children.
function jsonLd(data, key) {
  return (
    <script key={key} type="application/ld+json">
      {JSON.stringify(data)}
    </script>
  )
}

export default function HomeJsonLd() {
  // Same cached list the course carousel uses: no extra request. Until it loads (or if it fails,
  // when the carousel is hidden too) there is no course list. Waits for page load, as the carousel does.
  const { status, courses } = useOncologyCourses({ afterLoad: true })
  const schemaCourses =
    status === 'ready'
      ? SCHEMA_COURSE_SLUGS.flatMap((slug) => courses.find((course) => course.slug === slug) ?? [])
      : []

  return (
    <Helmet>
      {jsonLd(organization)}
      {jsonLd(website)}
      {schemaCourses.length > 0 &&
        jsonLd({
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Featured Oncology Courses',
          itemListElement: schemaCourses.map((course, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: toCourseSchema(course),
          })),
        })}
      {faculty.map((person) => jsonLd(person, person.name))}
    </Helmet>
  )
}
