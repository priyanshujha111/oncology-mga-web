// Remembers, for this browser session, that the enquiry modal has been opened (from any button or on
// its own), so it never auto-opens again. Written by EnquiryModalContext, read by the Header's timer.
const ENQUIRY_SHOWN_KEY = 'enquiryModalShown'

// sessionStorage can throw (storage disabled); then it simply behaves as not yet shown.
export function enquiryAlreadyShown() {
  try {
    return sessionStorage.getItem(ENQUIRY_SHOWN_KEY) === '1'
  } catch {
    return false
  }
}

export function markEnquiryShown() {
  try {
    sessionStorage.setItem(ENQUIRY_SHOWN_KEY, '1')
  } catch {
    // Storage unavailable: nothing to remember.
  }
}
