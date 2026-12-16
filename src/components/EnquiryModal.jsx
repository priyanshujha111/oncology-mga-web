import { useEffect, useRef, useState } from 'react'
import EnquiryForm from './EnquiryForm.jsx'

// Mounted only while open, so the form and heading start fresh every time the modal opens.
function ModalContent({ onClose, offer }) {
  const [hasPromoCode, setHasPromoCode] = useState(false)

  return (
    <div className="relative p-6 sm:p-8">
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-4 top-4 grid size-10 place-items-center rounded-sm text-h4 leading-none text-ink-600 transition-colors hover:bg-mist-100"
      >
        ×
      </button>
      <h2 id="enquiry-modal-title" className="pr-10 text-h3 font-medium text-primary-900">
        {hasPromoCode ? 'Your Discount Code' : 'Enquiry Now'}
      </h2>
      {!hasPromoCode && (
        <p className="mt-2 text-small text-ink-600">Share your details and a counsellor will contact you.</p>
      )}
      <div className="mt-6">
        <EnquiryForm offer={offer} onPromoCode={() => setHasPromoCode(true)} />
      </div>
    </div>
  )
}

// "Enquiry Now" modal, with its state in App.jsx. Opened by the Header, and by the Christmas offer,
// which passes `offer`. Same native-dialog pattern as AuthModal: the dialog handles the focus trap and
// Escape; a press on the backdrop closes it.
// Everything inside is mounted only while open: the course list is fetched only when needed, and the
// heading isn't in the page's heading outline (SEO) while the dialog is closed.
export default function EnquiryModal({ open, onClose, offer = null }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (open) {
      if (!dialog.open) dialog.showModal()
      // Skip the off-screen honeypot (tabIndex -1).
      dialog.querySelector('form input:not([tabindex="-1"])')?.focus()
    } else if (dialog.open) {
      dialog.close()
    }
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="enquiry-modal-title"
      onClose={onClose}
      onMouseDown={(event) => event.target === dialogRef.current && onClose()}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-sm bg-white text-ink-900 shadow-xl backdrop:bg-primary-900/60"
    >
      {/* Contents exist only while open, so the closed dialog adds no "Enquiry Now" heading to every page's outline. */}
      {open && <ModalContent onClose={onClose} offer={offer} />}
    </dialog>
  )
}
