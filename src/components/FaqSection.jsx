import { Helmet } from 'react-helmet-async'

// FAQPage structured data, built from the same list the page shows, so the two always match
// (Google requires the schema text to match the visible questions and answers).
function FaqJsonLd({ faqs }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }
  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(data)}</script>
    </Helmet>
  )
}

// 'divided' is one plain list with rules between the questions (Contact, Courses); 'cards' gives each
// question its own white card with a solid toggle (Home).
const variants = {
  divided: {
    list: 'mx-auto max-w-3xl divide-y divide-mist-200 border-y border-mist-200',
    item: 'group py-6',
    question: 'text-primary-900',
    toggle: 'size-7 bg-primary-50 text-primary-700',
  },
  cards: {
    list: 'space-y-3',
    item: 'group rounded-2xl border border-cream-200 bg-white p-5 shadow-card',
    question: 'text-fern-950',
    toggle: 'size-9 bg-accent-500 text-white',
  },
}

export default function FaqSection({ faqs, variant = 'divided' }) {
  const look = variants[variant]
  return (
    <div className={look.list}>
      <FaqJsonLd faqs={faqs} />
      {faqs.map((faq) => (
        <details key={faq.question} className={look.item}>
          <summary className={`flex cursor-pointer list-none items-center justify-between gap-4 text-h5 font-semibold ${look.question} [&::-webkit-details-marker]:hidden`}>
            {faq.question}
            <span
              aria-hidden="true"
              className={`grid shrink-0 place-items-center rounded-full text-h5 leading-none transition-transform duration-200 group-open:rotate-45 ${look.toggle}`}
            >
              +
            </span>
          </summary>
          <p className="mt-4 leading-relaxed text-ink-600">{faq.answer}</p>
        </details>
      ))}
    </div>
  )
}
