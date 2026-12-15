import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navLinks, site } from '../data/site.js'
import EnquiryModal from './EnquiryModal.jsx'

const SCROLL_THRESHOLD = 12

// The enquiry modal opens once per browser session on its own, 10s after the visitor arrives.
// Any opening (auto or the button) sets the flag, so it never auto-opens again that session.
const AUTO_ENQUIRY_KEY = 'enquiryModalShown'
const AUTO_ENQUIRY_DELAY_MS = 10_000
// If another dialog (sign-in, image lightbox) is open at that moment, wait and try again.
const AUTO_ENQUIRY_RETRY_MS = 3_000
// The Contact page already shows the same form inline, so it never auto-opens there.
const AUTO_ENQUIRY_SKIP_PATH = '/contact'

// sessionStorage can throw (storage disabled); then it simply behaves as not yet shown.
function enquiryAlreadyShown() {
  try {
    return sessionStorage.getItem(AUTO_ENQUIRY_KEY) === '1'
  } catch {
    return false
  }
}

function markEnquiryShown() {
  try {
    sessionStorage.setItem(AUTO_ENQUIRY_KEY, '1')
  } catch {
    // Storage unavailable: nothing to remember.
  }
}

const MOBILE_MENU_ID = 'primary-nav'

const linkBase = 'border-b-2 pb-1 text-small font-medium uppercase tracking-[0.15em] transition-colors duration-200'

// `solid` = white bar (scrolled, other pages, or mobile menu open); otherwise the dark bar at the top of Home
function navClass(solid) {
  return ({ isActive }) => {
    if (isActive) {
      return `${linkBase} border-accent-500 ${solid ? 'text-primary-900' : 'text-white'}`
    }
    return `${linkBase} border-transparent ${
      solid ? 'text-ink-600 hover:text-primary-900' : 'text-white/75 hover:text-white'
    }`
  }
}

const buttonBase =
  'inline-flex h-10 items-center justify-center rounded-sm px-6 text-small font-semibold whitespace-nowrap transition-colors duration-200'

export default function Header() {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [logoFailed, setLogoFailed] = useState(false)
  const [enquiryOpen, setEnquiryOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const closeEnquiry = useCallback(() => setEnquiryOpen(false), [])
  const openEnquiry = useCallback(() => {
    markEnquiryShown()
    setMenuOpen(false)
    setEnquiryOpen(true)
  }, [])

  // Read by the timer below, which is set up once and so can't see later route changes itself.
  const pathnameRef = useRef(pathname)
  useEffect(() => {
    pathnameRef.current = pathname
  }, [pathname])

  // Header stays mounted across page changes, so this runs once per visit, not once per page.
  useEffect(() => {
    if (enquiryAlreadyShown()) return
    let timer
    const tryOpen = () => {
      if (enquiryAlreadyShown()) return // opened from the button in the meantime
      // On Contact (or behind another dialog): wait, and open once the visitor is elsewhere.
      const onContact = pathnameRef.current.replace(/\/+$/, '') === AUTO_ENQUIRY_SKIP_PATH
      if (onContact || document.querySelector('dialog[open]')) {
        timer = setTimeout(tryOpen, AUTO_ENQUIRY_RETRY_MS)
        return
      }
      openEnquiry()
    }
    timer = setTimeout(tryOpen, AUTO_ENQUIRY_DELAY_MS)
    return () => clearTimeout(timer)
  }, [openEnquiry])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD)
    onScroll() // A reload can start part-way down the page.
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu on any route change (back/forward, links outside the menu).
  // Done during render, not in an effect, so there's no extra render with the menu still open.
  const [menuPath, setMenuPath] = useState(pathname)
  if (menuPath !== pathname) {
    setMenuPath(pathname)
    setMenuOpen(false)
  }

  // While the mobile menu is open: lock page scroll and close on Escape
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event) => event.key === 'Escape' && setMenuOpen(false)
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [menuOpen])

  const solid = pathname !== '/' || scrolled || menuOpen
  const textColor = solid ? 'text-primary-900' : 'text-white'

  const navItems = navLinks.map((link) => (
    <NavLink key={link.to} to={link.to} end={link.to === '/'} onClick={closeMenu} className={navClass(solid)}>
      {link.label}
    </NavLink>
  ))

  const enquiryButton = (
    <button
      type="button"
      onClick={openEnquiry}
      className={`${buttonBase} border border-accent-500 bg-accent-500 text-ink-900 hover:border-accent-300 hover:bg-accent-300`}
    >
      Enquiry Now
    </button>
  )

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          solid ? 'border-mist-200 bg-white shadow-sm' : 'border-white/10 bg-primary-900'
        }`}
      >
        <div className="page-gutter flex items-center justify-between py-3 md:py-4 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-8 xl:grid-cols-[auto_auto_1fr] xl:gap-8">
          <Link
            to="/"
            onClick={closeMenu}
            aria-label={`${site.name} ${site.specialty}, Home`}
            className="flex shrink-0 items-center gap-3 justify-self-start lg:pl-0"
          >
            {!logoFailed && (
              <img
                src={site.logoSrc}
                alt={site.name}
                loading="eager"
                fetchPriority="high"
                width="128"
                height="128"
                onError={() => setLogoFailed(true)}
                className="h-11 w-auto object-contain md:h-[52px]"
              />
            )}
            <span>
              {/* The name needs xl width next to the logo; without a logo it always shows. */}
              <span
                className={`${logoFailed ? 'block' : 'hidden xl:block'} whitespace-nowrap text-h6 font-bold leading-tight transition-colors duration-300 ${textColor}`}
              >
                {site.name}
              </span>
              <span
                className={`block text-caption font-semibold uppercase leading-tight tracking-[0.25em] transition-colors duration-300 ${
                  solid ? 'text-accent-700' : 'text-accent-300'
                }`}
              >
                {site.specialty}
              </span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {navItems}
          </nav>

          <div className="hidden items-center justify-end gap-3 lg:flex">{enquiryButton}</div>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            aria-controls={MOBILE_MENU_ID}
            className={`flex size-11 flex-col items-center justify-center gap-1.5 rounded-sm transition-colors lg:hidden ${
              solid ? 'hover:bg-mist-100' : 'hover:bg-white/10'
            }`}
          >
            <span className={`h-0.5 w-6 ${solid ? 'bg-primary-900' : 'bg-white'}`} />
            <span className={`h-0.5 w-6 ${solid ? 'bg-primary-900' : 'bg-white'}`} />
            <span className={`h-0.5 w-6 ${solid ? 'bg-primary-900' : 'bg-white'}`} />
          </button>
        </div>

        {menuOpen && (
          <div
            id={MOBILE_MENU_ID}
            className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-mist-200 bg-white px-5 pb-6 sm:px-8 lg:hidden"
          >
            {/* Top padding instead of a gap makes each link a 44px tap target; the spacing looks the same. */}
            <nav aria-label="Primary mobile" className="flex flex-col items-start [&>a]:pt-4.5">
              {navItems}
            </nav>
            <div className="mt-6 flex flex-col gap-3">{enquiryButton}</div>
          </div>
        )}
      </header>
      <EnquiryModal open={enquiryOpen} onClose={closeEnquiry} />
    </>
  )
}



