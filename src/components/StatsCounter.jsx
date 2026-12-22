import { Award, BookOpen, GraduationCap, ScrollText } from 'lucide-react'
import useCourseStats from '../hooks/useCourseStats.js'
import useSeenOnce from '../hooks/useSeenOnce.js'

const CARDS = [
  { key: 'total', label: 'Active Programs', Icon: BookOpen },
  { key: 'fellowship', label: 'Fellowships', Icon: GraduationCap },
  { key: 'certificate', label: 'Certificates', Icon: Award },
  { key: 'pgDiploma', label: 'PG Diplomas', Icon: ScrollText },
]

const cardClass =
  'relative h-full overflow-hidden rounded-[1.5rem] border border-cream-50/10 bg-cream-50/5 p-4 backdrop-blur-md sm:p-6'

// Icon badge and number side by side in one row, centred together, label below across the card. A
// two-column grid rather than a wrapper around the badge and number, so dd and dt stay direct children of
// the card (valid <dl> markup). On phones the badge and gap are a little smaller so "552+" fits in a
// 320px-wide screen's half-width card.
const rowClass = 'grid grid-cols-[auto_minmax(0,1fr)] content-start items-center gap-x-2 sm:gap-x-3'
const badgeClass = 'grid size-8 place-items-center rounded-[0.75rem] sm:size-10'

// The number is plain text, shown as it is from the first render.
function StatCard({ label, Icon, value }) {
  return (
    <div
      className={`group/stat ${rowClass} transition-[border-color,box-shadow] duration-300 hover:border-fern-300/40 hover:shadow-[0_0_20px_rgb(142_208_180/0.12)] ${cardClass}`}
    >
      <span
        className={`${badgeClass} bg-fern-300/10 text-fern-300 transition-colors duration-300 group-hover/stat:bg-fern-300/20`}
      >
        <Icon size={22} strokeWidth={1.8} aria-hidden="true" className="size-4.5 sm:size-[22px]" />
      </span>
      <dd className="text-stat font-medium tabular-nums">
        <span className="bg-linear-to-br from-fern-300 to-fern-100 bg-clip-text text-transparent">
          {value.toLocaleString('en-IN')}+
        </span>
      </dd>
      <dt className="col-span-2 mt-3 text-caption font-semibold uppercase tracking-[0.14em] text-fern-100 sm:text-small">
        {label}
      </dt>
    </div>
  )
}

function SkeletonCard() {
  return (
    // Same row layout as StatCard, so nothing jumps when the numbers arrive.
    <div aria-hidden="true" className={`${rowClass} ${cardClass}`}>
      <span className={`${badgeClass} bg-cream-50/10`} />
      <span className="block h-8 w-3/4 rounded-xl bg-cream-50/10 sm:h-9" />
      <span className="col-span-2 mt-3 block h-3.5 w-1/2 rounded-full bg-cream-50/10" />
      <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-cream-50/10 to-transparent motion-safe:animate-shimmer" />
    </div>
  )
}

export default function StatsCounter() {
  // Start the course-list download about a screen before the section is reached, not on page load.
  const [sectionRef, nearView] = useSeenOnce(0, '800px 0px')
  const { stats, loading } = useCourseStats(nearView)

  return (
    <section ref={sectionRef} aria-labelledby="stats-heading" className="bg-fern-900 py-16 text-cream-50 md:py-24">
      <div className="fern-frame">
        <div className="text-center">
          <h2 id="stats-heading" className="text-h2 font-medium">
            MGA at a <span className="font-bold text-coral-300">Glance</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-lead text-fern-100">
            Live numbers from the full Medical Global Academy course catalogue, across every specialty.
          </p>
        </div>

        <div aria-busy={loading} className="mt-10 md:mt-14">
          {loading ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {CARDS.map((card) => (
                <SkeletonCard key={card.key} />
              ))}
            </div>
          ) : (
            <dl className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {CARDS.map((card) => (
                <StatCard key={card.key} label={card.label} Icon={card.Icon} value={stats[card.key]} />
              ))}
            </dl>
          )}
        </div>
      </div>
    </section>
  )
}
