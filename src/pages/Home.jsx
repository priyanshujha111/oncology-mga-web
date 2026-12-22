import { GraduationCap } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import ChristmasOfferPopup from '../components/ChristmasOfferPopup.jsx'
import CourseCard, { CourseCardSkeleton } from '../components/CourseCard.jsx'
import { FacultyCard } from '../components/DoctorCard.jsx'
import FaqSection from '../components/FaqSection.jsx'
import { Accent, PillLink, SectionTitle, Unveil } from '../components/FernKit.jsx'
import HomeJsonLd from '../components/HomeJsonLd.jsx'
import HospitalLogo from '../components/HospitalLogo.jsx'
import Icon from '../components/Icon.jsx'
import ImageLightbox from '../components/ImageLightbox.jsx'
import Seo from '../components/Seo.jsx'
import { useHospitals } from '../data/hospitalApi.js'
import { getFeaturedCourses, useOncologyCourses } from '../data/oncologyCourseApi.js'
import { oncologyDoctors } from '../data/oncologyDoctors.js'
import { homeFaqs } from '../data/oncologyFaqs.js'
import { courseTypeLinks } from '../data/site.js'
import useSeenOnce from '../hooks/useSeenOnce.js'

// TODO: these figures came from the surgery site. Confirm they are accurate for this site before launch.
const stats = [
  { value: 12500, suffix: '+', label: 'Happy Students' },
  { value: 25, suffix: '+', label: 'Years Experience' },
  { value: 15, suffix: '+', label: 'Expert Doctors' },
  { value: 98, suffix: '%', label: 'Success Rate' },
]

const shieldCheckPath = 'M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z M9 12l2 2 4-4'
const peoplePath =
  'M16 19v-1a4 4 0 00-4-4H7a4 4 0 00-4 4v1 M9.5 10a3 3 0 100-6 3 3 0 000 6z M21 19v-1a4 4 0 00-3-3.87 M16 4.13a3 3 0 010 5.74'
const clipboardPath = 'M9 4h6v3H9z M7 5H5v15h14V5h-2 M9 12h6 M9 16h4'
const ribbonPath = 'M12 15a6 6 0 100-12 6 6 0 000 12z M8.2 13.9L7 22l5-3 5 3-1.2-8.1'
const bookPath = 'M4 19.5A2.5 2.5 0 016.5 17H20 M4 19.5A2.5 2.5 0 006.5 22H20V2H6.5A2.5 2.5 0 004 4.5v15z'
const arrowPath = 'M5 12h14 M13 6l6 6-6 6'
const backArrowPath = 'M19 12H5 M11 6l-6 6 6 6'

// phoneFirst: on phones (below sm) these chips move to the top of the list.
const heroTrust = [
  {
    label: 'CPD Accredited',
    icon: shieldCheckPath,
    phoneFirst: true,
    href: 'https://directory.cpdstandards.com/providers/medical-global-academy/',
  },
  { label: 'Online & Hybrid', icon: 'M3 5h18v11H3z M8 20h8 M12 16v4', phoneFirst: true },
]

// The hero banner: the graphic sits on its right half and its left half fades to white, so it can
// sit behind the text column and bleed off the right edge of the screen.
const heroImage = '/WhatsApp%20Image%202026-12-21%20at%203.59.47%20PM.jpeg'

// TODO: confirm the faculty, curriculum and guideline claims below with the academic team.
const features = [
  {
    icon: peoplePath,
    title: 'Specialist-Led Faculty',
    description:
      'Learn from doctors who work in oncology and bring real cases and clinical judgement into their teaching.',
  },
  {
    icon: clipboardPath,
    title: 'Case-Based Learning',
    description:
      'Go beyond theory with case discussions and tumour-board sessions, from diagnosis and staging to treatment planning.',
  },
  {
    icon: ribbonPath,
    title: 'Recognised Certification',
    description:
      'Receive a certificate on completion, backed by CPD accreditation and ACTD alignment, to strengthen your professional profile.',
  },
  {
    icon: 'M12 21a9 9 0 100-18 9 9 0 000 18z M3 12h18 M12 3a14 14 0 010 18 M12 3a14 14 0 000 18',
    title: 'Multidisciplinary Thinking',
    description:
      'See how medical, surgical and radiation oncology fit together with supportive and palliative care in one plan.',
  },
  {
    icon: bookPath,
    title: 'Flexible, Skill-Focused Modules',
    description:
      'Our oncology skill development courses are structured for working doctors, with modules you can study around clinical duties.',
  },
  {
    icon: 'M3 17l6-6 4 4 8-8 M15 7h6v6',
    title: 'Career Advancement',
    description:
      'Deepen your oncology knowledge with confidence and take the next step in your medical career.',
  },
]

// TODO: confirm with the academic team what each program really includes. Do not mention
// hands-on or clinical training unless a program offers it.
const pathwaySteps = [
  {
    num: '01',
    badge: 'Foundation',
    icon: ribbonPath,
    title: 'Enroll in a Course',
    description: 'Choose a fellowship, PG Diploma or certificate that suits your goals and your working schedule.',
  },
  {
    num: '02',
    badge: 'Knowledge',
    icon: peoplePath,
    title: 'Learn From Experts',
    description: 'Build your understanding of cancer biology, staging and treatment through structured modules.',
  },
  {
    num: '03',
    badge: 'Apply',
    icon: clipboardPath,
    title: 'Case-based Learning',
    description: 'Work through oncology case scenarios covering evaluation, treatment intent and supportive care.',
  },
  {
    num: '04',
    badge: 'Achieve',
    icon: shieldCheckPath,
    title: 'Get Certified',
    description: 'Receive a certificate on completion, backed by our CPD accreditation and ACTD alignment.',
  },
]

// Visual treatment of each pathway step, in order: four soft tints of equal weight, none emphasised.
const pathwayLooks = [
  {
    marker: 'bg-coral-500 text-fern-950',
    card: 'border-cream-200 bg-white',
    number: 'text-coral-500',
    label: 'text-coral-700',
    title: 'text-fern-950',
    body: 'text-bark-600',
  },
  {
    marker: 'bg-lilac-300 text-fern-950',
    card: 'border-lilac-300/70 bg-lilac-100',
    number: 'text-fern-900/30',
    label: 'text-fern-800',
    title: 'text-fern-950',
    body: 'text-bark-600',
  },
  {
    marker: 'bg-coral-300 text-fern-950',
    card: 'border-coral-300/60 bg-coral-100',
    number: 'text-coral-700/45',
    label: 'text-coral-700',
    title: 'text-fern-950',
    body: 'text-bark-600',
  },
  {
    marker: 'bg-fern-300 text-fern-950',
    card: 'border-fern-300/60 bg-fern-50',
    number: 'text-fern-700/45',
    label: 'text-fern-800',
    title: 'text-fern-950',
    body: 'text-bark-600',
  },
]

const uploads = 'https://medicalglobalacademy.com/wp-content/uploads'

// Shown as one strip: round seals on the outside, tilted certificate papers overlapping in the
// middle. On phones the seals share a row above the certificates, using `place`.
const accreditations = [
  {
    src: `${uploads}/2026/09/WhatsApp-Image-2026-09-25-at-4.27.09-PM.jpeg`,
    kind: 'seal',
    place: 'order-1 -rotate-6',
    title: 'CPD Accredited Badge',
    // The two logos open the accreditor's public listing instead of the lightbox.
    href: 'https://directory.cpdstandards.com/providers/medical-global-academy/',
    alt: 'Accredited CPD & Training Excellence badge, PDCD1106 Dual Training & CPD Accreditation',
  },
  {
    src: `${uploads}/2026/10/WhatsApp-Image-2026-10-17-at-10.15.41-AM.jpeg`,
    kind: 'paper',
    place: 'order-3 -rotate-2 lg:order-2 lg:-rotate-3',
    title: 'CPD Accreditation Certificate',
    alt: 'Official Certificate of CPD Accreditation certifying that Medical Global Academy has achieved Dual CPD & Provider of Training Excellence status with The CPD Standards Office, provider number PDCD1106, valid 2026–2028',
  },
  {
    src: `${uploads}/2026/10/WhatsApp-Image-2026-10-17-at-5.58.43-PM.jpeg`,
    kind: 'paper',
    place: 'order-4 rotate-2 lg:order-3 lg:-ml-10 lg:rotate-3',
    title: 'ACTD Certificate of Accreditation',
    alt: 'American Council of Training and Development Certificate of Accreditation certifying Medical Global Academy as an accredited professional training institution, accreditation number GNA452N, valid until September 12, 2027',
  },
  {
    src: `${uploads}/2026/09/WhatsApp-Image-2026-09-24-at-12.17.06-PM.jpeg`,
    kind: 'seal',
    place: 'order-2 rotate-6 lg:order-4',
    title: 'ACTD Member Seal',
    href: 'https://www.actd.us/medicalglobalacademy/',
    alt: 'ACTD, American Council of Training and Development eagle seal',
  },
]

