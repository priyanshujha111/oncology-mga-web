import { useId, useRef, useState } from 'react'
import { useOncologyCourses } from '../data/oncologyCourseApi.js'
import Field from './Field.jsx'
import PromoCodeResult from './PromoCodeResult.jsx'

// Lead / enquiry form. The one place the enquiry is sent from; rendered by:
//   - the Contact page (pages/Contact.jsx)
//   - the "Enquiry Now" modal opened from the Header or the Christmas offer (components/EnquiryModal.jsx)
// Styled with the theme tokens (Field, btn-primary), so it follows the fern brand and the classic
// course pages alike.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
// Optional leading +, then 10–15 digits once spaces, dashes, dots and brackets are removed.
const PHONE_RE = /^\+?\d{10,15}$/

// Same list as the Gastroenterology and Neurology sites. TODO: confirm with the MGA team.
const QUALIFICATIONS = ['MBBS', 'BDS', 'MD / MS / DNB', 'DM / MCh / DrNB', 'Other']

const EMPTY = { name: '', email: '', phone: '', country: '', course: '', qualification: '' }

const SUCCESS_MESSAGE = 'Thank you, we’ll be in touch. A counsellor will contact you shortly.'
const GENERIC_ERROR = 'Sorry, we could not send your enquiry. Please try again.'
const NETWORK_ERROR = 'Sorry, we could not send your enquiry. Please check your connection and try again.'

function validate({ name, email, phone, country, course, qualification }) {
  const errors = {}
  if (name.trim().length < 2) errors.name = 'Please enter your full name.'
  if (!email.trim()) errors.email = 'Please enter your email address.'
  else if (!EMAIL_RE.test(email.trim())) errors.email = 'Please enter a valid email address.'
  if (!phone.trim()) errors.phone = 'Please enter your mobile number.'
  else if (!PHONE_RE.test(phone.replace(/[\s\-.()]/g, ''))) {
    errors.phone = 'Please enter a valid mobile number (10 to 15 digits).'
  }
  if (country.trim().length < 2) errors.country = 'Please enter your country.'
  if (!course.trim()) errors.course = 'Please choose a course or programme.'
  if (!qualification) errors.qualification = 'Please choose your highest qualification.'
  return errors
}

