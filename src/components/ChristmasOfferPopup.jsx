import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Award, GraduationCap, X } from 'lucide-react'
import { OFFER_ENDS_AT } from '../config/christmasOffer.js'

// Christmas offer popup. Mounted by the Home and course detail pages, so it opens on every load or
// reload of either (nothing is remembered between loads, on purpose).
// It stops showing by itself once the offer has ended (date: src/config/christmasOffer.js).
// The button closes this popup and calls onClaim, which opens the site's one enquiry modal.
// Rendered into <body>, outside Layout's fern theme, so it looks the same on both pages and accent-500
// is gold (inside the theme it is coral).

const OPEN_DELAY_MS = 600
const SNOWFLAKE_COUNT = 24

const FOCUSABLE = 'button:not([disabled])'

const STYLES = `
  .xmas-backdrop { animation: xmas-fade 0.35s ease-out both; }
  .xmas-card { animation: xmas-enter 0.5s cubic-bezier(0.2, 0.7, 0.2, 1) both; }
  .xmas-flake {
    position: absolute;
    top: -12px;
    border-radius: 9999px;
    background: #fff;
    animation: xmas-snow linear infinite;
  }
  .xmas-light { animation: xmas-twinkle 2.4s ease-in-out infinite; }

  @keyframes xmas-fade { from { opacity: 0; } to { opacity: 1; } }
  @keyframes xmas-enter {
    from { opacity: 0; transform: translateY(24px) scale(0.94); }
    to { opacity: 1; transform: none; }
  }
  /* Further than the dark panel is tall; the panel clips the rest. */
  @keyframes xmas-snow { to { transform: translate3d(var(--drift), 24rem, 0); } }
  @keyframes xmas-twinkle { 50% { opacity: 0.4; } }

  @media (prefers-reduced-motion: reduce) {
    .xmas-backdrop, .xmas-card, .xmas-flake, .xmas-light { animation: none; }
    .xmas-flake { top: var(--rest-y); }
  }
`

const random = (min, max) => min + Math.random() * (max - min)

function createSnowflakes() {
  return Array.from({ length: SNOWFLAKE_COUNT }, (_, id) => {
    const size = random(2, 6)
    const duration = random(9, 18)
    return {
      id,
      style: {
        left: `${random(0, 100)}%`,
        width: size,
        height: size,
        opacity: random(0.3, 0.8),
        animationDuration: `${duration}s`,
        // Negative delay: the snow is already falling when the popup opens
        animationDelay: `${-random(0, duration)}s`,
        '--drift': `${random(-30, 30)}px`,
        '--rest-y': `${random(0, 100)}%`,
      },
    }
  })
}

function Snowfall() {
  const [flakes] = useState(createSnowflakes)
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {flakes.map((flake) => (
        <span key={flake.id} className="xmas-flake" style={flake.style} />
      ))}
    </div>
  )
}

// Warm bulbs on a wire that hangs in five equal swags across the top of the card.
const SWAGS = [0, 100, 200, 300, 400]
const BULBS = [
  { x: 20, y: 13, color: 'var(--color-accent-300)' },
  { x: 50, y: 18, color: 'var(--color-cream-100)' },
  { x: 80, y: 13, color: 'var(--color-accent-500)' },
]

function FairyLights() {
  return (
    <svg viewBox="0 0 500 30" aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 w-full">
      {SWAGS.map((start, swag) => (
        <g key={start} transform={`translate(${start} 0)`}>
          <path d="M0 4Q50 32 100 4" fill="none" stroke="var(--color-bark-600)" strokeWidth="1.5" />
          {BULBS.map(({ x, y, color }, i) => (
            <g key={x} className="xmas-light" style={{ animationDelay: `${(swag + i * 2) * -0.5}s` }} fill={color}>
              <circle cx={x} cy={y + 3} r="8" opacity="0.2" />
              <circle cx={x} cy={y + 3} r="3.5" />
            </g>
          ))}
        </g>
      ))}
    </svg>
  )
}

