import { Link } from 'react-router-dom'
import { Info } from 'lucide-react'
import { Accent, Kicker, PillLink, SectionTitle, Unveil } from '../components/FernKit.jsx'
import AboutJsonLd from '../components/AboutJsonLd.jsx'
import Icon from '../components/Icon.jsx'
import Seo from '../components/Seo.jsx'
import StatsCounter from '../components/StatsCounter.jsx'
import ValuesSection from '../components/ValuesSection.jsx'

// TODO: verify these company numbers before launch.
// icon = SVG path(s) drawn on a 24x24 grid (stroke icons)
const stats = [
  {
    icon: 'M6 3v6a4 4 0 008 0V3 M10 13v3a5 5 0 0010 0v-2 M20 14a2 2 0 100-4 2 2 0 000 4z',
    value: '200+',
    label: 'Practicing Physicians',
  },
  {
    icon: 'M4 19.5A2.5 2.5 0 016.5 17H20 M4 19.5A2.5 2.5 0 006.5 22H20V2H6.5A2.5 2.5 0 004 4.5v15z',
    value: '150+',
    label: 'Specialized Programs',
  },
  {
    icon: 'M6 18h8 M3 22h18 M14 22a7 7 0 100-14h-1 M9 14h2 M9 12a2 2 0 01-2-2V6h6v4a2 2 0 01-2 2z M12 6V3a1 1 0 00-1-1H9a1 1 0 00-1 1v3',
    value: '25+',
    label: 'Medical Specializations',
  },
  {
    icon: 'M12 3L2 8l10 5 10-5-10-5z M6 10.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-5.5',
    value: '10K+',
    label: 'Students Trained',
  },
  {
    // Calendar
    icon: 'M4 6h16v15H4z M4 10h16 M8 3v4 M16 3v4',
    value: '2020',
    label: 'Founded',
  },
]

// Hero "What we offer" items. Each line restates the hero copy; no new claims.
const offerings = [
  {
    title: 'PG Diplomas',
    // The course-type listing pages, as in courseTypeLinks (data/site.js).
    to: '/courses/pg-diploma',
    line: 'Built for the professional development of healthcare practitioners.',
    icon: 'M12 3L2 8l10 5 10-5-10-5z M6 10.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-5.5',
  },
  {
    title: 'Fellowships',
    to: '/courses/fellowship',
    line: 'Flexible learning with attending and non-attending classes.',
    icon: 'M12 15a4 4 0 100-8 4 4 0 000 8z M9 14.5L8 21l4-2 4 2-1-6.5',
  },
  {
    title: 'Certificates',
    to: '/courses/certificate',
    line: 'Pursue your education at your convenience, without compromising on quality.',
    icon: 'M6 3h9l4 4v14H6z M14 3v5h5 M9 13h7 M9 17h5',
  },
]

// The credibility badges under the Who We Are card.
const CHECK_ICON = 'M5 12.5l4.5 4.5L19 7.5'
const recognitions = [
  { label: 'CPD Accredited', icon: CHECK_ICON, look: 'bg-fern-900 text-cream-50 -rotate-6' },
  { label: 'ACTD Accredited', icon: CHECK_ICON, look: 'bg-coral-500 text-fern-950 rotate-3' },
  { label: 'Global Recognition', icon: CHECK_ICON, look: 'bg-white text-fern-900 -rotate-3' },
  { label: 'Established 2020', icon: 'M4 6h16v15H4z M4 10h16 M8 3v4 M16 3v4', look: 'bg-lilac-300 text-fern-950 -rotate-2' },
]

// Teaching approach steps. Describes how the programs are delivered; no outcome claims.
// TODO: confirm the faculty claim ("experienced specialists") with the academic team.
const approach = [
  {
    title: 'Case-Based Learning',
    line: 'Topics are taught through clinical cases, from presentation to management.',
    icon: 'M9 4h6v3H9z M7 5H5v15h14V5h-2 M9 12h6 M9 16h4',
  },
  {
    title: 'Specialist-Led Faculty',
    line: 'Sessions are led by experienced specialists in the field.',
    icon: 'M16 19v-1a4 4 0 00-4-4H7a4 4 0 00-4 4v1 M9.5 10a3 3 0 100-6 3 3 0 000 6z M21 19v-1a4 4 0 00-3-3.87 M16 4.13a3 3 0 010 5.74',
  },
  {
    title: 'Flexible Online Access',
    line: 'Live and recorded sessions you can fit around clinical work.',
    icon: 'M3 5h18v11H3z M8 20h8 M12 16v4',
  },
  {
    title: 'Certification',
    line: 'A certificate on completion, from a CPD and ACTD accredited provider.',
    icon: 'M12 15a6 6 0 100-12 6 6 0 000 12z M8.2 13.9L7 22l5-3 5 3-1.2-8.1',
  },
]

