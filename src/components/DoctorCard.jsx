// "Dr. Aarav Sharma" -> "AS": first and last name, without the title.
function initials(name) {
  const words = name
    .replace(/^(dr|prof)\.?\s+/i, '')
    .split(/\s+/)
    .filter(Boolean)
  if (words.length === 0) return ''
  const first = words[0][0]
  return (words.length > 1 ? first + words[words.length - 1][0] : first).toUpperCase()
}

// A plain faculty card: the doctor's initials in a round avatar (we never use photos here), then the
// name and "Designation, Department". Used on the Home page and the Doctors page.
export default function DoctorCard({ doctor, headingLevel: Heading = 'h2' }) {
  const role = [doctor.designation, doctor.department].filter(Boolean).join(', ')

  return (
    <article className="flex h-full flex-col items-center rounded-2xl border border-fern-900/10 bg-white px-5 py-8 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-card motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      {/* Thin mint ring, a small gap, then the tinted circle with the initials */}
      <div aria-hidden="true" className="size-24 rounded-full border border-fern-300 p-1">
        <div className="grid size-full place-items-center rounded-full bg-linear-to-br from-fern-50 to-lilac-100 text-h3 font-bold text-fern-950">
          {initials(doctor.name)}
        </div>
      </div>

      <Heading className="mt-5 text-h5 font-semibold text-fern-950">{doctor.name}</Heading>
      {role && <p className="mt-1 text-balance text-small text-bark-600">{role}</p>}
    </article>
  )
}