// A wrapped box. (x, y) is the middle of its bottom edge.
function Gift({ x, y, width, height, box, ribbon }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-width / 2} y={-height} width={width} height={height} rx="3" fill={box} />
      <rect x={-width / 2 - 3} y={-height} width={width + 6} height="9" rx="3" fill={box} />
      <rect x={-width / 2 - 3} y={-height + 9} width={width + 6} height="2" fill="#000" opacity="0.15" />
      <rect x="-4" y={-height} width="8" height={height} fill={ribbon} />
      <g fill="none" stroke={ribbon} strokeWidth="4">
        <ellipse cx="-8" cy={-height - 5} rx="8" ry="5" transform={`rotate(20 -8 ${-height - 5})`} />
        <ellipse cx="8" cy={-height - 5} rx="8" ry="5" transform={`rotate(-20 8 ${-height - 5})`} />
      </g>
    </g>
  )
}

function GiftScene() {
  return (
    <svg viewBox="0 0 320 150" aria-hidden="true" className="relative mx-auto block w-full max-w-[22rem]">
      <ellipse cx="160" cy="151" rx="158" ry="21" fill="var(--color-cream-50)" />

      {/* Pine tree */}
      <rect x="154" y="112" width="12" height="26" fill="var(--color-bark-600)" />
      <g strokeWidth="6" strokeLinejoin="round">
        <path d="M160 62 204 116H116Z" fill="var(--color-fern-700)" stroke="var(--color-fern-700)" />
        <path d="M160 38 194 84H126Z" fill="var(--color-fern-600)" stroke="var(--color-fern-600)" />
        <path d="M160 18 182 52H138Z" fill="var(--color-fern-300)" stroke="var(--color-fern-300)" />
      </g>
      <circle cx="160" cy="13" r="6" fill="var(--color-accent-300)" />

      <Gift x={98} y={142} width={50} height={44} box="var(--color-coral-500)" ribbon="var(--color-cream-100)" />
      <Gift x={218} y={142} width={42} height={58} box="var(--color-lilac-300)" ribbon="var(--color-coral-700)" />
      <Gift x={160} y={147} width={38} height={28} box="var(--color-accent-500)" ribbon="var(--color-fern-900)" />
    </svg>
  )
}

function Countdown({ onEnd }) {
  const [now, setNow] = useState(() => Date.now())
  const left = Math.max(0, OFFER_ENDS_AT - now)

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    if (left === 0) onEnd()
  }, [left, onEnd])

  const seconds = Math.floor(left / 1000)
  const boxes = [
    ['Days', Math.floor(seconds / 86400)],
    ['Hrs', Math.floor(seconds / 3600) % 24],
    ['Min', Math.floor(seconds / 60) % 60],
    ['Sec', seconds % 60],
  ]

  return (
    <div role="timer" aria-label="Time left on this offer" className="flex flex-wrap justify-center gap-2 sm:gap-3">
      {boxes.map(([label, value]) => (
        <div
          key={label}
          className="min-w-[3.75rem] rounded-lg bg-bark-900 px-2 py-1.5 text-center sm:min-w-[4.5rem]"
        >
          <div className="text-stat font-bold tabular-nums text-white">
            {String(value).padStart(2, '0')}
          </div>
          <div className="mt-1 text-caption font-semibold uppercase tracking-wider text-mist-200">{label}</div>
        </div>
      ))}
    </div>
  )
}