// Grouped from the live course API (the same name, category and department filter as
// oncologyCourseApi.js, checked 3 Nov 2026: all 21 oncology courses are listed). `courses` lists
// the slugs behind each group; `line` only repeats topics named in those course descriptions.
// TODO: confirm the six groups and their wording with the academic team.
const specializations = [
  {
    title: 'Core Oncology & Oncopathology',
    // "Learn more" opens the group's flagship course page
    to: '/courses/fellowship-in-oncology',
    line: 'Cancer biology, tumour pathology, chemotherapy, targeted therapy, immunotherapy and molecular diagnostics.',
    courses: [
      'fellowship-in-oncology',
      'pg-diploma-in-oncology',
      'certificate-in-oncology',
      'fellowship-in-oncopathology',
    ],
    // Cell: membrane and nucleus
    icon: 'M12 21a9 9 0 100-18 9 9 0 000 18z M12 15a3 3 0 100-6 3 3 0 000 6z',
  },
  {
    title: 'Surgical Oncology',
    // "Learn more" opens the group's flagship course page
    to: '/courses/fellowship-in-surgical-oncology',
    line: 'Principles of surgical oncology, tumour staging and preoperative assessment, including breast cancer and musculoskeletal tumours.',
    courses: [
      // TODO: surgery overlap. The first three are also shown on the surgery site; decide where they belong.
      'fellowship-in-surgical-oncology',
      'fellowship-in-oncosurgery',
      'fellowship-in-breast-onco-surgery',
      'fellowship-in-orthopedic-oncology',
    ],
    // Surgical scissors
    icon: 'M6 9a3 3 0 100-6 3 3 0 000 6z M6 21a3 3 0 100-6 3 3 0 000 6z M8.2 8.2L20 19 M8.2 15.8L20 5',
  },
  {
    title: 'Gynecologic Oncology',
    // "Learn more" opens the group's flagship course page
    to: '/courses/fellowship-in-gynecologic-oncology',
    line: 'Cervical, ovarian, endometrial, vulval and vaginal cancers, gestational trophoblastic malignancies and robotic surgery.',
    courses: [
      'fellowship-in-gynecologic-oncology',
      'fellowship-in-oncogynecology',
      'fellowship-in-robotic-gynaecological-oncology',
    ],
    // Awareness ribbon
    icon: 'M12 3a4 4 0 00-3 6.6L5 20l3 1 4-8 4 8 3-1-4-10.4A4 4 0 0012 3z',
  },
  {
    title: 'Hemato & Pediatric Oncology',
    // "Learn more" opens the group's flagship course page
    to: '/courses/fellowship-in-hemato-oncology',
    line: 'Blood disorders and cancers, and the diagnosis, evaluation and management of cancers in infants, children and adolescents.',
    courses: ['fellowship-in-hemato-oncology', 'fellowship-in-pediatric-oncology'],
    // Blood drop
    icon: 'M12 3s6.5 6.6 6.5 11a6.5 6.5 0 01-13 0C5.5 9.6 12 3 12 3z',
  },
  {
    title: 'Neuro-Oncology',
    // "Learn more" opens the group's flagship course page
    to: '/courses/fellowship-in-neuro-oncology',
    line: 'Brain and spinal cord tumours, and the long-term care of children and adolescents with CNS tumours.',
    // TODO: neurology overlap. Both match the neurology site's filter; decide where they belong.
    courses: ['fellowship-in-neuro-oncology', 'fellowship-in-pediatric-neuro-oncology'],
    // Brain: two lobes
    icon: 'M9 4a3 3 0 00-3 3 3 3 0 00-2 5 3 3 0 002 5 3 3 0 006 1V5a2 2 0 00-3-1z M15 4a3 3 0 013 3 3 3 0 012 5 3 3 0 01-2 5 3 3 0 01-6 1',
  },
  {
    title: 'Head & Neck, Thoracic & GI Oncology',
    // "Learn more" opens the group's flagship course page
    to: '/courses/fellowship-in-head-and-neck-oncosurgery',
    line: 'Oral, laryngeal and thyroid cancers, lung cancer and mesothelioma, and cancers of the esophagus, stomach, liver and pancreas.',
    courses: [
      // TODO: surgery overlap. This one is also shown on the surgery site; decide where it belongs.
      'fellowship-in-head-and-neck-oncosurgery',
      'fellowship-in-oral-oncology',
      'certificate-in-dental-oncology',
      'fellowship-in-thoracic-oncology',
      'certificate-in-thoracic-oncology',
      'fellowship-in-gastrointestinal-oncology',
    ],
    // Target: rings and crosshair
    icon: 'M12 21a9 9 0 100-18 9 9 0 000 18z M12 16a4 4 0 100-8 4 4 0 000 8z M12 1v4 M12 19v4 M1 12h4 M19 12h4',
  },
]