// The wording comes from the certificates above. Keep it in sync if a certificate is renewed.
const accreditationDetails = [
  {
    name: 'CPD Accreditation',
    body: 'Dual CPD & Provider of Training Excellence, awarded by The CPD Standards Office.',
    meta: 'Provider no. PDCD1106 · Valid 2026–2028',
  },
  {
    name: 'ACTD Accreditation',
    body: 'Accredited professional training institution, certified by the American Council of Training and Development.',
    meta: 'Accreditation no. GNA452N · Valid until 12 September 2027',
  },
]


// DRAFT COPY: text supplied by the academy, pending approval from each named doctor before
// publishing. Names are spelled exactly as provided.
// `course` (optional) names the program the doctor took; shown under the name.
// `qualification` is shown under the name only when filled in. Add it only once verified
// (e.g. 'MBBS, MD (Radiation Oncology)'); leave it '' otherwise.
const testimonials = [
  {
    name: 'Dr. Ananya Reddy',
    course: 'Fellowship in Adolescent and Young Adult Oncology',
    qualification: '',
    quote:
      "This fellowship filled a real gap in my practice. AYA oncology sits in an odd space between paediatric and adult protocols, and the modules were the first place I found that addressed fertility preservation, psychosocial support and survivorship planning specifically for this age group, not just adapted from adult guidelines. The case discussions helped me think through management decisions I'd been unsure about for years.",
  },
  {
    name: 'Dr. Siddharth Rao',
    course: 'Fellowship in Biological Cancer Therapy',
    qualification: '',
    quote:
      "I enrolled wanting to catch up on immunotherapy and targeted agents, since so much has changed since my MD. The structured modules on monoclonal antibodies, checkpoint inhibitors and CAR-T made a genuinely complex area approachable, and the case-based sessions tied the mechanisms back to actual treatment decisions. It's changed how I counsel patients on newer therapy options.",
  },
  {
    name: 'Dr. Priya Nair',
    course: 'Certificate in Dental Oncology',
    qualification: '',
    quote:
      "As a dental surgeon, oral cancer screening was something I handled with more instinct than structured knowledge. This certificate gave me a clear framework for early detection, staging awareness and referral pathways, and the faculty's clinical examples made the content stick. Short enough to finish alongside my practice, but thorough enough to actually change how I examine patients.",
  },
  {
    name: 'Dr. Kabir Malhotra',
    course: 'PG Diploma in Oncology',
    qualification: '',
    quote:
      "I wanted a broad foundation in oncology before deciding which sub-specialty fellowship to pursue, and this diploma gave me exactly that. The modules moved logically from cancer biology through to multidisciplinary management, and the pace worked well around my OPD schedule. It's also made the fellowship options much easier to choose between.",
  },
  {
    name: 'Dr. Meera Iyer',
    course: 'Certificate in Thoracic Oncology',
    qualification: '',
    quote:
      "Lung cancer cases had become a growing part of my practice, and I needed structured, current knowledge rather than scattered reading. The course covered staging, multidisciplinary treatment planning and newer systemic therapies in a way that was easy to apply directly to my patients. The case discussions on borderline-resectable cases were particularly useful.",
  },
]

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-haze-50 pt-10 md:pt-16 xl:flex xl:items-center xl:py-8">
      {/* One soft lavender wash bleeding in from the bottom-left corner: decoration only. */}
      <div
        aria-hidden="true"
        className="absolute -bottom-56 -left-56 -z-10 size-144 rounded-full bg-lilac-300/45 blur-3xl"
      />

      <div className="fern-frame relative z-10 grid gap-10 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        {/* @container: the course-type bar goes side by side only when this column is wide enough for it. */}
        <div className="@container min-w-0">
          <h1 className="text-h1 leading-[1.14] font-bold text-fern-900 sm:text-display sm:leading-[1.14] lg:text-h1 lg:leading-[1.14] motion-safe:animate-wipe-in motion-safe:[animation-delay:120ms]">
            <span className="block">
              Master{' '}
              <Accent tone="text-maroon-700" typing>
                Oncology.
              </Accent>
            </span>{' '}
            {/* The space keeps the two lines apart in the heading's text (search results, screen readers). */}
            <span className="block">
              Lead{' '}
              <span className="relative inline-block">
                with
                {/* Orange swoosh under "with". */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 100 14"
                  preserveAspectRatio="none"
                  className="absolute bottom-[-0.1em] left-0 h-[0.2em] w-full text-ember-500"
                >
                  <path
                    d="M3 10 C 28 3, 62 2, 97 6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </span>{' '}
              <Accent tone="text-maroon-700">Confidence.</Accent>
            </span>
          </h1>
          <p className="mt-7 max-w-xl text-lead leading-relaxed text-navy-600 motion-safe:animate-wipe-in motion-safe:[animation-delay:240ms]">
            Explore accredited oncology courses for doctors and medical professionals — fellowships, PG Diplomas and
            certificate programs in cancer care, delivered online and in hybrid formats so you can learn without
            stepping away from practice.
          </p>

          <div className="mt-10 flex max-w-2xl flex-col gap-3 rounded-4xl border border-fern-900/10 bg-white p-3 shadow-[0_20px_44px_-26px_rgb(23_27_60/0.35)] motion-safe:animate-bloom motion-safe:[animation-delay:320ms] @lg:flex-row @lg:items-center @lg:justify-between @lg:rounded-full @lg:p-2 @lg:pl-5">
            <nav aria-label="Browse courses by type" className="flex flex-wrap items-center justify-center gap-x-1 gap-y-1">
              {courseTypeLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="rounded-full px-3 py-2 text-small font-semibold text-navy-600 transition-colors duration-300 hover:bg-haze-50 hover:text-fern-900"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <PillLink to="/courses" variant="pill-ember">
              Explore Courses
            </PillLink>
          </div>
          <ul className="mt-8 flex max-w-2xl flex-wrap gap-2.5">
            {heroTrust.map((item) => {
              const pill =
                'inline-flex items-center gap-2 rounded-full border border-fern-900/10 bg-white px-4 py-2 text-small font-semibold text-fern-900 shadow-[0_6px_16px_-10px_rgb(23_27_60/0.35)]'
              const content = (
                <>
                  <Icon path={item.icon} className="size-4 shrink-0 text-ember-500" strokeWidth={2} />
                  {item.label}
                </>
              )
              return (
                <li key={item.label} className={item.phoneFirst ? 'max-sm:-order-1' : ''}>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${pill} transition-colors duration-300 hover:border-ember-500/40 hover:text-maroon-700`}
                    >
                      {content}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <span className={pill}>{content}</span>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
        {/* Empty right column on xl+: the banner image below sits behind it and bleeds off the screen edge. */}
        <div aria-hidden="true" className="hidden xl:block" />
      </div>

      {/* The banner is 1600×645: the graphic (DNA, cell, microscope, test tubes, ribbon) fills its right half,
          x 800–1600, and its left half is a blank fade. The image is always right-anchored and its box is never
          narrower than that 800:645 graphic, so object-cover only ever trims the blank half: nothing on the
          right, top or bottom of the graphic is cut and its proportions are kept.
          Below xl: a full-width strip under the text (phones show exactly the graphic half).
          xl up: pinned to the right edge at the hero's full height, its width taken from that height at
          800:645; the faded left edge is masked into the page background. */}
      <div className="mt-10 motion-safe:animate-bloom motion-safe:[animation-delay:200ms] xl:absolute xl:inset-y-0 xl:right-0 xl:mt-0">
        <img
          src={heroImage}
          alt="A cancer cell under a targeting reticle beside a DNA double helix, a pink awareness ribbon, a microscope and test tubes"
          width="1600"
          height="645"
          fetchPriority="high"
          className="aspect-[800/645] w-full object-cover object-right sm:aspect-[1000/645] md:aspect-[1200/645] xl:aspect-[800/645] xl:h-full xl:w-auto xl:max-w-none xl:[mask-image:linear-gradient(to_right,transparent,black_12%)]"
        />
      </div>
    </section>
  )
}

function NumbersBand() {
  return (
    <section aria-label="Academy in numbers" className="bg-fern-900 text-cream-50">
      <div className="fern-frame">
        {/* dt before dd, as a description list needs; flex-col-reverse shows the figure on top. */}
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col-reverse items-center justify-end gap-2 border-cream-50/15 px-3 py-8 text-center odd:border-r nth-[-n+2]:border-b md:py-12 lg:border-r lg:nth-[-n+2]:border-b-0 lg:last:border-r-0"
            >
              <dt className="text-caption font-bold uppercase tracking-[0.16em] text-fern-100 sm:text-small">
                {stat.label}
              </dt>
              <dd className="text-stat font-medium tabular-nums text-cream-50">
                {stat.value.toLocaleString('en-US')}
                <span className="text-coral-300">{stat.suffix}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function WhyBento() {
  return (
    <section aria-labelledby="why-heading" className="bg-cream-50 py-10 md:py-14">
      <div className="fern-frame">
        {/* One centred column, the same rhythm as the other MGA specialty sites: kicker and heading, the
            intro under them, then badges and the button. A side-by-side split left the short heading
            sitting low in a mostly empty column. */}
        <Unveil className="mx-auto max-w-2xl text-center">
          <SectionTitle id="why-heading" kicker="Why Choose Us" align="text-center">
            Learn Oncology the Way <Accent>Specialists Teach It</Accent>
          </SectionTitle>
          <p className="mx-auto mt-4 max-w-xl text-lead leading-relaxed text-bark-600">
            Medical Global Academy's oncology specialist courses are built for doctors who want real clinical
            confidence in cancer care, not just theory. As one of the more comprehensive oncology professional
            development courses available to MBBS graduates, our programs pair specialist-led teaching with
            tumour-board-style case discussions across diagnosis, staging and treatment planning.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <ul aria-label="Accreditations" className="flex flex-wrap justify-center gap-2">
              {['CPD', 'ACTD'].map((badge) => (
                <li
                  key={badge}
                  className="inline-flex items-center gap-1.5 rounded-full bg-lilac-100 px-3.5 py-2 text-small font-bold text-fern-950"
                >
                  <Icon path={shieldCheckPath} className="size-4" strokeWidth={2} />
                  {badge} Accredited
                </li>
              ))}
            </ul>
            <PillLink to="/courses" variant="pill-line">
              Explore Courses
            </PillLink>
          </div>
        </Unveil>

        {/* Six cards, one design: same white card, border, shadow, padding, icon and text colours, and no
            per-card hover highlight. Even grid; grid rows stretch every card to the tallest in its row (3 × 2
            on desktop, 2 columns on tablet, 1 on phones). The grid reveals as one block, so the cards never
            sit at different sizes mid-animation. */}
        <Unveil className="mt-10 md:mt-12">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="group/tile flex h-full flex-col rounded-2xl border border-cream-200 bg-white p-5 shadow-card md:p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-fern-900 text-cream-50 transition-transform duration-500 group-hover/tile:-rotate-6 motion-reduce:transition-none">
                    <Icon path={feature.icon} className="size-5" />
                  </span>
                  <h3 className="text-h5 font-medium text-balance text-fern-950">{feature.title}</h3>
                </div>
                <p className="mt-3 text-small leading-relaxed text-bark-600">{feature.description}</p>
              </article>
            ))}
          </div>
        </Unveil>
      </div>
    </section>
  )
}

// Tracks which ways a carousel can still scroll, and scrolls it on arrow clicks (Courses and Hospitals).
// By default an arrow moves one card and stops at the ends. `byPage` moves by every card that fits in
// view instead (5 on desktop, fewer on smaller screens); `loop` makes the arrows wrap from the last
// card back to the first and from the first to the last.
function useHorizontalRail(itemCount, { byPage = false, loop = false } = {}) {
  const railRef = useRef(null)
  const [canScroll, setCanScroll] = useState({ back: false, forward: false })

  useEffect(() => {
    const rail = railRef.current
    if (!rail) return

    const measure = () => {
      const back = rail.scrollLeft > 4
      const forward = rail.scrollLeft + rail.clientWidth < rail.scrollWidth - 4
      // Only re-render when this changes: the hospital rail now scrolls on every frame.
      setCanScroll((prev) => (prev.back === back && prev.forward === forward ? prev : { back, forward }))
    }

    // The observer also fires once on start, which sets the first state.
    const observer = new ResizeObserver(measure)
    observer.observe(rail)
    rail.addEventListener('scroll', measure, { passive: true })
    return () => {
      observer.disconnect()
      rail.removeEventListener('scroll', measure)
    }
  }, [itemCount])

  const cardStep = (rail) => rail.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(rail).columnGap)

  const scrollRail = (direction) => {
    const rail = railRef.current
    const behavior = prefersReducedMotion() ? 'auto' : 'smooth'
    const step = cardStep(rail)
    // Whole cards in view; the gap after the last one is added so a row that fits exactly counts in full.
    const perPage = byPage
      ? Math.max(1, Math.floor((rail.clientWidth + parseFloat(getComputedStyle(rail).columnGap)) / step + 0.05))
      : 1
    const maxScroll = rail.scrollWidth - rail.clientWidth
    if (loop && direction > 0 && rail.scrollLeft >= maxScroll - 4) return rail.scrollTo({ left: 0, behavior })
    if (loop && direction < 0 && rail.scrollLeft <= 4) return rail.scrollTo({ left: maxScroll, behavior })
    rail.scrollBy({ left: direction * perPage * step, behavior })
  }

  // Swipe (touch) and click-and-drag (mouse) both move the rail under the pointer and, on release,
  // settle one card along if the drag passed the threshold, or back where it started if not. The
  // browser's own touch scrolling would snap a slow half-card swipe back, so the rail takes
  // horizontal touch itself (touch-action: pan-y) and leaves vertical page scrolling native.
  const drag = useRef(null)

  const onPointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    const rail = railRef.current
    drag.current = { pointerId: event.pointerId, startX: event.clientX, lastX: event.clientX, startScroll: rail.scrollLeft, moved: false }
  }

  const onPointerMove = (event) => {
    const state = drag.current
    if (!state || state.pointerId !== event.pointerId) return
    const rail = railRef.current
    state.lastX = event.clientX
    const dx = event.clientX - state.startX
    if (!state.moved) {
      if (Math.abs(dx) < DRAG_START_PX) return
      // Only now does it become a drag, so a plain click on a card still follows its link.
      state.moved = true
      rail.setPointerCapture(event.pointerId)
      rail.style.scrollSnapType = 'none'
      rail.style.cursor = 'grabbing'
    }
    rail.scrollLeft = state.startScroll - dx
  }

  const endDrag = (event) => {
    const state = drag.current
    if (!state || state.pointerId !== event.pointerId) return
    drag.current = null
    if (!state.moved) return

    const rail = railRef.current
    // A cancelled gesture (e.g. the browser took it over as a page scroll) springs back.
    const dx = event.type === 'pointercancel' ? 0 : state.lastX - state.startX
    const direction = Math.abs(dx) >= SWIPE_THRESHOLD_PX ? -Math.sign(dx) : 0
    const maxScroll = rail.scrollWidth - rail.clientWidth
    const target = Math.min(maxScroll, Math.max(0, state.startScroll + direction * cardStep(rail)))

    // Snapping stays off until the glide finishes, or it would yank the rail mid-animation.
    const restoreSnap = () => {
      clearTimeout(fallback)
      rail.removeEventListener('scrollend', restoreSnap)
      rail.style.scrollSnapType = ''
      rail.style.cursor = ''
    }
    const fallback = setTimeout(restoreSnap, 800)
    rail.addEventListener('scrollend', restoreSnap)
    rail.scrollTo({ left: target, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    if (Math.abs(rail.scrollLeft - target) < 1) restoreSnap()

    // The release would otherwise count as a click on whichever card link is under the cursor.
    const swallowClick = (clickEvent) => {
      clickEvent.preventDefault()
      clickEvent.stopPropagation()
    }
    rail.addEventListener('click', swallowClick, { capture: true, once: true })
    setTimeout(() => rail.removeEventListener('click', swallowClick, { capture: true }), 0)
  }

  const dragHandlers = {
    onPointerDown,
    onPointerMove,
    onPointerUp: endDrag,
    onPointerCancel: endDrag,
    // Stops the browser's own link/image drag-and-drop from hijacking the gesture.
    onDragStart: (event) => event.preventDefault(),
  }

  return { railRef, canScroll, scrollRail, dragHandlers }
}

// How long each course card stays before the next one comes in on its own (phones only).
const COURSE_AUTOPLAY_MS = 8000
// Below Tailwind's sm breakpoint: the widths where the rail shows one card at a time.
const PHONE_QUERY = '(max-width: 39.99rem)'

// By default (the courses rail): phones only, moves the rail one card along every 8 seconds, back to
// the first card after the last. The timer restarts whenever the rail moves (swipe, drag, keys, or
// autoplay itself), so a manual change gives the new card its full interval, as with the testimonials.
// It waits while a finger or mouse is down, while a mouse hovers, and while there is keyboard focus,
// and starts again `resumeMs` after that ends. Off for prefers-reduced-motion.
// Options: `intervalMs`; `resumeMs` (defaults to the interval); `phoneOnly: false` to run at every
// width; `advanceRef`, a ref to the function that moves the rail on (default: one card, wrapping); and
// `areaRef`, the element whose hover, press and focus pause it (default: the rail), e.g. one that also
// holds the arrows.
function useRailAutoplay(railRef, enabled, { intervalMs = COURSE_AUTOPLAY_MS, resumeMs, phoneOnly = true, advanceRef, areaRef } = {}) {
  useEffect(() => {
    const rail = railRef.current
    const area = areaRef?.current ?? rail
    if (!enabled || !rail || !area) return

    const phone = phoneOnly ? window.matchMedia(PHONE_QUERY) : null
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const resumeDelay = resumeMs ?? intervalMs
    let timer
    let pressed = false
    let hovered = false
    let keyboardFocus = false

    const advance = () => {
      if (advanceRef?.current) {
        advanceRef.current()
        return
      }
      const maxScroll = rail.scrollWidth - rail.clientWidth
      if (rail.scrollLeft >= maxScroll - 4) {
        rail.scrollTo({ left: 0, behavior: 'smooth' })
      } else {
        const step = rail.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(rail).columnGap)
        rail.scrollBy({ left: step, behavior: 'smooth' })
      }
    }

    const restart = (delay = intervalMs) => {
      clearTimeout(timer)
      if ((phone && !phone.matches) || reducedMotion.matches || pressed || hovered || keyboardFocus) return
      timer = setTimeout(advance, delay)
    }
    const resume = () => restart(resumeDelay)

    // Pointer and focus events come from the area; scrolling only from the rail. (When the area is the
    // rail itself, both sets go on the same element.)
    const railListeners = { scroll: () => restart() }
    const listeners = {
      pointerdown: () => {
        pressed = true
        restart()
      },
      pointerup: () => {
        pressed = false
        resume()
      },
      pointercancel: () => {
        pressed = false
        resume()
      },
      // Mouse only: on touch screens a tap would count as a hover that never ends.
      pointerenter: (event) => {
        if (event.pointerType !== 'mouse') return
        hovered = true
        restart()
      },
      pointerleave: (event) => {
        if (event.pointerType !== 'mouse') return
        hovered = false
        resume()
      },
      // Keyboard focus only, for the same reason: tapping a card would otherwise stop autoplay for good.
      focusin: (event) => {
        keyboardFocus = event.target.matches(':focus-visible')
        // A tap or click also focuses the rail; that must not push the resume back to a full interval.
        if (keyboardFocus) restart()
        else resume()
      },
      focusout: (event) => {
        if (area.contains(event.relatedTarget)) return
        keyboardFocus = false
        resume()
      },
    }

    const onMediaChange = () => restart()
    for (const [name, listener] of Object.entries(railListeners)) rail.addEventListener(name, listener, { passive: true })
    for (const [name, listener] of Object.entries(listeners)) area.addEventListener(name, listener, { passive: true })
    phone?.addEventListener('change', onMediaChange)
    reducedMotion.addEventListener('change', onMediaChange)
    restart()

    return () => {
      clearTimeout(timer)
      for (const [name, listener] of Object.entries(railListeners)) rail.removeEventListener(name, listener)
      for (const [name, listener] of Object.entries(listeners)) area.removeEventListener(name, listener)
      phone?.removeEventListener('change', onMediaChange)
      reducedMotion.removeEventListener('change', onMediaChange)
    }
  }, [railRef, enabled, intervalMs, resumeMs, phoneOnly, advanceRef, areaRef])
}

// A drag has to travel this far before it counts as a swipe; anything shorter springs back.
const SWIPE_THRESHOLD_PX = 50
// Mouse movement below this is still treated as a click.
const DRAG_START_PX = 6

// Swipe (touch) and click-and-drag (mouse) for a carousel that changes slides rather than scrolling.
// Left goes to the next slide, right to the previous one. touch-action: pan-y on the element keeps
// vertical page scrolling native while handing horizontal finger movement to these handlers.
function useSwipe({ onNext, onPrevious }) {
  const start = useRef(null)

  const onPointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    // Buttons inside the area (the dots) keep working as buttons.
    if (event.target.closest('button, a')) return
    start.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY }
    if (event.pointerType === 'mouse') {
      // Stops the drag from selecting the quote text instead.
      event.preventDefault()
      event.currentTarget.setPointerCapture(event.pointerId)
    }
  }

  const finish = (event, cancelled) => {
    const origin = start.current
    if (!origin || origin.pointerId !== event.pointerId) return
    start.current = null
    if (cancelled) return
    const dx = event.clientX - origin.x
    const dy = event.clientY - origin.y
    if (Math.abs(dx) < SWIPE_THRESHOLD_PX || Math.abs(dx) < Math.abs(dy)) return
    if (dx < 0) onNext()
    else onPrevious()
  }

  return {
    onPointerDown,
    onPointerUp: (event) => finish(event, false),
    onPointerCancel: (event) => finish(event, true),
    onDragStart: (event) => event.preventDefault(),
  }
}

// `className` sets the size (and anything placement-specific); it defaults to the header arrows' size.
function RailArrow({ label, path, disabled, onClick, className = 'size-13' }) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={`${className} grid place-items-center rounded-full border-2 border-fern-900 text-fern-900 transition-colors duration-300 hover:bg-fern-900 hover:text-cream-50 disabled:cursor-not-allowed disabled:border-cream-200 disabled:bg-transparent disabled:text-bark-600/50`}
    >
      <Icon path={path} strokeWidth={2.2} />
    </button>
  )
}

function CourseCarousel() {
  // Below the fold: the list downloads after the page has loaded, so it does not delay the hero.
  const { status, courses } = useOncologyCourses({ afterLoad: true })
  const featured = getFeaturedCourses(courses)
  const { railRef, dragHandlers } = useHorizontalRail(status === 'ready' ? featured.length : 0)
  useRailAutoplay(railRef, status === 'ready' && featured.length > 1)

  // The Courses page explains a failed load, so Home just leaves this section out.
  if (status === 'error' || (status === 'ready' && featured.length === 0)) return null

  const slideClass = 'w-[86%] shrink-0 snap-start sm:w-[58%] md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]'

  return (
    <section aria-labelledby="courses-heading" className="rounded-t-[3rem] bg-cream-100 pb-8 pt-14 md:rounded-t-[5rem] md:pb-10 md:pt-20">
      <div className="fern-frame">
        <div className="flex flex-col items-center gap-6">
          <Unveil effect="left" className="w-full">
            <SectionTitle id="courses-heading" kicker="Start here" align="text-center">
              Featured Oncology <Accent>Courses</Accent>
            </SectionTitle>
            <p className="mx-auto mt-6 max-w-3xl text-center text-lead leading-relaxed text-bark-600">
              Browse our full catalogue of oncology training programs online — including cancer treatment courses
              for doctors such as Surgical Oncology, Hemato-Oncology and Medical Oncology fellowships.
            </p>
          </Unveil>
        </div>

        {/* Scrolling clips at the padding edge, so the padding leaves room for the cards' shadows and the
            negative margins cancel it out. scroll-pl matches pl, so cards still snap to the same place.
            The mask fades the outer 12px, or the shadow of the next hidden card shows as a hard edge there;
            it is off during keyboard focus because it would hide the focus outline. */}
        <ul
          ref={railRef}
          tabIndex={0}
          aria-label="Featured oncology courses, scroll sideways for more"
          aria-busy={status === 'loading'}
          {...(status === 'ready' ? dragHandlers : {})}
          className="no-scrollbar -ml-4 -mr-4 mt-8 flex snap-x snap-mandatory scroll-pl-4 gap-6 overflow-x-auto touch-pan-y pb-8 pl-4 pr-6 pt-5 select-none sm:-ml-6 sm:scroll-pl-6 sm:pl-6 sm:mask-[linear-gradient(to_right,transparent,black_12px,black_calc(100%-12px),transparent)] sm:focus-visible:mask-none"
        >
          {status === 'loading'
            ? Array.from({ length: 3 }, (_, index) => (
                <li key={index} className={slideClass}>
                  <CourseCardSkeleton />
                </li>
              ))
            : featured.map((course) => (
                <li key={course.slug} className={slideClass}>
                  <CourseCard course={course} />
                </li>
              ))}
        </ul>

        {status === 'ready' && (
          <div className="mt-2 flex justify-center">
            <PillLink to="/courses" variant="pill-fern">
              View All {courses.length} Courses
            </PillLink>
          </div>
        )}
      </div>
    </section>
  )
}

function PathwayTimeline() {
  return (
    <section aria-labelledby="pathway-heading" className="bg-cream-100 pb-14 pt-10 md:pb-24">
      <div className="fern-frame">
        <Unveil>
          <SectionTitle id="pathway-heading" kicker="Your Pathway" align="text-left lg:text-center">
            From Enrolment to <Accent>Certificate</Accent>
          </SectionTitle>
        </Unveil>

        {/* One journey in four steps. Phones: a vertical stepper (marker column + card, joined by a line).
            Tablet: two columns of equal-height cards. Desktop: one row, the markers strung on a single line.
            All four cards carry the same visual weight: one soft tint each. */}
        <div className="relative mt-12 lg:mt-16">
        {/* Desktop connector: from the first marker's centre to the last one's, behind the markers. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-[12.5%] top-7 hidden border-t-2 border-dashed border-fern-300 lg:block" />

        <ol className="grid gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-4 lg:gap-5">
          {pathwaySteps.map((step, index) => {
            const look = pathwayLooks[index]
            const last = index === pathwaySteps.length - 1

            return (
              <li key={step.num} className="relative">
                {!last && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-5 left-7 top-14 border-l-2 border-dashed border-fern-300 md:hidden"
                  />
                )}

                <Unveil effect="scale" delay={index * 110} className="h-full">
                  <div className="group/step grid h-full grid-cols-[3.5rem_1fr] gap-4 md:flex md:flex-col md:gap-5 lg:items-center">
                    <span
                      aria-hidden="true"
                      className={`relative z-10 grid size-14 shrink-0 place-items-center rounded-full ring-8 ring-cream-100 transition-transform duration-500 group-hover/step:-rotate-12 motion-reduce:transition-none md:hidden lg:grid ${look.marker}`}
                    >
                      <Icon path={step.icon} className="size-6" />
                    </span>

                    <article
                      className={`flex flex-1 flex-col rounded-[1.75rem] border p-6 shadow-[0_1px_2px_rgb(5_40_31/0.05),0_16px_36px_-24px_rgb(5_40_31/0.35)] transition-[translate,box-shadow] duration-300 motion-reduce:transition-none md:p-7 lg:self-stretch lg:group-hover/step:-translate-y-1 lg:group-hover/step:shadow-paper ${look.card}`}
                    >
                      {/* Tablet only: two columns leave no room for a connecting line, so the icon moves into the card. */}
                      <span
                        aria-hidden="true"
                        className={`mb-6 hidden size-11 place-items-center rounded-xl md:grid lg:hidden ${look.marker}`}
                      >
                        <Icon path={step.icon} className="size-5" />
                      </span>
                      <div className="flex items-start justify-between gap-4">
                        <span aria-hidden="true" className={`text-h2 font-medium leading-none ${look.number}`}>
                          {step.num}
                        </span>
                        <p className={`pt-1.5 text-caption font-bold uppercase tracking-[0.16em] ${look.label}`}>
                          <span className="sr-only">Step {index + 1}: </span>
                          {step.badge}
                        </p>
                      </div>
                      <h3 className={`mt-8 text-h4 font-medium ${look.title}`}>{step.title}</h3>
                      <p className={`mt-3 leading-relaxed ${look.body}`}>{step.description}</p>
                    </article>
                  </div>
                </Unveil>
              </li>
            )
          })}
        </ol>
        </div>
      </div>
    </section>
  )
}

function CertificateTile({ item, onOpen, onError }) {
  const isSeal = item.kind === 'seal'
  // Items with an href link out to the accreditor; the rest open in the lightbox.
  const Tile = item.href ? 'a' : 'button'
  const action = item.href
    ? {
        href: item.href,
        target: '_blank',
        rel: 'noopener noreferrer',
        'aria-label': `Verify ${item.title} on the accreditor's website (opens in a new tab)`,
      }
    : { type: 'button', onClick: () => onOpen(item), 'aria-label': `View ${item.title} in full size` }

  return (
    <div
      className={`${item.place} ${isSeal ? '' : 'w-full sm:w-auto'} transition-[rotate] duration-300 hover:z-10 hover:rotate-0 motion-reduce:transition-none`}
    >
      <Tile
        {...action}
        className={`group/paper relative block bg-white shadow-paper transition-transform duration-300 ease-out hover:scale-105 focus-visible:scale-105 motion-reduce:transition-none ${
          isSeal ? 'size-32 rounded-full p-3 sm:size-40 lg:size-36 xl:size-44' : 'aspect-[4/3] w-full rounded-lg p-2 sm:w-80 lg:w-72 xl:w-[23rem]'
        }`}
      >
        <img
          src={item.src}
          alt={item.alt}
          loading="lazy"
          decoding="async"
          onError={() => onError(item.src)}
          className={`size-full object-contain ${isSeal ? 'rounded-full' : ''}`}
        />
        <span
          aria-hidden="true"
          className={`absolute grid size-9 place-items-center rounded-full bg-coral-500 text-fern-950 transition-transform duration-300 group-hover/paper:rotate-90 motion-reduce:transition-none ${
            isSeal ? '-right-1 -top-1' : 'right-5 top-4'
          }`}
        >
          <Icon path="M12 5v14 M5 12h14" className="size-4" strokeWidth={2.6} />
        </span>
      </Tile>
    </div>
  )
}

function CredentialsStrip() {
  const [openItem, setOpenItem] = useState(null)
  const [failed, setFailed] = useState(() => new Set())
  const closeLightbox = useCallback(() => setOpenItem(null), [])

  const markFailed = (src) => setFailed((prev) => new Set(prev).add(src))
  const items = accreditations.filter((item) => !failed.has(item.src))

  if (items.length === 0) return null

  return (
    <section id="accreditation" aria-labelledby="accreditation-heading" className="overflow-hidden bg-lilac-100 py-14 md:py-20">
      <div className="fern-frame">
        <Unveil className="mx-auto max-w-3xl text-center">
          <SectionTitle id="accreditation-heading" kicker="Accreditation" align="text-center">
            Globally Recognised &amp; <Accent>CPD/ACTD</Accent> Aligned Certification
          </SectionTitle>
          <p className="mt-6 text-lead leading-relaxed text-bark-600">
            Our accredited oncology courses online are backed by CPD accreditation and ACTD alignment. Open any
            badge or certificate below to view the official verification.
          </p>
        </Unveil>

        <Unveil effect="scale">
          <div className="mt-14 flex flex-wrap items-center justify-center gap-x-6 gap-y-8 lg:flex-nowrap lg:gap-x-4">
            {items.map((item) => (
              <CertificateTile key={item.src} item={item} onOpen={setOpenItem} onError={markFailed} />
            ))}
          </div>
        </Unveil>

        <ul className="mx-auto mt-16 grid max-w-5xl gap-4 md:grid-cols-2">
          {accreditationDetails.map((detail, index) => (
            <li key={detail.name}>
              <Unveil effect={index === 0 ? 'left' : 'right'} className="h-full">
                <div className="flex h-full flex-col rounded-[1.75rem] border border-lilac-300/70 bg-white p-7 md:p-8">
                  <h3 className="flex items-center gap-2.5 text-h4 font-medium text-fern-950">
                    <Icon path={shieldCheckPath} className="size-6 shrink-0 text-coral-700" strokeWidth={2} />
                    {detail.name}
                  </h3>
                  <p className="mt-3 flex-1 leading-relaxed text-bark-600">{detail.body}</p>
                  <p className="mt-5 self-start rounded-full bg-fern-50 px-3.5 py-1.5 text-small font-bold text-fern-800">
                    {detail.meta}
                  </p>
                </div>
              </Unveil>
            </li>
          ))}
        </ul>
      </div>
      <ImageLightbox item={openItem} onClose={closeLightbox} />
    </section>
  )
}

// A small square of dots for the faculty section's far corners (wider screens only).
function DotGrid({ className }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 120"
      className={`pointer-events-none absolute hidden size-28 fill-fern-900/12 md:block ${className}`}
    >
      {Array.from({ length: 36 }, (_, index) => (
        <circle key={index} cx={10 + (index % 6) * 20} cy={10 + Math.floor(index / 6) * 20} r="2" />
      ))}
    </svg>
  )
}

// A hairline across the bottom of the faculty section with one heartbeat blip in the middle.
function PulseDivider() {
  return (
    <div aria-hidden="true" className="mt-14 flex items-center md:mt-16">
      <span className="h-px flex-1 bg-cream-200" />
      <svg
        viewBox="0 0 120 32"
        className="h-8 w-28 shrink-0 fill-none stroke-coral-500"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M0 16h34l6-8 7 18 8-24 7 22 5-8h53" />
      </svg>
      <span className="h-px flex-1 bg-cream-200" />
    </div>
  )
}

// "Meet Our Faculty", in the site's fern and coral on the cream ground.
function FacultyPortraits() {
  return (
    <section aria-labelledby="faculty-heading" className="relative overflow-hidden bg-cream-50 py-14 md:py-20">
      <DotGrid className="left-6 top-8" />
      <DotGrid className="bottom-8 right-6" />
      <div className="fern-frame relative">
        <div className="mx-auto max-w-2xl text-center">
          {/* The pill and "Faculty" are one heading, read as "Meet our Faculty". */}
          <h2 id="faculty-heading">
            <span className="flex items-center justify-center gap-3">
              <span aria-hidden="true" className="h-px w-10 bg-coral-500 sm:w-14" />
              <span className="inline-flex items-center gap-2 rounded-full bg-fern-100 px-4 py-1.5 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-fern-950">
                <GraduationCap aria-hidden="true" strokeWidth={1.75} className="size-4" />
                Meet our
              </span>
              <span aria-hidden="true" className="h-px w-10 bg-coral-500 sm:w-14" />
            </span>
            <span className="mt-4 block text-h2 font-bold text-fern-950">Faculty</span>
            <span aria-hidden="true" className="mx-auto mt-4 block h-1 w-12 rounded-full bg-coral-500" />
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-balance text-lead leading-relaxed text-bark-600">
            Learn from experienced oncology specialists who are committed to your success.
          </p>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {oncologyDoctors.map((doctor) => (
            <li key={doctor.name}>
              <Unveil className="h-full">
                <FacultyCard doctor={doctor} headingLevel="h3" />
              </Unveil>
            </li>
          ))}
        </ul>
        <PulseDivider />
      </div>
    </section>
  )
}

const hospitalCardClass =
  'flex h-full flex-col items-center gap-3 rounded-2xl border border-cream-200 bg-white p-4 text-center shadow-card'

// Every card has the same 112×56 plate, whatever the logo's shape. Its padding leaves HospitalLogo's
// 104×48 logo area (LOGO_BOX there). The radius is in px because the fern theme turns the radius
// tokens (rounded-sm, -md, -xl) into pills or large curves.
const hospitalPlateClass = 'grid h-14 w-28 shrink-0 place-items-center overflow-hidden rounded-[12px] p-1'

// Three lines of room for every name, so all cards are the same height, the logos line up, and nothing
// jumps when the skeleton is replaced. The few longer names are cut with an ellipsis (full name on hover).
const hospitalNameClass = 'grid min-h-[3lh] w-full place-items-center text-h6 font-medium text-fern-900'

// Two cards across on phones, up to five on wide screens. The minimum keeps the plate whole on the
// narrowest phones.
const hospitalSlideClass =
  'w-[calc((100%-0.75rem)/2)] min-w-36 shrink-0 snap-start sm:w-[calc((100%-1rem)/2)] md:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-3rem)/4)] xl:w-[calc((100%-4rem)/5)]'

// The plate shows the hospital's logo, or its initial when there is no logo or the image fails to
// load (several logos are hot-linked from the hospitals' own sites). Until the logo is ready the
// plate stays plain white: no placeholder effect to clear.
function HospitalCard({ hospital }) {
  const [logoFailed, setLogoFailed] = useState(false)
  const showLogo = hospital.logo && !logoFailed

  return (
    <div className={hospitalCardClass}>
      <span
        aria-hidden="true"
        className={`${hospitalPlateClass} ${showLogo ? 'bg-white' : 'bg-fern-100 text-h4 font-bold text-fern-900'}`}
      >
        {showLogo ? <HospitalLogo src={hospital.logo} onError={() => setLogoFailed(true)} /> : hospital.name[0]}
      </span>
      <span className={hospitalNameClass} title={hospital.name}>
        <span className="line-clamp-3 text-balance">{hospital.name}</span>
      </span>
    </div>
  )
}

// The same card, empty, while the list loads, so the section keeps its height and nothing jumps.
function HospitalCardSkeleton() {
  return (
    <div aria-hidden="true" className={`${hospitalCardClass} motion-safe:animate-pulse`}>
      <span className={`${hospitalPlateClass} bg-fern-100`} />
      <span className={hospitalNameClass}>
        <span className="h-3 w-24 rounded-full bg-fern-100" />
      </span>
    </div>
  )
}

// Hospital rail: drifts left at a steady pace, with no stops. The list is rendered twice, and once the
// first copy has scrolled past, the rail moves back by its width. The copies are identical, so the loop
// has no visible seam. It pauses while a mouse is over the carousel (arrows included), while it is
// pressed, while it has keyboard focus and while it is off screen. It starts again RESUME_MS after a
// hover, press or focus ends, from wherever the arrows or a drag left it. Off for prefers-reduced-motion.
const HOSPITAL_SPEED_PX_PER_S = 40
const HOSPITAL_RESUME_MS = 2000

function useRailMarquee(railRef, areaRef, enabled, { speed = HOSPITAL_SPEED_PX_PER_S, resumeMs = HOSPITAL_RESUME_MS } = {}) {
  useEffect(() => {
    const rail = railRef.current
    const area = areaRef.current
    if (!enabled || !rail || !area) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let resumeTimer
    let last = 0
    let pos = 0 // kept as a float: browsers may round scrollLeft, which would stall slow speeds
    let pressed = false
    let hovered = false
    let keyboardFocus = false
    let onScreen = true

    // The width of one copy of the list: from its first card to the first card of the second copy.
    const loopWidth = () => {
      const copyStart = rail.children[rail.children.length / 2]
      return copyStart ? copyStart.offsetLeft - rail.firstElementChild.offsetLeft : 0
    }

    const tick = (now) => {
      const dt = Math.min(now - last, 100) / 1000 // after a stall, don't leap ahead
      last = now
      const width = loopWidth()
      pos += speed * dt
      if (pos >= width) pos -= width
      rail.scrollLeft = pos
      frame = requestAnimationFrame(tick)
    }

    const canRun = () =>
      !reducedMotion.matches && !pressed && !hovered && !keyboardFocus && onScreen && loopWidth() > rail.clientWidth
    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
    }
    const start = () => {
      if (frame || !canRun()) return
      // Start from wherever the arrows or a drag left the rail (the second copy maps back onto the first).
      pos = rail.scrollLeft % loopWidth()
      // Mandatory snapping would pull each small step back to a card edge.
      rail.style.scrollSnapType = 'none'
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }
    const update = (delay = 0) => {
      clearTimeout(resumeTimer)
      if (!canRun()) return stop()
      if (!frame) resumeTimer = setTimeout(start, delay)
    }
    const resume = () => update(resumeMs)

    const listeners = {
      pointerdown: () => {
        pressed = true
        update()
      },
      pointerup: () => {
        pressed = false
        resume()
      },
      pointercancel: () => {
        pressed = false
        resume()
      },
      // Mouse only: on touch screens a tap would count as a hover that never ends.
      pointerenter: (event) => {
        if (event.pointerType !== 'mouse') return
        hovered = true
        update()
      },
      pointerleave: (event) => {
        if (event.pointerType !== 'mouse') return
        hovered = false
        resume()
      },
      // Keyboard focus only, so tapping a card doesn't stop it for good.
      focusin: (event) => {
        keyboardFocus = event.target.matches(':focus-visible')
        if (keyboardFocus) update()
        else resume()
      },
      focusout: (event) => {
        if (area.contains(event.relatedTarget)) return
        keyboardFocus = false
        resume()
      },
    }
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      update()
    })
    const onMotionChange = () => update()

    for (const [name, listener] of Object.entries(listeners)) area.addEventListener(name, listener, { passive: true })
    reducedMotion.addEventListener('change', onMotionChange)
    visibility.observe(rail)

    return () => {
      stop()
      clearTimeout(resumeTimer)
      for (const [name, listener] of Object.entries(listeners)) area.removeEventListener(name, listener)
      reducedMotion.removeEventListener('change', onMotionChange)
      visibility.disconnect()
      rail.style.scrollSnapType = ''
    }
  }, [railRef, areaRef, enabled, speed, resumeMs])
}

