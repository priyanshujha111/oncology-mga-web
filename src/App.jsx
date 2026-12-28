import { lazy, useCallback, useState } from 'react'
import { Navigate, Route, Routes, useParams } from 'react-router-dom'
import EnquiryModal from './components/EnquiryModal.jsx'
import Layout from './components/Layout.jsx'
import { COURSE_TYPE_SLUGS } from './data/courseTypes.js'
import { markEnquiryShown } from './data/enquiryShown.js'

// Each page is its own JS chunk, downloaded only when that page is visited, so (for example) the
// About page does not load the Home page's code. Layout shows a placeholder while a chunk loads.
const About = lazy(() => import('./pages/About.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))
const CourseDetail = lazy(() => import('./pages/CourseDetail.jsx'))
const Courses = lazy(() => import('./pages/Courses.jsx'))
const Doctor = lazy(() => import('./pages/Doctor.jsx'))
const Home = lazy(() => import('./pages/Home.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy.jsx'))
const RefundPolicy = lazy(() => import('./pages/RefundPolicy.jsx'))
const Sitemap = lazy(() => import('./pages/Sitemap.jsx'))
const Terms = lazy(() => import('./pages/Terms.jsx'))

// Keeps old /programs links working.
function ProgramRedirect() {
  const { slug } = useParams()
  return <Navigate to={`/courses/${slug}`} replace />
}

export default function App() {
  // The one enquiry modal, opened by the Header.
  const [enquiryOpen, setEnquiryOpen] = useState(false)
  const openEnquiry = useCallback(() => {
    markEnquiryShown()
    setEnquiryOpen(true)
  }, [])
  const closeEnquiry = useCallback(() => setEnquiryOpen(false), [])

  // Layout places it inside its theme wrapper, so the modal keeps the fern brand on fern pages.
  const enquiryModal = <EnquiryModal open={enquiryOpen} onClose={closeEnquiry} />

  return (
    <Routes>
      <Route element={<Layout onEnquire={openEnquiry} enquiryModal={enquiryModal} />}>
        <Route index element={<Home />} />
        <Route path="courses" element={<Courses />} />
        {/* One listing page per course type (/courses/fellowship …). A fixed path outranks :slug below,
            so these win over a course page. Same Courses element, so moving between them keeps its
            state (the search box) rather than starting the page again. */}
        {Object.values(COURSE_TYPE_SLUGS).map((typeSlug) => (
          <Route key={typeSlug} path={`courses/${typeSlug}`} element={<Courses typeSlug={typeSlug} />} />
        ))}
        <Route path="courses/:slug" element={<CourseDetail />} />
        <Route path="programs" element={<Navigate to="/courses" replace />} />
        <Route path="programs/:slug" element={<ProgramRedirect />} />
        <Route path="doctor" element={<Doctor />} />
        {/* The plural is an easy guess; send it to the real page instead of the 404. */}
        <Route path="doctors" element={<Navigate to="/doctor" replace />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy-policy" element={<PrivacyPolicy />} />
        <Route path="terms" element={<Terms />} />
        <Route path="refund" element={<RefundPolicy />} />
        <Route path="sitemap" element={<Sitemap />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
