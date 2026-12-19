import { useEffect, useMemo } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import EnquiryForm from '../components/EnquiryForm.jsx'
import { Accent, Kicker, PillLink, Unveil } from '../components/FernKit.jsx'
import Icon from '../components/Icon.jsx'
import Seo from '../components/Seo.jsx'
import { typeLabel, useOncologyCourses } from '../data/oncologyCourseApi.js'
import { courseTypeLinks, site, socialLinks } from '../data/site.js'

const phonePath =
  'M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z'

// Layout only scrolls up when the path changes, and the link below points to this same page.
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'instant' })
}

// Restates the page intro and the FAQ answers; no new claims.
const enquiryTopics = [
  {
    title: 'A course',
    line: 'Ask about the duration, fees or curriculum of a course you are considering.',
    icon: 'M4 19.5A2.5 2.5 0 016.5 17H20 M4 19.5A2.5 2.5 0 006.5 22H20V2H6.5A2.5 2.5 0 004 4.5v15z',
  },
  {
    title: 'Eligibility',
    line: 'Eligibility can differ between courses, so ask us to confirm it for yours.',
    icon: 'M9 4h6v3H9z M7 5H5v15h14V5h-2 M9 12l2 2 4-4',
  },
  {
    title: 'How to enroll',
    line: 'Ask about the steps to enroll, the online classes and the fee instalments.',
    icon: 'M12 15a6 6 0 100-12 6 6 0 000 12z M8.2 13.9L7 22l5-3 5 3-1.2-8.1',
  },
]

// The numbers come from the accreditation certificates on the Home page. Keep them in sync if a
// certificate is renewed.
const accreditationNumbers = [
  { label: 'CPD provider no.', value: 'PDCD1106' },
  { label: 'ACTD accreditation no.', value: 'GNA452N' },
]

