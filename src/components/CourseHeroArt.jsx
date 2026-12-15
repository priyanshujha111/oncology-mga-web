// Decoration for the right side of the course page banner: the DNA helix and targeted cell from the
// Home hero (OncologyIllustration.jsx), redrawn wide on a 520x260 grid.
//
// It keeps one size and is centred in the banner, so it never makes the banner taller. The helix
// runs past the grid at both ends to fill the banner when a long title wraps to two lines.
const CELL = { x: 350, y: 130, r: 54 }

const HELIX = { x: 170, top: -60, height: 380, amplitude: 27, wave: 143 }

function helixX(y, flip) {
  return +(HELIX.x + Math.sin((y / HELIX.wave) * Math.PI * 2) * HELIX.amplitude * flip).toFixed(2)
}

function helixStrand(flip) {
  return Array.from({ length: 96 }, (_, i) => {
    const y = HELIX.top + i * 4
    return `${i === 0 ? 'M' : 'L'}${helixX(y, flip)} ${y}`
  }).join(' ')
}

const helixRungs = Array.from({ length: 25 }, (_, i) => {
  const y = HELIX.top + 8 + i * 15
  return `M${helixX(y, 1)} ${y} H${helixX(y, -1)}`
}).join(' ')

// Beams converging on the cell: start heights at the right edge
const beams = [60, 130, 200]

// Smaller neighbouring cells. The lower left one would touch some titles below xl, so it is hidden
// there; below lg, where the title sits lower, another is drawn higher up instead.
const neighbours = [
  { x: 252, y: 62, r: 13 },
  { x: 258, y: 214, r: 17, show: 'max-xl:hidden' },
  { x: 262, y: 148, r: 12, show: 'lg:hidden' },
  { x: 452, y: 38, r: 11 },
  { x: 470, y: 226, r: 14 },
]

// Organelle dots inside the target cell: [x, y, radius]
const organelles = [
  [322, 104, 3.5],
  [377, 98, 3],
  [385, 152, 4],
  [326, 162, 3],
]

// The parent needs `relative isolate overflow-hidden`. Below lg only the cell shows, in the top right
// corner. The helix waits for xl: on narrower screens a long title would run over it.
export default function CourseHeroArt() {
  return (
    <svg
      viewBox="0 0 520 260"
      aria-hidden="true"
      className="pointer-events-none absolute -right-28 -top-6 -z-10 h-46 w-92 overflow-visible lg:-right-8 lg:top-1/2 lg:h-65 lg:w-130 lg:-translate-y-1/2 xl:right-[max(0px,calc(50%-40rem))]"
    >
      <defs>
        <radialGradient id="course-hero-glow">
          <stop offset="0%" stopColor="var(--color-accent-300)" stopOpacity="0.5" />
          <stop offset="55%" stopColor="var(--color-accent-500)" stopOpacity="0.14" />
          <stop offset="100%" stopColor="var(--color-accent-500)" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="course-hero-nucleus" cx="40%" cy="38%">
          <stop offset="0%" stopColor="var(--color-accent-300)" />
          <stop offset="100%" stopColor="var(--color-accent-700)" />
        </radialGradient>
      </defs>

      <g data-art="helix" className="max-xl:hidden" fill="none" strokeLinecap="round">
        <path d={helixStrand(-1)} className="stroke-primary-300" strokeOpacity="0.55" strokeWidth="2.5" />
        <path d={helixRungs} className="stroke-primary-300" strokeOpacity="0.4" strokeWidth="1.5" />
        <path d={helixStrand(1)} className="stroke-accent-300" strokeOpacity="0.9" strokeWidth="2.5" />
      </g>

      <g className="fill-primary-100 stroke-primary-300" fillOpacity="0.06" strokeOpacity="0.6" strokeWidth="1.5">
        {neighbours.map(({ x, y, r, show }) => (
          <g key={`${x}-${y}`} data-art="cell" className={show}>
            <circle cx={x} cy={y} r={r} />
            <circle cx={x} cy={y} r={r * 0.38} fillOpacity="0.3" />
          </g>
        ))}
      </g>

      <g className="stroke-accent-300" strokeOpacity="0.6" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="10 4">
        {beams.map((y) => (
          <path key={y} d={`M520 ${y} L${CELL.x} ${CELL.y}`} />
        ))}
      </g>

      {/* Target cell: glow, membrane, organelles, nucleus, reticle */}
      <circle cx={CELL.x} cy={CELL.y} r="110" fill="url(#course-hero-glow)" />
      <circle cx={CELL.x} cy={CELL.y} r={CELL.r} className="fill-primary-900 stroke-accent-300" fillOpacity="0.9" strokeOpacity="0.9" strokeWidth="2" />
      <circle cx={CELL.x} cy={CELL.y} r={CELL.r - 7} fill="none" className="stroke-primary-300" strokeOpacity="0.35" />
      <g className="fill-primary-300" fillOpacity="0.75">
        {organelles.map(([x, y, r]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
        ))}
      </g>
      <circle cx={CELL.x} cy={CELL.y} r="20" fill="url(#course-hero-nucleus)" />
      <g data-art="cell" className="stroke-white" fill="none" strokeOpacity="0.75" strokeWidth="1.5" strokeLinecap="round">
        <circle cx={CELL.x} cy={CELL.y} r={CELL.r + 14} strokeDasharray="26 19" />
        <path d="M350 54v11 M350 195v11 M274 130h11 M415 130h11" />
      </g>
    </svg>
  )
}
