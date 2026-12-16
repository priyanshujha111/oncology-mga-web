// The Christmas offer, shared by the popup (Home and course pages), the Courses page banner and the card badges.

// When the offer ends (+05:30 = IST). Change the date here: the popup, banner and badges all
// stop showing after it.
// TODO: confirm the real end date and time with the MGA team.
export const OFFER_ENDS_AT = new Date('2026-12-31T23:59:59+05:30').getTime()

// Passed to the enquiry modal when it is opened from the offer (never from the Header).
//   campaign: sent to /api/enquiry, which replies with a promo code and emails it to the lead
//   leadTag:  added after the course name, because the CSV export has no campaign column
export const CHRISTMAS_OFFER = {
  campaign: 'oncology_christmas_offer_2026',
  leadTag: '20% Christmas offer',
}

// Course types the offer covers (values from the course API). PG Diplomas ("Pg Diploma") are not
// part of it, so their cards get no badge.
const OFFER_COURSE_TYPES = ['Fellowship', 'Certificate']

export const isOfferActive = () => Date.now() < OFFER_ENDS_AT
export const isOfferCourse = (course) => OFFER_COURSE_TYPES.includes(course.type)