function OfferDialog({ onClose, onClaim }) {
  const dialogRef = useRef(null)
  const titleId = useId()

  // Esc closes, Tab stays inside the dialog, page scroll is locked,
  // and focus goes back to where it was (same behaviour as EnquiryModal).
  useEffect(() => {
    const dialog = dialogRef.current
    const prevFocus = document.activeElement

    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key !== 'Tab' || !dialog) return
      const items = dialog.querySelectorAll(FOCUSABLE)
      const first = items[0]
      const last = items[items.length - 1]
      const active = document.activeElement
      const outside = active === dialog || !dialog.contains(active)
      if (e.shiftKey && (outside || active === first)) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && (outside || active === last)) {
        e.preventDefault()
        first.focus()
      }
    }

    dialog?.focus({ preventScroll: true })
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      if (prevFocus instanceof HTMLElement && document.contains(prevFocus)) {
        prevFocus.focus({ preventScroll: true })
      }
    }
  }, [onClose])

  return (
    <div
      className="xmas-backdrop fixed inset-0 z-[110] flex items-center justify-center bg-ink-900/75 px-4 backdrop-blur-sm"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <style>{STYLES}</style>

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="xmas-card relative flex max-h-[calc(100dvh-1rem)] w-full max-w-[500px] flex-col overflow-hidden rounded-2xl bg-cream-50 text-bark-900 shadow-2xl shadow-black/50 ring-1 ring-white/15 focus:outline-none"
      >
        {/* Outside the scroll area, so it stays visible */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close offer"
          className="absolute right-3 top-5 z-20 flex h-9 w-9 items-center justify-center rounded-lg bg-primary-800 text-white ring-1 ring-white/20 transition-colors hover:bg-primary-600"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <div className="overflow-y-auto overscroll-contain text-center [scrollbar-width:thin]">
          <div className="relative overflow-hidden bg-bark-900 pt-10 text-white">
            <Snowfall />
            <FairyLights />
            <div className="relative px-14">
              <p className="text-caption font-semibold uppercase tracking-[0.2em] text-accent-500">Limited time offer</p>
              <h2 id={titleId} className="mt-1 text-h3 font-bold">
                Exclusive Offer: Up to 20% Off Our Programs
              </h2>
            </div>
            <div className="mt-3 px-5">
              <GiftScene />
            </div>
          </div>

          <div className="px-5 pb-5 pt-4 sm:px-7">
            <ul className="flex flex-wrap justify-center gap-2 text-caption font-medium">
              <li className="flex items-center gap-1.5 rounded-full border border-cream-200 bg-white px-2.5 py-1.5 sm:px-3">
                <GraduationCap size={15} className="text-fern-600" aria-hidden="true" />
                Fellowship Courses
              </li>
              <li className="flex items-center gap-1.5 rounded-full border border-cream-200 bg-white px-2.5 py-1.5 sm:px-3">
                <Award size={15} className="text-fern-600" aria-hidden="true" />
                Certificate Courses
              </li>
            </ul>

            <div className="mt-4 flex items-center justify-center gap-4">
              <p className="grid size-20 shrink-0 place-content-center rounded-full bg-coral-500 text-h3 font-bold leading-none text-white sm:size-24">
                <span>20%</span> <span>OFF</span>
              </p>
              <p className="max-w-60 text-left text-h3 font-bold text-balance">A Gift for Your Career This Season</p>
            </div>

            <div className="mt-4">
              <Countdown onEnd={onClose} />
            </div>

            <p className="mt-3 text-small text-bark-600">Enquire today and our counsellors will help you claim it.</p>
            <button
              type="button"
              onClick={onClaim}
              className="mt-3 block w-full cursor-pointer rounded-lg bg-primary-600 px-5 py-3 text-button font-bold text-white transition-colors hover:bg-primary-300 hover:text-ink-900"
            >
              Claim Up to 20% Off
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ChristmasOfferPopup({ onClaim }) {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const claim = () => {
    close()
    onClaim()
  }

  useEffect(() => {
    let timer
    const tryOpen = () => {
      if (Date.now() >= OFFER_ENDS_AT) return
      // Another modal (a native <dialog> here) or the mobile menu is already open: wait for it to close
      if (document.body.style.overflow === 'hidden' || document.querySelector('dialog[open]')) {
        timer = setTimeout(tryOpen, OPEN_DELAY_MS)
        return
      }
      setOpen(true)
    }
    timer = setTimeout(tryOpen, OPEN_DELAY_MS)
    return () => clearTimeout(timer)
  }, [])

  if (!open) return null
  return createPortal(<OfferDialog onClose={close} onClaim={claim} />, document.body)
}