function HospitalCarousel() {
  // Fetched after the first render, so the rest of the page never waits for it.
  const { hospitals, loading: listLoading } = useHospitals()
  // The logos are hot-linked from each hospital's site, some of them hundreds of KB, and every card
  // starts loading its logo as soon as it renders. So the cards render (and the logos download) only
  // once the section is about a screen away; until then it shows the skeleton.
  const [sectionRef, nearView] = useSeenOnce(0, '800px 0px')
  const loading = listLoading || !nearView
  const { railRef, canScroll, scrollRail, dragHandlers } = useHorizontalRail(loading ? 0 : hospitals.length, {
    byPage: true,
    loop: true,
  })
  // The arrows wrap around, so they are only off while loading or when every card already fits.
  const arrowsOff = loading || !(canScroll.back || canScroll.forward)

  // Continuous drift; see useRailMarquee. The carousel area (arrows included) pauses it on hover.
  const carouselRef = useRef(null)
  useRailMarquee(railRef, carouselRef, !arrowsOff)

  return (
    <section ref={sectionRef} aria-labelledby="hospitals-heading" className="bg-cream-100 py-12 md:py-16">
      {/* Edge to edge, with square corners since it meets the screen edges: the gradient band spans the
          full width; only its content is held to a readable width. */}
      <div className="relative isolate overflow-hidden bg-linear-to-br from-cream-50 to-fern-50 py-10 md:py-14">
        <div className="mx-auto w-full max-w-[100rem] px-4 sm:px-8 lg:px-12">
          {/* The Hero's soft background washes, positioned against the full-width band. */}
          <div aria-hidden="true" className="absolute -left-24 -top-24 -z-10 size-64 rounded-full bg-lilac-100/60 md:size-80" />
          <div aria-hidden="true" className="absolute -bottom-28 -right-24 -z-10 size-64 rounded-full bg-coral-100/60 md:size-80" />

          <SectionTitle id="hospitals-heading" kicker="Our Partners" align="text-center">
            Our <Accent>Hospital</Accent> Network
          </SectionTitle>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lead leading-relaxed text-bark-600">
            Learn from leading hospitals and healthcare institutions.
          </p>

          {loading && <p className="sr-only">Loading hospitals…</p>}
          {/* Arrows either side of the rail; on phones they sit under it, so the cards get the full width.
              The rail's py-8 is room for the card shadows, which it would otherwise cut off. Its ends fade
              out (mask, --fade wide) so the drifting cards don't end in a hard crop. */}
          <div
            ref={carouselRef}
            className="mt-2 grid grid-cols-2 items-center gap-x-3 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:-mb-4 sm:gap-x-4 md:mt-4"
          >
            <RailArrow
              label="Previous hospitals"
              path={backArrowPath}
              disabled={arrowsOff}
              onClick={() => scrollRail(-1)}
              className="row-start-2 size-13 justify-self-end sm:col-start-1 sm:row-start-1"
            />
            <ul
              ref={railRef}
              tabIndex={0}
              aria-label="Partner hospitals, scroll sideways for more"
              aria-busy={loading}
              {...(loading ? {} : dragHandlers)}
              className="no-scrollbar col-span-2 row-start-1 flex snap-x snap-mandatory gap-3 overflow-x-auto touch-pan-y py-8 select-none [--fade:1.5rem] mask-[linear-gradient(to_right,transparent,black_var(--fade),black_calc(100%-var(--fade)),transparent)] sm:col-span-1 sm:col-start-2 sm:gap-4 sm:[--fade:3rem]"
            >
              {loading
                ? Array.from({ length: 5 }, (_, index) => (
                    <li key={index} className={hospitalSlideClass}>
                      <HospitalCardSkeleton />
                    </li>
                  ))
                : // Twice over, for the seamless loop; screen readers and the keyboard skip the copy.
                  [...hospitals, ...hospitals].map((hospital, index) => {
                    const copy = index >= hospitals.length
                    return (
                      <li
                        key={`${copy ? 'copy:' : ''}${hospital.name}`}
                        aria-hidden={copy || undefined}
                        inert={copy || undefined}
                        className={hospitalSlideClass}
                      >
                        <HospitalCard hospital={hospital} />
                      </li>
                    )
                  })}
            </ul>
            <RailArrow
              label="Next hospitals"
              path={arrowPath}
              disabled={arrowsOff}
              onClick={() => scrollRail(1)}
              className="row-start-2 size-13 justify-self-start sm:col-start-3 sm:row-start-1"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

// How long each testimonial stays before the next one comes in on its own.
const QUOTE_AUTOPLAY_MS = 10000

function QuoteSlider() {
  const [active, setActive] = useState(0)
  // true when the current slide came from autoplay: screen readers are then not interrupted.
  const [autoAdvanced, setAutoAdvanced] = useState(false)
  // Hovered or focused: autoplay waits so nobody loses the quote they are reading.
  const [paused, setPaused] = useState(false)
  const total = testimonials.length
  const current = testimonials[active]
  const goTo = (index) => {
    setAutoAdvanced(false)
    setActive(index)
  }
  const showPrevious = () => goTo((active - 1 + total) % total)
  const showNext = () => goTo((active + 1) % total)
  const swipeHandlers = useSwipe({ onNext: showNext, onPrevious: showPrevious })

  // Runs again after every change, so a manual change also gives the new slide its full 10 seconds.
  // Reduced-motion users get no autoplay.
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setTimeout(() => {
      setAutoAdvanced(true)
      setActive((index) => (index + 1) % total)
    }, QUOTE_AUTOPLAY_MS)
    return () => clearTimeout(timer)
  }, [active, paused, total])

  const pauseHandlers = {
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: (event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false)
    },
  }

  // Left/Right arrow keys move the carousel while focus is on any of its controls.
  const onKeyDown = (event) => {
    if (event.key === 'ArrowLeft') showPrevious()
    else if (event.key === 'ArrowRight') showNext()
    else return
    event.preventDefault()
  }

  const pad = (n) => String(n).padStart(2, '0')

  return (
    <section aria-labelledby="testimonials-heading" className="bg-fern-50 py-14 md:py-20">
      <div className="fern-frame">
        <div
          role="group"
          aria-roledescription="carousel"
          aria-labelledby="testimonials-heading"
          onKeyDown={onKeyDown}
          {...pauseHandlers}
          className="mx-auto max-w-4xl"
        >
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-fern-100 pb-8">
            <h2 id="testimonials-heading" className="text-h2 font-medium text-fern-950">
              What Doctors Say
            </h2>
            {/* Below md these move into the card's bottom row, beside the dots. */}
            <div className="hidden gap-3 md:flex">
              <RailArrow label="Previous testimonial" path={backArrowPath} onClick={showPrevious} />
              <RailArrow label="Next testimonial" path={arrowPath} onClick={showNext} />
            </div>
          </div>

          {/* Screen readers hear which testimonial is now showing; the slides themselves stay quiet. */}
          <p aria-live={autoAdvanced ? 'off' : 'polite'} className="sr-only">
            Testimonial {active + 1} of {total}, by {current.name}
          </p>

          {/* The quote, its author and the dots sit on one quiet white card. */}
          {/* Swiping or dragging across the card changes the testimonial, like the arrows. */}
          <div
            {...swipeHandlers}
            className="relative mt-10 touch-pan-y rounded-[1.75rem] border border-fern-100 bg-white px-5 py-6 shadow-[0_24px_48px_-32px_rgb(5_40_31/0.35)] pointer-fine:cursor-grab pointer-fine:active:cursor-grabbing sm:p-10 md:mt-12 md:p-12"
          >
          <div className="grid gap-3 md:grid-cols-[3rem_1fr] md:gap-6">
            {/* The glyph only fills ~40% of its em box, so display size reads as an accent about 1.5× the quote's cap height. */}
            <span
              aria-hidden="true"
              className="block h-10 select-none text-display leading-[0.8] text-coral-500 md:h-auto"
            >
              “
            </span>
    
            {/* All slides share one grid cell, so the block is always as tall as the longest quote at the
                current width: switching never moves the dots or the section below, whatever the quote lengths. */}
            <div className="grid">
              {testimonials.map((testimonial, index) => {
                const shown = index === active

                return (
                  <figure
                    key={testimonial.name}
                    aria-hidden={!shown}
                    inert={!shown}
                    className={`[grid-area:1/1] transition-[opacity,translate,visibility] duration-500 ease-out motion-reduce:transition-none ${
                      shown ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-2 opacity-0'
                    }`}
                  >
                    <blockquote className="max-w-3xl text-lead font-normal leading-[1.75] text-pretty text-fern-950">
                      <p>{testimonial.quote}</p>
                    </blockquote>
                    <figcaption className="mt-6 flex items-center gap-3">
                      <span aria-hidden="true" className="h-px w-8 shrink-0 bg-coral-500" />
                      <span>
                        <span className="block text-h6 font-bold text-fern-900">{testimonial.name}</span>
                        {testimonial.course && (
                          <span className="mt-0.5 block text-small font-medium text-fern-700">
                            {testimonial.course}
                          </span>
                        )}
                        {testimonial.qualification && (
                          <span className="mt-0.5 block text-small font-medium text-fern-700">
                            {testimonial.qualification}
                          </span>
                        )}
                      </span>
                    </figcaption>
                  </figure>
                )
              })}
            </div>
          </div>

          {/* Indented to line up with the quote text (3rem mark column + 1.5rem gap); -ml-3 offsets the first
              dot's tap-target padding so the dot itself sits on that line. */}
          {/* Below md the header arrows move here, beside the dots, so they never cover the quote. */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-x-3 gap-y-3 border-t border-fern-100 pt-5 sm:gap-x-4 md:pl-[4.5rem]">
            <ul aria-label="Choose a testimonial" className="-ml-2.5 flex sm:-ml-3">
              {testimonials.map((testimonial, index) => (
                <li key={testimonial.name}>
                  <button
                    type="button"
                    onClick={() => goTo(index)}
                    aria-label={`Testimonial ${index + 1} of ${total}: ${testimonial.name}`}
                    aria-current={index === active || undefined}
                    className="group/dot grid size-7 place-items-center sm:size-8"
                  >
                    {/* Every dot is the same 8px circle in a 32px tap target, so spacing is even; colour marks the active one. */}
                    <span
                      className={`block size-2 rounded-full transition-colors duration-300 ${
                        index === active ? 'bg-fern-900' : 'bg-fern-300 group-hover/dot:bg-fern-600'
                      }`}
                    />
                  </button>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-4">
              {/* Phones drop the counter: the dots already show the position, and the arrows need the room. */}
              <p aria-hidden="true" className="hidden text-small font-medium tabular-nums tracking-widest text-fern-700 sm:block">
                {pad(active + 1)} / {pad(total)}
              </p>
              <div className="flex gap-2 md:hidden">
                <RailArrow label="Previous testimonial" path={backArrowPath} onClick={showPrevious} className="size-10" />
                <RailArrow label="Next testimonial" path={arrowPath} onClick={showNext} className="size-10" />
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function FaqPanel() {
  return (
    <section aria-labelledby="faq-heading" className="bg-cream-50 py-14 md:py-20">
      <div className="fern-frame grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div className="relative isolate lg:sticky lg:top-28 lg:self-start">
          {/* Faded award ribbon behind the heading: decoration only, like the Hero's soft washes. */}
          <div aria-hidden="true" className="pointer-events-none absolute -left-16 -top-12 -z-10 text-cream-200 opacity-70 lg:-left-24">
            <Icon path={ribbonPath} className="size-64 -rotate-12 lg:size-80" strokeWidth={1} />
          </div>
          <SectionTitle id="faq-heading" kicker="Good to know">
            {/* The space keeps the two lines apart in the heading's text (search results, screen readers). */}
            <span className="block">Frequently</span>{' '}
            <span className="block">
              <Accent>Asked Questions</Accent>
            </span>
          </SectionTitle>
          <p className="mt-6 max-w-md text-lead leading-relaxed text-bark-600">
            Find quick answers to common queries about our oncology courses.
          </p>
        </div>
        <FaqSection faqs={homeFaqs} variant="cards" />
      </div>
    </section>
  )
}

function ClosingCard() {
  return (
    <section aria-labelledby="cta-heading" className="bg-cream-50 pb-14 md:pb-20">
      <div className="fern-frame">
        <Unveil effect="scale">
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-linear-to-br from-fern-950 via-fern-800 to-fern-600 px-6 py-12 text-center text-cream-50 md:rounded-[3rem] md:px-12 md:py-16">
            <div aria-hidden="true" className="absolute -right-20 -top-24 -z-10 size-72 rounded-full bg-coral-500/80" />
            <div aria-hidden="true" className="absolute -bottom-28 -left-16 -z-10 size-72 rounded-full bg-lilac-300/25" />
            <h2 id="cta-heading" className="mx-auto max-w-3xl text-h2 font-medium">
              Ready to Deepen Your Oncology Knowledge?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lead leading-relaxed text-cream-50">
              Compare courses, or send us your question and we'll help you find the right fit among our oncology
              courses online.
            </p>
            {/* Equal-width buttons: full width (capped) when stacked on phones, side by side from 640px. */}
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row [&>a]:w-full [&>a]:max-w-xs sm:[&>a]:w-56">
              <PillLink to="/courses">Explore Courses</PillLink>
              <PillLink to="/contact" variant="pill-line-light">
                Contact Us
              </PillLink>
            </div>
          </div>
        </Unveil>
      </div>
    </section>
  )
}

// onClaimOffer opens the enquiry modal (in App.jsx) with the Christmas offer attached.
export default function Home({ onClaimOffer }) {
  return (
    <>
      <Seo
        title="Oncology Courses for Doctors | CPD-Accredited Learning"
        description="Explore oncology courses for doctors covering cancer biology, staging and treatment. Build clinical knowledge with flexible, CPD-accredited learning."
        canonical="https://oncologycourses.com/"
        robots="index, follow, max-image-preview:large"
      />
      <HomeJsonLd />

      <ChristmasOfferPopup onClaim={onClaimOffer} />
      <Hero />
      <NumbersBand />
      {/* Below the fold on first load: layout and paint are skipped until each nears the screen (cv-auto in index.css). */}
      <div className="cv-auto">
        <WhyBento />
      </div>
      <div className="cv-auto">
        <CourseCarousel />
      </div>
      {/* Same background as Courses above: the 2px overlap hides the hairline between the two, including at 125%/150% display scaling. */}
      <div className="cv-auto -mt-0.5">
        <PathwayTimeline />
      </div>
      <div className="cv-auto">
        <CredentialsStrip />
      </div>
      <div className="cv-auto">
        <FacultyPortraits />
      </div>
      <div className="cv-auto">
        <HospitalCarousel />
      </div>
      <div className="cv-auto">
        <QuoteSlider />
      </div>
      <div className="cv-auto">
        <FaqPanel />
      </div>
      <div className="cv-auto">
        <ClosingCard />
      </div>
    </>
  )
}