// TODO: confirm "Clinical Mentorship" is part of the oncology programs (company-level label kept as is).
const learningModes = [
  {
    label: 'Live Online Classes',
    line: 'Participate in interactive online sessions covering important oncology concepts, clinical developments and treatment approaches. Engage with faculty, discuss key topics and clarify your questions in a structured learning environment.',
    icon: 'M3 5h18v11H3z M8 20h8 M12 16v4 M10 8.5v4l3.5-2-3.5-2z',
    tint: 'bg-lilac-100',
    disc: 'bg-fern-900 text-cream-50',
  },
  {
    label: 'Self-Paced Learning',
    line: 'Learn at your own convenience with recorded lectures and accessible study resources. Revisit important topics, revise complex concepts and organise your learning around your clinical and professional schedule.',
    icon: 'M12 21a9 9 0 100-18 9 9 0 000 18z M12 7v5l3 2',
    tint: 'bg-coral-100',
    disc: 'bg-coral-500 text-fern-950',
  },
  {
    label: 'Clinical Mentorship',
    line: 'Strengthen your understanding of oncology through academic mentorship, case-based discussions and expert guidance. Explore clinical perspectives and develop a deeper understanding of cancer diagnosis and management.',
    icon: 'M16 19v-1a4 4 0 00-4-4H7a4 4 0 00-4 4v1 M9.5 10a3 3 0 100-6 3 3 0 000 6z M21 19v-1a4 4 0 00-3-3.87 M16 4.13a3 3 0 010 5.74',
    tint: 'bg-fern-100',
    disc: 'bg-fern-700 text-cream-50',
  },
]

const STETHOSCOPE_ICON = 'M6 3v6a4 4 0 008 0V3 M10 13v3a5 5 0 0010 0v-2 M20 14a2 2 0 100-4 2 2 0 000 4z'

// Eligibility groups, same degree lists as the Neurology site.
// TODO: confirm these apply to every oncology program, or link to per-course eligibility.
// TODO: confirm the `line` descriptions with the academic team too.
const eligibility = [
  {
    group: 'NMC',
    line: 'Doctors holding an NMC-recognised medical degree can enroll in our oncology courses.',
    degrees: ['MBBS', 'MD', 'MS', 'DGO', 'DCH', 'DNB', 'DM', 'MCh'],
    // Stethoscope (same icon as the "Practicing Physicians" stat)
    icon: STETHOSCOPE_ICON,
    disc: 'bg-fern-900 text-cream-50',
  },
  {
    group: 'AYUSH',
    line: 'Doctors holding an AYUSH degree (Ayurveda, Homeopathy or Unani) can enroll in eligible courses.',
    degrees: ['BAMS', 'BHMS', 'BUMS'],
    // Leaf
    icon: 'M11 20A7 7 0 014 13c0-5 4-9 16-10-1 12-5 16-10 16z M4 21c4-4 7-7 11-11',
    disc: 'bg-coral-500 text-fern-950',
  },
  {
    group: 'Dental',
    line: 'Dental graduates and postgraduates can enroll in courses open to the Dental stream.',
    degrees: ['BDS', 'MDS'],
    // Tooth
    icon: 'M12 5.5C10.5 4 8.5 3 6.5 3.5 4 4.2 3.5 7 4 9.5c.5 2.6 1.5 4.5 2 7 .4 2 1 4 2.3 4 1.6 0 1.7-3.5 2.2-5 .3-1 .7-1.5 1.5-1.5s1.2.5 1.5 1.5c.5 1.5.6 5 2.2 5 1.3 0 1.9-2 2.3-4 .5-2.5 1.5-4.4 2-7 .5-2.5 0-5.3-2.5-6-2-.5-4 .5-5.5 2z',
    disc: 'bg-fern-700 text-cream-50',
  },
]


// TODO: confirm the faculty wording with the academic team.
// The faculty row: the first five specialization groups, with the same icons as their cards
// and shorter labels so they fit under the circles.
const facultyLabels = {
  'Core Oncology & Oncopathology': 'Core Oncology',
  'Surgical Oncology': 'Surgical Oncology',
  'Gynecologic Oncology': 'Gynecologic Oncology',
  'Hemato & Pediatric Oncology': 'Hemato & Pediatric',
  'Neuro-Oncology': 'Neuro-Oncology',
}
const facultyAreas = specializations
  .filter((item) => facultyLabels[item.title])
  .map((item) => ({ label: facultyLabels[item.title], icon: item.icon }))

// Mission & Vision card badges: a bullseye and an eye
const MISSION_ICON = 'M12 21a9 9 0 100-18 9 9 0 000 18z M12 16a4 4 0 100-8 4 4 0 000 8z M12 12.5a.5.5 0 100-1 .5.5 0 000 1z'
const VISION_ICON = 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z M12 15a3 3 0 100-6 3 3 0 000 6z'

const steps = [
  { title: 'Choose your program', line: 'Browse Fellowship, PG Diploma and Certificate options in oncology.' },
  { title: 'Enroll online', line: 'Pick the attending or non-attending format that suits your schedule.' },
  { title: 'Learn your way', line: 'Online learning, live faculty-led sessions and recorded sessions where available.' },
  { title: 'Get certified', line: 'Complete your program and receive your certification.' },
]

// Double helix on a 1200x80 grid: two opposite waves joined by rungs. Built once at load.
const helixY = (x, flip) => (40 + 26 * flip * Math.sin((x / 200) * Math.PI * 2)).toFixed(1)
const helixPoints = Array.from({ length: 121 }, (_, index) => index * 10)
const helixStrand = (flip) =>
  helixPoints.map((x, index) => `${index === 0 ? 'M' : 'L'}${x} ${helixY(x, flip)}`).join(' ')