function HelpColumn({ courses }) {
  const countByLabel = useMemo(() => {
    const counts = {}
    for (const course of courses) {
      const label = typeLabel(course.type)
      counts[label] = (counts[label] || 0) + 1
    }
    return counts
  }, [courses])

  return (
    <aside aria-label="More ways we can help" className="space-y-4">
      <Unveil effect="right">
        <div className="rounded-[2.5rem] bg-fern-100 p-7">
          <h2 className="text-h3 font-medium text-fern-950">What you can ask us</h2>
          <ul className="mt-5 space-y-5">
            {enquiryTopics.map((topic) => (
              <li key={topic.title} className="flex gap-3.5">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-fern-900">
                  <Icon path={topic.icon} className="size-5" />
                </span>
                <div>
                  <h3 className="text-h5 font-medium text-fern-950">{topic.title}</h3>
                  <p className="mt-0.5 text-small leading-relaxed text-bark-600">{topic.line}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Unveil>

      <Unveil effect="right" delay={90}>
        <div className="rounded-[2.5rem] bg-cream-100 p-7">
          <h2 className="text-h3 font-medium text-fern-950">Browse by course type</h2>
          <ul className="mt-4 space-y-1.5">
            {courseTypeLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="flex min-h-11 items-center justify-between gap-3 rounded-full bg-white px-5 text-small font-bold text-fern-900 transition-colors duration-300 hover:bg-fern-900 hover:text-cream-50"
                >
                  {link.label}
                  {countByLabel[link.label] > 0 && (
                    <span className="text-caption font-medium">
                      {countByLabel[link.label]} {countByLabel[link.label] === 1 ? 'course' : 'courses'}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Unveil>

      <Unveil effect="right" delay={180}>
        <div className="rounded-[2.5rem] bg-lilac-100 p-7">
          <h2 className="text-h3 font-medium text-fern-950">Accredited &amp; connected</h2>
          <dl className="mt-4 space-y-2 text-small">
            {accreditationNumbers.map((item) => (
              <div key={item.value} className="flex flex-wrap justify-between gap-x-3">
                <dt className="text-bark-600">{item.label}</dt>
                <dd className="font-bold text-fern-950">{item.value}</dd>
              </div>
            ))}
          </dl>
          <ul className="mt-5 flex flex-wrap gap-2">
            {socialLinks.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${site.name} on ${social.label}`}
                  className="grid size-11 place-items-center rounded-full bg-white text-fern-900 transition-colors duration-300 hover:bg-fern-900 hover:text-cream-50"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden="true" className="size-4">
                    <path d={social.path} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Unveil>
    </aside>
  )
}

export default function Contact() {
  const [searchParams] = useSearchParams()
  const location = useLocation()
  const { courses } = useOncologyCourses()
  // Links pass the course as navigation state, so the URL stays a plain /contact. Old links with
  // ?course= in the URL still work.
  const queryCourse = searchParams.get('course')
  const courseSlug = location.state?.course || queryCourse
  const course = courses.find((item) => item.slug === courseSlug)

  // Move an old ?course= into navigation state and drop it from the address bar, so the URL
  // reads a plain /contact. The banner keeps working because it reads the state first.
  const navigate = useNavigate()
  useEffect(() => {
    if (!queryCourse) return
    const rest = new URLSearchParams(searchParams)
    rest.delete('course')
    const search = rest.toString()
    navigate(
      { pathname: '/contact', search: search ? `?${search}` : '', hash: location.hash },
      { replace: true, state: { ...location.state, course: courseSlug } },
    )
  }, [queryCourse, courseSlug, searchParams, location.hash, location.state, navigate])

  return (
    <>
      <Seo
        title=" Oncology MGA"
        description="Send an enquiry to Medical Global Academy about oncology fellowships and courses for doctors after MBBS. Share your details and your question."
        canonical="https://oncologycourses.com/contact"
        robots="index, follow, max-image-preview:large"
      />

      <section className="relative overflow-hidden rounded-b-[3rem] bg-fern-100 pb-16 pt-10 md:rounded-b-[5rem] md:pb-24 md:pt-16">
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-32 hidden size-56 rounded-[58%_42%_47%_53%/46%_56%_44%_54%] bg-fern-300/60 motion-safe:animate-morph lg:block"
        />
        <div className="fern-frame relative grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
          <div>
            <div className="motion-safe:animate-wipe-in">
              <Kicker>Get in touch</Kicker>
            </div>
            <h1 className="mt-4 text-h1 font-medium text-fern-950 motion-safe:animate-wipe-in motion-safe:[animation-delay:120ms]">
              Contact <Accent>us</Accent>
            </h1>
          </div>
          <p className="text-lead leading-relaxed text-bark-600 motion-safe:animate-wipe-in motion-safe:[animation-delay:240ms]">
            Ask about a course, its eligibility or how to enroll.
          </p>
        </div>
      </section>

      <div className="fern-frame grid gap-6 py-14 md:py-20 lg:grid-cols-[1.5fr_1fr] lg:gap-8">
        <section aria-labelledby="form-heading" className="min-w-0 lg:sticky lg:top-28 lg:self-start">
          <Unveil effect="left">
            <div className="rounded-[2.5rem] border-2 border-fern-900 bg-white p-6 sm:p-10">
              <h2 id="form-heading" className="text-h3 font-medium text-fern-950">
                Enquiry form
              </h2>

              {course && (
                <p className="mt-4 rounded-[1.5rem] bg-coral-100 px-5 py-3 text-small text-fern-950">
                  Enquiring about <strong className="font-bold">{course.title}</strong>.
                </p>
              )}

              {/* fern-fields gives the inputs the fern form look (see index.css) */}
              <div className="fern-fields mt-6">
                <EnquiryForm layout="wide" />
              </div>
            </div>
          </Unveil>
        </section>

        <HelpColumn courses={courses} />
      </div>

      <section aria-labelledby="contact-cta-heading" className="py-20 md:py-28">
        <div className="fern-frame">
          <Unveil effect="scale">
            <div className="relative isolate flex flex-col items-start gap-8 overflow-hidden rounded-[2.5rem] bg-linear-to-br from-fern-950 via-fern-800 to-fern-600 px-6 py-14 text-cream-50 md:rounded-[4rem] md:px-16 md:py-20 lg:flex-row lg:items-center lg:justify-between">
              <div aria-hidden="true" className="absolute -right-16 -top-36 -z-10 size-64 rounded-full bg-coral-500/80" />
              <div aria-hidden="true" className="absolute -bottom-36 -left-20 -z-10 size-64 rounded-full border-[3rem] border-lilac-300/25" />
              <div className="max-w-2xl">
                <h2 id="contact-cta-heading" className="text-h2 font-medium">
                  Ready to deepen your <Accent tone="text-coral-300">oncology knowledge?</Accent>
                </h2>
                <p className="mt-5 text-lead leading-relaxed text-cream-50">
                  Compare courses, or talk to a counsellor for guidance.
                </p>
              </div>
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:shrink-0 lg:flex-col">
                <PillLink to="/courses">Explore Courses</PillLink>
                <Link to="/contact" onClick={scrollToTop} className="pill-line-light">
                  <Icon path={phonePath} className="size-4" />
                  Contact Us
                </Link>
              </div>
            </div>
          </Unveil>
        </div>
      </section>
    </>
  )
}
