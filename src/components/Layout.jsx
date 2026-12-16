import { Suspense, useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { DUMMY_MARKER, SHOW_DUMMY_BANNER } from '../data/site.js'
import { isCourseListPath } from '../data/courseTypes.js'
import Breadcrumbs from './Breadcrumbs.jsx'
import Footer from './Footer.jsx'
import Header from './Header.jsx'

// Every page uses the fern brand except the course detail pages, which are not redesigned yet.
// Listing the exceptions (not the fern pages) means the 404 page, which can be at any path, is fern too.
// The course-type listings (/courses/fellowship …) share the prefix but are the fern Courses page.
const CLASSIC_PREFIXES = ['/courses/']

// enquiryModal: the site's one enquiry modal, created in App.jsx, which holds its state.
export default function Layout({ onEnquire, enquiryModal }) {
  const { pathname } = useLocation()
  const isFern = isCourseListPath(pathname) || !CLASSIC_PREFIXES.some((prefix) => pathname.startsWith(prefix))

  // A link to a section (#cookies) is left to the page, which scrolls to that section.
  // Switching the course-type filter changes the path (/courses → /courses/fellowship) but stays on
  // the same page, so the visitor keeps their place in the list.
  const previousPath = useRef(pathname)
  useEffect(() => {
    const filterChange = isCourseListPath(previousPath.current) && isCourseListPath(pathname)
    previousPath.current = pathname
    if (filterChange || window.location.hash) return
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <div className={`flex min-h-screen flex-col ${isFern ? 'theme-fern' : ''}`}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-sm focus:bg-white focus:px-4 focus:py-2 focus:font-semibold"
      >
        Skip to content
      </a>
      {SHOW_DUMMY_BANNER && (
        <p className="bg-accent-100 px-5 py-1.5 text-center text-caption font-semibold text-accent-700">
          {DUMMY_MARKER}
        </p>
      )}
      <Header onEnquire={onEnquire} />
      {/* Same container as the page below it: fern pages use fern-frame, the others page-gutter */}
      <Breadcrumbs frameClass={isFern ? 'fern-frame' : 'page-gutter'} />
      <main id="main" className="flex-1">
        {/* Pages are lazy-loaded (App.jsx). While a page's chunk downloads, this screen-tall placeholder
            keeps the footer below the fold, so it does not jump down when the page arrives (layout shift). */}
        <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      {enquiryModal}
    </div>
  )
}