const helixRungs = helixPoints
  .filter((x) => x % 20 === 0)
  .map((x) => `M${x} ${helixY(x, 1)} L${x} ${helixY(x, -1)}`)
  .join(' ')

// slice keeps the helix undistorted; narrow screens show the middle part
function HelixRibbon({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 80"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      fill="none"
      strokeLinecap="round"
    >
      <path d={helixRungs} className="stroke-fern-300" strokeOpacity="0.6" strokeWidth="1.5" />
      <path d={helixStrand(-1)} className="stroke-fern-600" strokeWidth="2.5" />
      <path d={helixStrand(1)} className="stroke-coral-500" strokeWidth="2.5" />
    </svg>
  )
}

// 1. Hero: heading, lead and the three story cards (the first one tall on large screens)
function StoryIntro() {
  return (
    <div className="fern-frame">
      <div className="text-center">
        <div className="motion-safe:animate-wipe-in">
          <Kicker>About Us</Kicker>
        </div>
        <h1 className="mx-auto mt-4 text-h1 font-medium text-fern-950 motion-safe:animate-wipe-in motion-safe:[animation-delay:120ms]">
          <span className="block">About Medical</span>
          <Accent>Global Academy</Accent>
        </h1>
      </div>

      {/* TODO: verify the "200 doctors" and "150 programs" figures in this story (same as the stats). */}
      {/* The first paragraph is the lead; the other three sit in cards so the story doesn't read as one wall of text. */}
      {/* Above the fold, so this wipes in with the heading on first paint (a CSS animation) instead of
          waiting for <Unveil>'s scroll check: that wait held back the page's largest paint (LCP). */}
      <div className="mx-auto mt-10 max-w-5xl motion-safe:animate-wipe-in motion-safe:[animation-delay:360ms] md:mt-14">
        <p className="mx-auto max-w-3xl text-center text-lead leading-relaxed text-fern-950">
          Medical Global Academy is a leading platform for medical education in India, trusted by more than 200
          doctors and recognized for its commitment to excellence in healthcare training. Our courses are{' '}
          <strong className="font-bold text-fern-900">CPD &amp; ACTD accredited</strong>, ensuring high standards and
          credibility.
        </p>
        <div className="mt-10 grid gap-4 text-body leading-relaxed text-bark-600 lg:grid-cols-2 lg:[&>p:first-child]:row-span-2 [&>p]:rounded-[2rem] [&>p]:bg-white [&>p]:p-6 md:[&>p]:p-7">
          <p>
            We offer a diverse range of programs, including{' '}
            <strong className="font-bold text-fern-900">PG Diplomas</strong>,{' '}
            <strong className="font-bold text-fern-900">Fellowships</strong>, and{' '}
            <strong className="font-bold text-fern-900">Certificates</strong>, designed to meet the professional
            development needs of healthcare practitioners. Our extensive course catalog spans over 150 programs
            covering specialties such as Surgery, Neurology, Cardiology, Medicine, Oncology, Nephrology, Orthopedics,
            Obstetrics &amp; Gynecology, and many more. Whether you are seeking to enhance your expertise in a
            specific field or broaden your medical knowledge, Medical Global Academy has a course tailored to your
            goals.
          </p>
          <p>
            Understanding the demanding schedules of medical professionals, we provide{' '}
            <strong className="font-bold text-fern-900">flexible learning</strong> options with both attending and
            non-attending classes. This ensures that you can pursue your education at your convenience without
            compromising on quality.
          </p>
          <p>
            At Medical Global Academy, we are committed to empowering healthcare professionals with the knowledge and
            skills needed to excel in their careers and contribute to improved patient outcomes. Join us to advance
            your medical journey with courses designed to inspire growth, innovation, and excellence in healthcare.
          </p>
        </div>
      </div>
    </div>
  )
}

