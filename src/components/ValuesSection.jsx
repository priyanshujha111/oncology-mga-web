import { Accent, SectionTitle, Unveil } from './FernKit.jsx'
import Icon from './Icon.jsx'

// "Our Values" list on the About page.
// TODO: these four values and their wording are a generic starting point.
// Replace them with the academy's own approved values text.

// icon = SVG path(s) drawn on a 24x24 grid (stroke icons)
const values = [
  {
    title: 'Excellence',
    description: 'High academic standards in every program, from the curriculum to how it is taught.',
    icon: 'M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4l-5.2 2.7 1-5.8L3.5 9.2l5.9-.9L12 3z',
  },
  {
    title: 'Integrity',
    description: 'Clear, honest information about courses, eligibility and what to expect.',
    icon: 'M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z M9 12l2 2 4-4',
  },
  {
    title: 'Innovation',
    description: 'Modern, flexible ways of learning that fit around clinical work.',
    icon: 'M9 18h6 M10 21h4 M12 3a6 6 0 00-3.5 10.9c.6.4 1 1.1 1 1.9V16h5v-.2c0-.8.4-1.5 1-1.9A6 6 0 0012 3z',
  },
  {
    title: 'Accessibility',
    description: 'Online access so doctors can keep learning wherever they practise.',
    icon: 'M12 21a9 9 0 100-18 9 9 0 000 18z M3 12h18 M12 3a14 14 0 010 18 M12 3a14 14 0 000 18',
  },
]

export default function ValuesSection() {
  return (
    <section aria-labelledby="values-heading" className="rounded-[3rem] bg-cream-100 py-14 md:rounded-[5rem] md:py-20">
      <div className="fern-frame">
        <Unveil effect="left">
          <SectionTitle id="values-heading" kicker="Our Values" align="text-center">
            What We <Accent>Stand For</Accent>
          </SectionTitle>
        </Unveil>

        {/* auto-rows-fr: every card is as tall as the tallest, across rows too (2 × 2 on tablets, one per row
            on phones), not just within a row. */}
        {/* Four across from lg (2 × 2 from sm, one per row on phones). Known limit, chosen on purpose: between
            1024 and 1279px a quarter-width card (149px inside its padding at 1024px) is narrower than the icon,
            number and a heading like "Accessibility" in one row (~196px), so the longer headings run past the
            card edge there. From 1280px up the row fits. */}
        <ol className="mt-12 grid auto-rows-fr gap-4 sm:grid-cols-2 md:mt-16 lg:grid-cols-4 lg:gap-5">
          {values.map((value, index) => (
            <li key={value.title}>
              <Unveil effect="scale" delay={index * 90} className="h-full">
                {/* No hover shadow: it drew a dark offset edge on whichever card the mouse was over, so one card
                    looked different from the rest. The icon still turns on hover. */}
                <div className="group/value flex h-full flex-col rounded-[2rem] bg-white p-7 lg:p-8">
                  {/* Icon, number and heading in one row, centred together (flex items-center gap-3). */}
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-fern-900 text-cream-50 transition-transform duration-500 group-hover/value:rotate-[18deg] motion-reduce:transition-none">
                      <Icon path={value.icon} className="size-5" />
                    </span>
                    <span aria-hidden="true" className="shrink-0 text-h4 font-medium tabular-nums text-coral-500">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-h5 font-medium text-fern-950">{value.title}</h3>
                  </div>
                  <p className="mt-3 text-body leading-relaxed text-bark-600">{value.description}</p>
                </div>
              </Unveil>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
