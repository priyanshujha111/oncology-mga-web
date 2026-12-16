import { useRef, useState } from 'react'
import { site } from '../data/site.js'

const counsellorHref = `tel:${site.counsellorPhone.replace(/\s/g, '')}`

// Shown by EnquiryForm instead of its usual thank-you message when the backend returns a promo code.
export default function PromoCodeResult({ code }) {
  const codeRef = useRef(null)
  const [copyState, setCopyState] = useState('idle') // idle | copied | failed

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopyState('copied')
    } catch {
      // Clipboard blocked (permissions, or a page without HTTPS): select the code to copy by hand
      window.getSelection()?.selectAllChildren(codeRef.current)
      setCopyState('failed')
    }
  }

  return (
    <div className="rounded-xl border border-primary-300 bg-primary-50 p-5 text-center sm:p-6">
      <div role="status">
        <p className="text-h4 font-bold text-primary-900">
          <span aria-hidden="true">🎉 </span>Congratulations! You&apos;ve unlocked up to 20% off.
        </p>
        <p className="mt-4 text-caption font-semibold uppercase tracking-[0.2em] text-ink-600">Your promo code</p>
        {/* Not a type-scale size: it follows the screen width so the whole code (ONCO-XMAS-7F3K2) always
            fits on one line. */}
        <p
          ref={codeRef}
          className="mt-2 select-all whitespace-nowrap rounded-lg border-2 border-dashed border-accent-500 bg-bark-900 px-1 py-4 text-[clamp(0.8rem,calc((100vw-136px)/13.5),1.75rem)] font-bold text-white"
        >
          {code}
        </p>
      </div>

      <button type="button" onClick={copy} className="btn-primary mt-4 w-full cursor-pointer sm:w-auto">
        {copyState === 'copied' ? 'Copied!' : 'Copy code'}
      </button>
      <p role="status" className="sr-only">
        {copyState === 'copied' ? 'Promo code copied' : ''}
      </p>
      {copyState === 'failed' && (
        <p role="alert" className="mt-2 text-caption text-ink-600">
          We couldn&apos;t copy it automatically. The code is selected, so you can copy it yourself.
        </p>
      )}

      <p className="mt-4 text-small leading-relaxed text-ink-600">
        Share this code with your MGA counsellor on a call to get up to 20% off. We&apos;ve also emailed it to you.
      </p>
      <a
        href={counsellorHref}
        className="mt-3 inline-block rounded-sm py-1 text-h4 font-bold text-primary-700 underline underline-offset-4 hover:text-primary-900"
      >
        {site.counsellorPhone}
      </a>
    </div>
  )
}