// 2. What We Offer: one icon card per course type, each opening its listing page
function WhatWeOffer() {
  return (
    <div className="fern-frame">
      <div className="mx-auto mt-16 max-w-5xl md:mt-20">
        {/* A kicker-style label for the list below, not a section title, so it is not an <h2>. */}
        <p id="offer-label" className="text-center text-h5 font-semibold text-coral-700">
          What we offer
        </p>
        <ul aria-labelledby="offer-label" className="mt-6 grid gap-4 lg:grid-cols-3">
          {offerings.map((item, index) => (
            <li key={item.title}>
              <Unveil effect="scale" delay={index * 90} className="h-full">
                <Link
                  to={item.to}
                  className="group/offer flex h-full items-center gap-4 rounded-[2rem] bg-white py-4 pl-4 pr-6 shadow-card transition-colors duration-300 hover:bg-fern-900"
                >
                  <span className="grid size-14 shrink-0 place-items-center rounded-full bg-coral-500 text-fern-950">
                    <Icon path={item.icon} className="size-6" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-h4 font-medium text-fern-950 transition-colors duration-300 group-hover/offer:text-cream-50">
                      {item.title}
                    </span>
                    <span className="mt-0.5 block text-small leading-snug text-bark-600 transition-colors duration-300 group-hover/offer:text-fern-100">
                      {item.line}
                    </span>
                  </span>
                </Link>
              </Unveil>
            </li>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <PillLink to="/courses">Explore Courses</PillLink>
        </div>
      </div>
    </div>
  )
}

// 3. Double-helix ribbon closing the hero panel (the specialty pill row was removed)
function HelixDivider() {
  return (
    <div className="mt-14 pb-12 md:mt-20 md:pb-16">
      <HelixRibbon className="h-16 w-full md:h-20" />
    </div>
  )
}

// 4. Institution stats: five tiles (the fifth spans both columns on phones)
function InstitutionStats() {
  return (
    <section aria-label="Academy in numbers" className="py-12 md:py-20">
      <div className="fern-frame">
        {/* TODO: verify these company numbers before launch. */}
        <dl className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
          {stats.map((stat, index) => (
            <Unveil
              key={stat.label}
              effect="scale"
              delay={index * 80}
              className="last:col-span-2 lg:last:col-span-1"
            >
              <div className="flex h-full flex-col items-center rounded-[2rem] border border-cream-200 bg-white px-3 py-6 text-center shadow-card transition-[translate,box-shadow,border-color] duration-300 sm:py-7 lg:hover:-translate-y-1 lg:hover:border-fern-300 lg:hover:shadow-paper motion-reduce:transition-none">
                <span className="grid size-10 place-items-center rounded-full bg-coral-100 text-coral-700">
                  <Icon path={stat.icon} className="size-5" />
                </span>
                <dd className="mt-3 text-stat font-medium tabular-nums text-fern-900">{stat.value}</dd>
                <dt className="mt-1.5 text-caption font-bold uppercase tracking-[0.16em] text-bark-600 sm:text-small">
                  {stat.label}
                </dt>
              </div>
            </Unveil>
          ))}
        </dl>
      </div>
    </section>
  )
}

// 5. Who We Are, with the Credibility & Recognition card and its badges
function WhoWeAre() {
  return (
    <section aria-labelledby="who-heading" className="pb-14 md:pb-24">
      <div className="fern-frame grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <Unveil effect="left">
          <SectionTitle id="who-heading" kicker="Who We Are">
            Advancing Oncology Education for <Accent>Modern Healthcare</Accent>
          </SectionTitle>
          {/* TODO: confirm the oncology wording and the faculty claim ("experienced specialists") with the academic team. */}
          <p className="mt-7 text-lead leading-relaxed text-bark-600">
            Medical Global Academy was founded on a commitment to clinical excellence. Our oncology programs are shaped
            around what doctors meet in practice, from clinical and surgical oncology to hemato-oncology, gynecologic
            oncology and neuro-oncology, with teaching from experienced specialists.
          </p>
          <p className="mt-4 text-lead leading-relaxed text-bark-600">
            We aim to bridge the gap between general medical training and oncology specialisation, giving doctors a
            structured, case-based path to deepen their understanding of cancer biology, tumour staging and
            multidisciplinary cancer care, through fellowships such as Oncology, Surgical Oncology and Hemato-Oncology.
          </p>
        </Unveil>

        <Unveil effect="right" className="relative isolate">
          <div
            aria-hidden="true"
            className="absolute -top-8 right-0 -z-10 size-56 sm:-right-6 rounded-[58%_42%_47%_53%/46%_56%_44%_54%] bg-coral-300 motion-safe:animate-morph sm:size-72"
          />
          <div className="rounded-[2.5rem] bg-lilac-100 p-7 pb-24 sm:p-10 sm:pb-28">
            <h3 className="text-h3 font-medium text-fern-950">Credibility &amp; Recognition</h3>
            <p className="mt-4 text-lead leading-relaxed text-bark-600">
              Our programs carry CPD and ACTD accreditation, so the qualifications you earn are recognised and support
              your continuing professional development wherever you practise.
            </p>
          </div>
          {/* Wraps to three badges over one on phones and desktop (one row on tablets), so each circle keeps a readable size. */}
          <ul className="-mt-16 flex flex-wrap justify-center gap-2 sm:-mt-20 sm:gap-4">
            {recognitions.map((badge, index) => (
              <li
                key={badge.label ?? `decor-${index}`}
                aria-hidden={badge.label ? undefined : 'true'}
                className={`relative grid size-[5.5rem] place-items-center rounded-full p-2 text-center shadow-paper transition-[rotate] duration-300 hover:rotate-0 motion-reduce:transition-none min-[360px]:size-26 sm:size-32 ${badge.look}`}
              >
                {badge.label && (
                  <>
                    <span
                      aria-hidden="true"
                      className="absolute inset-1 rounded-full border border-dashed border-current opacity-60 sm:inset-2"
                    />
                    <span className="flex max-w-[5.5rem] flex-col items-center gap-0.5 text-caption font-semibold leading-tight sm:gap-1 sm:text-small">
                      <Icon path={badge.icon} className="size-4 sm:size-5" strokeWidth={2.4} />
                      {badge.label}
                    </span>
                  </>
                )}
              </li>
            ))}
          </ul>
        </Unveil>
      </div>
    </section>
  )
}

// 7. Teaching approach: four static cards, two by two
function ApproachGrid() {
  return (
    <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:gap-4">
      {approach.map((step, index) => (
        <li key={step.title}>
          <Unveil effect="scale" delay={index * 90} className="h-full">
            <div className="group/step flex h-full flex-col gap-4 rounded-[1.75rem] bg-coral-100 p-6 sm:flex-row sm:items-start lg:p-7">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-coral-500 text-fern-950 transition-transform duration-500 group-hover/step:rotate-[18deg] motion-reduce:transition-none lg:size-14">
                <Icon path={step.icon} className="size-6 lg:size-7" strokeWidth={1.6} />
              </span>
              <div>
                <h3 className="text-h4 font-medium text-fern-950">{step.title}</h3>
                <p className="mt-2 text-small leading-relaxed text-bark-600">{step.line}</p>
              </div>
            </div>
          </Unveil>
        </li>
      ))}
    </ul>
  )
}

// 8. Our Faculty (new)
function FacultySection() {
  return (
    <section aria-labelledby="faculty-heading" className="pb-14 md:pb-20">
      <div className="fern-frame">
        <Unveil className="mx-auto max-w-3xl text-center">
          <SectionTitle id="faculty-heading" kicker="Our Faculty" align="text-center">
            Taught by <Accent>Experienced Specialists</Accent>
          </SectionTitle>
          {/* Wraps to three over two on phones; one row of five from sm up. */}
          <ul aria-label="Teaching areas" className="mx-auto mt-8 flex max-w-xs flex-wrap justify-center gap-x-2 gap-y-5 sm:max-w-none sm:gap-x-4">
            {facultyAreas.map((area, index) => (
              <li key={area.label} className="flex w-24 flex-col items-center gap-2 sm:w-28">
                <span
                  className={`grid size-14 place-items-center rounded-full border-4 border-cream-50 sm:size-16 ${
                    index % 2 === 0 ? 'bg-fern-900 text-cream-50' : 'bg-coral-500 text-fern-950'
                  }`}
                >
                  <Icon path={area.icon} className="size-6" />
                </span>
                <span className="text-small font-semibold leading-snug text-fern-900">{area.label}</span>
              </li>
            ))}
          </ul>
          {/* TODO: confirm the faculty wording with the academic team. */}
          <p className="mx-auto mt-8 max-w-2xl text-lead leading-relaxed text-bark-600">
            Our faculty teach across the areas doctors meet in everyday oncology practice, from clinical and surgical
            oncology to gynecologic, hemato-pediatric and neuro-oncology, with practical guidance on cancer staging and
            multidisciplinary tumour boards.
          </p>
        </Unveil>
      </div>
    </section>
  )
}

// 10. Specializations: six cards, each linking to its group's flagship course
function SpecializationGrid() {
  return (
    <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
      {specializations.map((item, index) => (
        <li key={item.title}>
          <Unveil effect="scale" delay={(index % 3) * 90} className="h-full">
            <div className="group/area flex h-full flex-col rounded-[1.5rem] border border-cream-200 bg-white p-5 shadow-card transition-[translate,box-shadow,border-color] duration-300 lg:p-6 lg:hover:-translate-y-1 lg:hover:border-fern-300 lg:hover:shadow-paper motion-reduce:transition-none">
              <span className="grid size-10 place-items-center rounded-full bg-fern-100 text-fern-900 transition-colors duration-300 group-hover/area:bg-coral-500 group-hover/area:text-fern-950">
                <Icon path={item.icon} className="size-5" />
              </span>
              <h3 className="mt-4 text-h5 font-medium text-fern-950">{item.title}</h3>
              <p className="mt-2 flex-1 text-small leading-relaxed text-bark-600">{item.line}</p>
              <Link
                to={item.to}
                className="group/more mt-4 inline-flex items-center gap-2 self-start text-button font-bold text-coral-700 hover:text-fern-900"
              >
                Learn more<span className="sr-only"> about {item.title}</span>
                <Icon
                  path="M5 12h14 M13 6l6 6-6 6"
                  className="size-4 transition-transform duration-300 group-hover/more:translate-x-1 motion-reduce:transition-none"
                  strokeWidth={2.4}
                />
              </Link>
            </div>
          </Unveil>
        </li>
      ))}
    </ul>
  )
}

// 12. How It Works (new): four numbered steps, joined by a dashed line on large screens
function HowItWorks() {
  return (
    <section aria-labelledby="steps-heading" className="mb-20 rounded-[3rem] bg-fern-50 py-14 md:mb-28 md:rounded-[5rem] md:py-20">
      <div className="fern-frame">
        <Unveil effect="left">
          <SectionTitle id="steps-heading" kicker="How It Works" align="text-center">
            Four Steps to Your <Accent>Certification</Accent>
          </SectionTitle>
        </Unveil>

        <ol className="relative mt-12 grid gap-4 sm:grid-cols-2 md:mt-16 lg:grid-cols-4 lg:gap-5">
          <li
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[12.5%] top-10 hidden border-t-2 border-dashed border-fern-300 lg:block"
          />
          {steps.map((step, index) => (
            <li key={step.title} className="relative">
              <Unveil effect="scale" delay={index * 90} className="h-full">
                <div className="flex h-full flex-col items-center rounded-[2rem] bg-white p-7 text-center lg:bg-transparent lg:p-2">
                  <span className="grid size-20 place-items-center rounded-full border-4 border-fern-50 bg-coral-500 text-h3 font-medium tabular-nums text-fern-950">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-6 text-h4 font-medium text-fern-950">{step.title}</h3>
                  <p className="mt-3 text-body leading-relaxed text-bark-600">{step.line}</p>
                </div>
              </Unveil>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default function About() {
  return (
    <>
      <Seo
        title="About Oncology Courses | Medical Oncology Education"
        description="Learn about Oncology Courses, our vision for medical education and commitment to helping doctors develop knowledge in cancer diagnosis and treatment."
        canonical="https://oncologycourses.com/about"
        robots="index, follow, max-image-preview:large"
      />
      <AboutJsonLd />

      {/* 1–3: hero, what we offer and the helix ribbon share the soft green panel */}
      <section className="overflow-hidden rounded-b-[3rem] bg-fern-50 pt-10 md:rounded-b-[5rem] md:pt-16">
        <StoryIntro />
        <WhatWeOffer />
        <HelixDivider />
      </section>

      <InstitutionStats />
      {/* No cv-auto here: its decorative blob reaches above the section, and cv-auto would clip it. */}
      <WhoWeAre />
      {/* From here down the sections start below the fold: layout and paint are skipped until each
          nears the screen (cv-auto in index.css). */}
      <div className="cv-auto">
        <ValuesSection />
      </div>

      <section aria-labelledby="approach-heading" className="cv-auto py-14 md:py-20">
        <div className="fern-frame">
          <Unveil effect="left">
            <SectionTitle id="approach-heading" kicker="Our Teaching Approach" align="text-center">
              How Our <Accent>Programs Work</Accent>
            </SectionTitle>
          </Unveil>
          <ApproachGrid />
        </div>
      </section>

      <div className="cv-auto">
        <FacultySection />
      </div>

      {/* 9: live counts from the course API (see hooks/useCourseStats.js) */}
      <div className="cv-auto">
        <StatsCounter />
      </div>

      <section aria-labelledby="areas-heading" className="cv-auto py-14 md:py-20">
        <div className="fern-frame">
          <Unveil effect="left">
            <SectionTitle id="areas-heading" kicker="Programs" align="text-center">
              High-Demand <Accent>Oncology Specializations</Accent>
            </SectionTitle>
          </Unveil>
          <SpecializationGrid />
          <div className="mt-10 text-center">
            <PillLink to="/courses" variant="pill-line">
              Browse all oncology courses
            </PillLink>
          </div>
        </div>
      </section>

      {/* A dashed frame holding one row-card per group, with its degrees as chips */}
      <section aria-labelledby="eligibility-heading" className="cv-auto pb-14 md:pb-20">
        <div className="fern-frame">
          <Unveil effect="left">
            <SectionTitle id="eligibility-heading" kicker="Eligibility" align="text-center">
              Who Can <Accent>Enroll</Accent>
            </SectionTitle>
          </Unveil>

          <div className="relative isolate mt-12 overflow-hidden rounded-[2rem] border-2 border-dashed border-fern-300 bg-white p-6 sm:p-8">
            <div
              aria-hidden="true"
              className="absolute -bottom-20 -left-16 -z-10 size-56 rounded-[58%_42%_47%_53%/46%_56%_44%_54%] bg-coral-300/20 motion-safe:animate-morph sm:size-72"
            />
            <div aria-hidden="true" className="absolute -right-10 -top-12 -z-10 text-fern-600 opacity-10">
              <Icon path={STETHOSCOPE_ICON} className="size-56 sm:size-72" strokeWidth={1.2} />
            </div>

            <ul className="grid gap-4">
              {eligibility.map((item) => (
                <li
                  key={item.group}
                  className="flex flex-col gap-4 rounded-[1.5rem] border border-cream-200 bg-white p-5 shadow-card sm:flex-row sm:items-center sm:justify-between sm:p-6"
                >
                  <div className="flex items-center gap-4">
                    <span className={`grid size-12 shrink-0 place-items-center rounded-full ${item.disc}`}>
                      <Icon path={item.icon} className="size-5" />
                    </span>
                    <div className="max-w-md">
                      <h3 className="text-h5 font-medium text-fern-950">{item.group}</h3>
                      <p className="mt-1 text-small leading-relaxed text-bark-600">{item.line}</p>
                    </div>
                  </div>
                  <ul
                    aria-label={`${item.group} degrees`}
                    className="flex flex-wrap gap-2 sm:w-2/5 sm:shrink-0 sm:justify-end xl:w-auto"
                  >
                    {item.degrees.map((degree) => (
                      <li
                        key={degree}
                        className="inline-flex items-center gap-1 rounded-full bg-fern-50 px-2.5 py-1 text-caption font-bold text-fern-900"
                      >
                        <Icon path={CHECK_ICON} className="size-3" strokeWidth={2.6} />
                        {degree}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-6 flex items-center gap-3 rounded-full bg-fern-50 px-5 py-3 text-small text-bark-600">
            <Info size={18} strokeWidth={2} aria-hidden="true" className="shrink-0 text-coral-700" />
            Eligibility can vary by program. Check the course page for its specific requirements.
          </p>
        </div>
      </section>

      <div className="cv-auto">
        <HowItWorks />
      </div>

      <section aria-labelledby="flexible-heading" className="cv-auto pb-14 md:pb-20">
        <div className="fern-frame">
          <Unveil className="mx-auto max-w-4xl text-center">
            <h2 id="flexible-heading" className="text-h2 font-medium text-fern-950">
              Designed for <Accent>Working Medical Professionals</Accent>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lead leading-relaxed text-bark-600">
              We know doctors don&apos;t have time to step away from practice. Our programs combine live sessions,
              recorded lectures and mentorship so you can build oncology knowledge on a schedule that works around your
              shifts.
            </p>
          </Unveil>

          <ul className="mt-12 grid gap-4 md:grid-cols-3 lg:gap-5">
            {learningModes.map((mode, index) => (
              <li key={mode.label}>
                <Unveil effect="scale" delay={index * 90} className="h-full">
                  <div
                    className={`group/mode flex h-full flex-col rounded-[1.75rem] border border-cream-200/60 p-6 shadow-card transition-shadow duration-300 hover:shadow-stamp lg:p-7 ${mode.tint}`}
                  >
                    <span
                      className={`grid size-11 place-items-center rounded-full transition-transform duration-500 group-hover/mode:rotate-[18deg] motion-reduce:transition-none ${mode.disc}`}
                    >
                      <Icon path={mode.icon} className="size-5" strokeWidth={1.5} />
                    </span>
                    <h3 className="mt-4 text-h4 font-medium text-fern-950">{mode.label}</h3>
                    <p className="mt-2 flex-1 text-small leading-relaxed text-bark-600">{mode.line}</p>
                  </div>
                </Unveil>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="mission-heading" className="cv-auto pb-14 md:pb-20">
        <div className="fern-frame">
          <Unveil effect="scale">
            <div className="relative isolate overflow-hidden rounded-[2rem] bg-linear-to-tr from-fern-950 via-fern-800 to-fern-600 px-6 py-12 text-center text-cream-50 md:rounded-[3rem] md:px-10 md:py-16">
              <div aria-hidden="true" className="absolute -bottom-24 -right-16 -z-10 size-72 rounded-full bg-coral-500/80" />
              <div aria-hidden="true" className="absolute -left-20 -top-24 -z-10 size-72 rounded-full bg-lilac-300/25" />
              <Kicker tone="text-coral-300">Mission &amp; Vision</Kicker>
              <h2 id="mission-heading" className="mx-auto mt-4 max-w-4xl text-h2 font-medium">
                Empowering <Accent tone="text-coral-300">Oncology</Accent> Excellence
              </h2>
              {/* TODO: confirm the oncology mission and vision wording with the academic team. */}
              <div className="mx-auto mt-8 grid max-w-4xl gap-3 text-left md:grid-cols-2">
                <div className="rounded-[1.5rem] border border-cream-50/15 bg-fern-950/30 p-5 md:p-6">
                  <span className="grid size-10 place-items-center rounded-full bg-cream-50/10 text-coral-300 ring-1 ring-cream-50/15">
                    <Icon path={MISSION_ICON} className="size-5" />
                  </span>
                  <h3 className="mt-4 text-h5 font-medium text-coral-300">Our Mission</h3>
                  <p className="mt-2 text-body leading-relaxed text-cream-50">
                    Our mission is to equip healthcare professionals with the oncology knowledge, clinical judgement and
                    confidence they need to deliver better care for every patient they treat.
                  </p>
                </div>
                <div className="rounded-[1.5rem] border border-cream-50/15 bg-fern-950/30 p-5 md:p-6">
                  <span className="grid size-10 place-items-center rounded-full bg-cream-50/10 text-coral-300 ring-1 ring-cream-50/15">
                    <Icon path={VISION_ICON} className="size-5" />
                  </span>
                  <h3 className="mt-4 text-h5 font-medium text-coral-300">Our Vision</h3>
                  <p className="mt-2 text-body leading-relaxed text-cream-50">
                    To be a trusted name in oncology education, helping every doctor diagnose and treat cancer with
                    confidence.
                  </p>
                </div>
              </div>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <PillLink to="/courses">Enroll Today</PillLink>
                <Link to="/contact" className="pill-line-light">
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
