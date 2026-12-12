import { Link } from 'react-router-dom'
import useSeenOnce from '../hooks/useSeenOnce.js'
import Icon from './Icon.jsx'

// Building blocks of the fern brand, shared by the Home and About pages.

// Each pass of the loop moves by half the track, so half the track must be wider than the screen.
const LOOP_COPIES = [0, 1, 2, 3, 4, 5]

export function Kicker({ tone = 'text-coral-700', children }) {
  return <p className={`text-h5 font-semibold ${tone}`}>{children}</p>
}

// The bold coral word in a heading. With `typing` (plain-text children only) the word is typed out
// once on load, one letter at a time behind a blinking cursor, which blinks a few times after the
// last letter and goes away. Each letter is its own span, but the word's text stays intact for search
// engines and screen readers. The animation lives in .typed-letter (index.css) and only exists when
// motion is allowed, so reduced-motion users see the whole word straight away.
const TYPE_START_MS = 350
const TYPE_STEP_MS = 110

export function Accent({ tone = 'text-coral-700', typing = false, children }) {
  return (
    <em className={`font-bold not-italic ${tone}`}>
      {typing
        ? [...children].map((letter, index) => (
            <span
              key={index}
              className="typed-letter"
              style={{ '--type-at': `${TYPE_START_MS + index * TYPE_STEP_MS}ms`, '--type-step': `${TYPE_STEP_MS}ms` }}
            >
              {letter}
            </span>
          ))
        : children}
    </em>
  )
}

// Button-style link with an arrow that slides on hover.
export function PillLink({ to, variant = 'pill-coral', children }) {
  return (
    <Link to={to} className={`group/pill ${variant}`}>
      {children}
      <Icon
        path="M5 12h14 M13 6l6 6-6 6"
        className="size-4 transition-transform duration-300 group-hover/pill:translate-x-1 motion-reduce:transition-none"
        strokeWidth={2.4}
      />
    </Link>
  )
}

// Reveals its content on first view. `effect` is wipe, left, right or scale (see .unveil in
// index.css); `delay` staggers the items in a group. The outer div is the one observed, because
// a browser treats an element clipped by its own clip-path as out of view.
export function Unveil({ effect = 'wipe', delay = 0, className = '', children }) {
  const [ref, seen] = useSeenOnce()

  return (
    <div ref={ref} className={className}>
      <div
        data-effect={effect}
        data-shown={seen}
        style={{ transitionDelay: seen ? `${delay}ms` : '0ms' }}
        className="unveil h-full"
      >
        {children}
      </div>
    </div>
  )
}

export function SectionTitle({ id, kicker, align = 'text-left', children }) {
  return (
    <div className={align}>
      <Kicker>{kicker}</Kicker>
      <h2 id={id} className="mt-3 text-h2 font-medium text-fern-950">
        {children}
      </h2>
    </div>
  )
}

// Endless strip of chips. Only the first copy of the list is exposed to screen readers.
// Reduced-motion users get that one list, wrapped and still.
// `seconds` is how long one loop takes (the default suits a short list); a longer list needs more
// time to scroll at the same speed.
// Items are strings by default; for objects, `itemKey` returns a unique string for each.
// `gapClass` spaces the chips: the gap between them plus the same space after the last one, so the
// seam between the copies matches every other gap.
export function LoopStrip({ label, items, renderChip, itemKey = (item) => item, seconds = 70, gapClass = 'gap-3 pr-3' }) {
  return (
    <div className="overflow-hidden">
      <div
        style={{ animationDuration: `${seconds}s` }}
        className="flex w-max hover:[animation-play-state:paused] motion-safe:animate-drift motion-reduce:w-full"
      >
        {LOOP_COPIES.map((copy) => (
          <ul
            key={copy}
            aria-label={copy === 0 ? label : undefined}
            aria-hidden={copy === 0 ? undefined : true}
            className={`flex shrink-0 ${gapClass} motion-reduce:w-full motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:px-4 ${
              copy === 0 ? '' : 'motion-reduce:hidden'
            }`}
          >
            {items.map((item) => (
              // In the wrapped reduced-motion list a long name must shrink and wrap, not run off the screen.
              <li key={itemKey(item)} className="shrink-0 motion-reduce:min-w-0 motion-reduce:max-w-full motion-reduce:shrink">
                {renderChip(item)}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