// `layout="wide"` puts the fields in two columns from the sm breakpoint (Contact page);
// the default single column suits the modal.
//
// offer (optional): { campaign, leadTag } from config/christmasOffer.js, only when the form was
// opened from the offer. `campaign` makes the backend reply with a promo code, which is shown
// instead of the usual thank-you (onPromoCode(code) is called then). `leadTag` is added after the
// course name, e.g. "Fellowship in Oncology [20% Christmas offer]", so the lead stands out in the CSV.
export default function EnquiryForm({ layout = 'compact', submitLabel = 'Send Enquiry', offer = null, onPromoCode }) {
  const baseId = useId()
  const formRef = useRef(null)
  const sendingRef = useRef(false) // blocks a second submit before the disabled state renders
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [website, setWebsite] = useState('') // honeypot: humans never see or fill this
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [submitError, setSubmitError] = useState('')
  const [promoCode, setPromoCode] = useState('')
  // Course names come from the same live course list as the Courses page.
  // If it can't load (or is empty), the field falls back to a text box.
  const { status: coursesStatus, courses } = useOncologyCourses()

  const sending = status === 'sending'
  const id = (name) => `${baseId}-${name}`

  const update = (name) => (event) => {
    setValues((current) => ({ ...current, [name]: event.target.value }))
    setErrors((current) => (current[name] ? { ...current, [name]: undefined } : current))
    if (status === 'success' || status === 'error') {
      setStatus('idle')
      setSubmitError('')
    }
  }

  const fieldProps = (name, label) => ({
    id: id(name),
    name,
    label,
    value: values[name],
    onChange: update(name),
    error: errors[name],
    required: true,
  })

  // POSTs to the shared MGA enquiry backend. '/api/enquiry' is same-origin: Nginx proxies /api/ to
  // the backend. Field names must match what the backend validates (same as Gastroenterology's
  // ApplyForm and Neurology's EnquiryForm).
  async function handleSubmit(event) {
    event.preventDefault()
    if (sendingRef.current) return

    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      formRef.current?.querySelector('[aria-invalid="true"]')?.focus()
      return
    }

    sendingRef.current = true
    setStatus('sending')
    setSubmitError('')
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          doctor_name: values.name.trim(),
          email: values.email.trim(),
          mobile_number: values.phone.trim(),
          country: values.country.trim(),
          course_programme: values.course.trim() + (offer ? ` [${offer.leadTag}]` : ''),
          highest_qualification: values.qualification,
          website,
          ...(offer && { campaign: offer.campaign }),
        }),
        signal: AbortSignal.timeout(20000),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok || !data.success) {
        // Keep what was typed so the user can retry without retyping.
        setSubmitError(data.error || GENERIC_ERROR)
        setStatus('error')
        return
      }
      setValues(EMPTY)
      setWebsite('')
      setStatus('success')
      // No code in the reply: the usual thank-you is shown instead.
      if (offer && data.promoCode) {
        setPromoCode(data.promoCode)
        onPromoCode?.(data.promoCode)
      }
    } catch {
      setSubmitError(NETWORK_ERROR)
      setStatus('error')
    } finally {
      sendingRef.current = false
    }
  }

  if (promoCode) return <PromoCodeResult code={promoCode} />

  const coursesListed = coursesStatus === 'ready' && courses.length > 0
  const coursesLoading = coursesStatus === 'loading'

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="relative space-y-5">
      {/* Honeypot: off-screen and out of the tab order; the API discards enquiries that fill it.
          Its name avoids words like "website" or "url", which browser autofill and password managers
          fill even when hidden. The value is still sent under the `website` key. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Leave this empty
          <input
            type="text"
            name="hp_check_field"
            tabIndex={-1}
            autoComplete="off"
            data-lpignore="true"
            data-1p-ignore="true"
            data-form-type="other"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
          />
        </label>
      </div>

      <div className={`grid gap-5 ${layout === 'wide' ? 'sm:grid-cols-2' : ''}`}>
        <Field {...fieldProps('name', 'Doctor Name')} autoComplete="name" />
        <Field {...fieldProps('email', 'Email')} type="email" autoComplete="email" />
        <Field {...fieldProps('phone', 'Mobile Number')} type="tel" inputMode="tel" autoComplete="tel" />
        <Field {...fieldProps('country', 'Country')} autoComplete="country-name" />

        {coursesListed || coursesLoading ? (
          <Field {...fieldProps('course', 'Course / Programme')} as="select" disabled={coursesLoading}>
            <option value="" disabled>
              {coursesLoading ? 'Loading courses…' : 'Select a course'}
            </option>
            {courses.map((course) => (
              <option key={course.slug} value={course.title}>
                {course.title}
              </option>
            ))}
          </Field>
        ) : (
          <Field {...fieldProps('course', 'Course / Programme')} placeholder="e.g. Fellowship in Oncology" />
        )}

        <Field {...fieldProps('qualification', 'Highest Qualification')} as="select">
          <option value="" disabled>
            Select qualification
          </option>
          {QUALIFICATIONS.map((qualification) => (
            <option key={qualification} value={qualification}>
              {qualification}
            </option>
          ))}
        </Field>
      </div>

      <button
        type="submit"
        disabled={sending}
        aria-busy={sending}
        className="btn-primary w-full gap-2 disabled:cursor-wait disabled:opacity-70"
      >
        {sending ? (
          <>
            <span
              aria-hidden="true"
              className="size-4 animate-spin rounded-full border-2 border-ink-900/30 border-t-ink-900 motion-reduce:animate-none"
            />
            Sending…
          </>
        ) : (
          submitLabel
        )}
      </button>

      <div aria-live="polite">
        {status === 'success' && (
          <p role="status" className="rounded-lg bg-primary-50 px-4 py-3 text-small font-semibold text-primary-800">
            {SUCCESS_MESSAGE}
          </p>
        )}
        {status === 'error' && (
          <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-small font-semibold text-red-700">
            {submitError}
          </p>
        )}
      </div>
    </form>
  )
}
