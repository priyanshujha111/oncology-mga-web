// Christmas offer on the Courses page: the strip above the course list and the badge on each card.
// Both are buttons that open the shared enquiry modal (see App.jsx) with the offer attached.
// The gold here is accent-300: on the fern pages accent-500 is the same coral as the red.

export function OfferBanner({ onClaim }) {
  return (
    <button
      type="button"
      onClick={onClaim}
      className="group relative flex w-full cursor-pointer flex-col items-center justify-between gap-3 overflow-hidden rounded-xl bg-bark-900 px-5 pb-4 pt-5 text-center text-white shadow-card transition-shadow hover:shadow-glow sm:flex-row sm:px-6 sm:text-left"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-coral-500 via-accent-300 to-fern-600"
      />
      <span className="text-h5 font-semibold">
        <span aria-hidden="true">🎄 </span>
        <span className="text-accent-300">Christmas Offer:</span> Get up to 20% off all fellowship &amp; certificate programs
      </span>
      <span className="shrink-0 rounded-sm bg-primary-600 px-5 py-2.5 text-small font-semibold text-white transition-colors group-hover:bg-primary-300 group-hover:text-ink-900">
        Claim up to 20% off
      </span>
    </button>
  )
}

export function OfferBadge({ courseTitle, onClaim, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClaim}
      className={`inline-flex h-8 cursor-pointer items-center rounded-full border border-accent-300 bg-coral-500 px-3 text-caption font-bold text-fern-950 transition-colors hover:bg-coral-300 ${className}`}
    >
      Up to 20% OFF
      <span className="sr-only">: claim the Christmas offer on {courseTitle}</span>
    </button>
  )
}
