import { useId } from 'react'
import { typeLabel } from '../data/oncologyCourseApi.js'
import Icon from './Icon.jsx'

export function SearchBox({ value, onChange, disabled, className = '' }) {
  const id = useId()

  return (
    <div className={`relative ${className}`}>
      <label htmlFor={id} className="sr-only">
        Search courses by title
      </label>
      <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-fern-900">
        <Icon path="M11 18a7 7 0 100-14 7 7 0 000 14z M20 20l-4-4" className="size-4" strokeWidth={2.2} />
      </span>
      <input
        id={id}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
        placeholder="Search by course title"
        className="h-12 w-full rounded-full border-2 border-fern-900 bg-white pl-10 pr-4 text-input text-fern-950 placeholder:text-bark-600 disabled:cursor-not-allowed disabled:border-cream-200"
      />
    </div>
  )
}

// `options` lists every choice, with `all` first. Counts only show once the courses have loaded.
// `layout="chips"` shows the same buttons as one sideways-scrolling row of pills (phones and tablets).
export function TypeFilter({ options, all, selected, counts, ready, onSelect, layout = 'list' }) {
  const chips = layout === 'chips'

  return (
    <div
      role="group"
      aria-label="Filter by course type"
      className={chips ? 'no-scrollbar flex gap-2 overflow-x-auto' : 'grid gap-1.5'}
    >
      {options.map((type) => {
        const active = selected === type

        return (
          <button
            key={type}
            type="button"
            aria-pressed={active}
            disabled={!ready}
            onClick={() => onSelect(type)}
            className={`flex min-h-11 items-center rounded-full text-small font-bold transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-60 ${
              chips ? 'shrink-0 gap-2 whitespace-nowrap px-4' : 'justify-between gap-3 px-5 text-left'
            } ${active ? 'bg-fern-900 text-cream-50' : `text-fern-900 hover:bg-fern-100 ${chips ? 'bg-cream-100' : ''}`}`}
          >
            {type === all ? all : typeLabel(type)}
            {ready && (
              <span className={`text-caption font-medium ${active ? 'text-fern-100' : 'text-bark-600'}`}>
                {counts[type] || 0}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
