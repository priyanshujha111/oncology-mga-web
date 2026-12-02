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

export default function FaqSection({ faqs }) {
  return (
    <div className="mx-auto max-w-3xl divide-y divide-mist-200 border-y border-mist-200">
      <FaqJsonLd faqs={faqs} />
      {faqs.map((faq) => (
        <details key={faq.question} className="group py-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-h5 font-semibold text-primary-900 [&::-webkit-details-marker]:hidden">
            {faq.question}
            <span
              aria-hidden="true"
              className="grid size-7 shrink-0 place-items-center rounded-full bg-primary-50 text-h5 leading-none text-primary-700 transition-transform duration-200 group-open:rotate-45"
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
