import { Helmet } from 'react-helmet-async'

// Structured data for the About page ("/about") only, as supplied by the SEO team: kept as the exact
// text they approved rather than rebuilt from site data. Its BreadcrumbList replaces the one
// Breadcrumbs.jsx would generate for this page (see PAGES_WITH_OWN_BREADCRUMB_SCHEMA).
const ABOUT_SCHEMA = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": [
        "Organization",
        "EducationalOrganization"
      ],
      "@id": "https://oncologycourses.com/#organization",
      "name": "Oncology MGA",
      "url": "https://oncologycourses.com/",
      "description": "Oncology MGA is a medical education platform offering oncology-focused fellowship programs, advanced medical education and professional learning opportunities for doctors and healthcare professionals.",
      "knowsAbout": [
        "Medical Education",
        "Clinical Oncology",
        "Medical Oncology",
        "Surgical Oncology",
        "Radiation Oncology",
        "Cancer Biology",
        "Cancer Diagnosis and Treatment",
        "Oncology Training"
      ]
    },
    {
      "@type": "AboutPage",
      "@id": "https://oncologycourses.com/about#webpage",
      "url": "https://oncologycourses.com/about",
      "name": "About Oncology MGA",
      "description": "Discover Oncology MGA, a medical education platform focused on oncology learning, fellowship programs and professional development for doctors and healthcare professionals.",
      "isPartOf": {
        "@id": "https://oncologycourses.com/#website"
      },
      "about": {
        "@id": "https://oncologycourses.com/#organization"
      },
      "mainEntity": {
        "@id": "https://oncologycourses.com/#organization"
      },
      "breadcrumb": {
        "@id": "https://oncologycourses.com/about#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://oncologycourses.com/about#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://oncologycourses.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "About",
          "item": "https://oncologycourses.com/about"
        }
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://oncologycourses.com/#website",
      "url": "https://oncologycourses.com/",
      "name": "Oncology MGA",
      "publisher": {
        "@id": "https://oncologycourses.com/#organization"
      }
    }
  ]
}`

export default function AboutJsonLd() {
  return (
    <Helmet>
      <script type="application/ld+json">{ABOUT_SCHEMA}</script>
    </Helmet>
  )
}
