import { useEffect, useState } from 'react'

const API_URL = 'https://24x7.medicalglobalacademy.com/api/hospitals'
// The strip sits well down the page, so a slow API gets a few seconds before the fallback list is shown.
const TIMEOUT_MS = 8000

// Shown when the hospitals API fails, is too slow or returns nothing. This was the hardcoded list
// before the strip was wired to the API (November 2026); names only, so each shows its initial.
// TODO: confirm these hospitals are partners for the oncology programs.
export const FALLBACK_HOSPITALS = [
  'Medanta',
  'Fortis',
  'Manipal Hospitals',
  'Jeeban Suraksha Hospital',
  'Max Hospital',
  'Adarsh Hospital',
  'Arias Hospital (Maternity Hospital)',
  'Criticare Hospital',
  'Curasia Hospital',
  'Dhanashree Hospital',
  'Divine Heart Hospital',
  'EMM Hospital & Research Centre',
  'Fauziya Hospital',
  'IK Hospital',
  'Kurla Nursing Home',
  'Lunge Multi Speciality Hospital',
  'Mathan Hospital',
  'Matoshree Hospital',
  'Medinity Hospital',
  'Meitra Hospital',
  'Noida International Institute of Medical Sciences',
  'Palm View Elite Health',
  'Pushpagiri Institute of Medical Sciences & Research Centre',
  'Radha Krishna Hospital',
  'Shivam Hospital',
  'Silver Streak Super Speciality Hospital',
  'Sparsh Hospital',
  'TSS Shripad Hegde Kadave Institute of Medical Science',
  'Under the Layers Clinic',
  'Vennela Hospital',
  'Vijaya Diagnostics',
].map((name) => ({ name, logo: null }))

// Some logo URLs in the API carry stray whitespace (a leading tab). Anything that is not an
// http(s) URL counts as no logo, so the chip shows the initial instead of a broken image.
function cleanLogo(logo) {
  if (typeof logo !== 'string') return null
  try {
    const url = new URL(logo.trim())
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null
  } catch {
    return null
  }
}

// Only name and logo are used; location is left out on purpose.
function toHospitals(body) {
  if (!body?.status || !Array.isArray(body.data)) throw new Error('Hospitals API returned an unexpected response')
  const hospitals = body.data
    .map((entry) => ({ name: String(entry?.name ?? '').trim(), logo: cleanLogo(entry?.logo) }))
    // Names key the strip's chips, so a repeated name is shown once.
    .filter((hospital, index, all) => hospital.name && all.findIndex((other) => other.name === hospital.name) === index)
  if (hospitals.length === 0) throw new Error('Hospitals API returned no hospitals')
  return hospitals
}

// Fetched once per page load and shared, so going back to Home does not ask again.
let cachedHospitals = null
let pendingRequest = null

function loadHospitals() {
  pendingRequest ??= fetch(API_URL, { signal: AbortSignal.timeout(TIMEOUT_MS) })
    .then((response) => {
      if (!response.ok) throw new Error(`Hospitals API responded with ${response.status}`)
      return response.json()
    })
    .then((body) => {
      cachedHospitals = toHospitals(body)
      return cachedHospitals
    })
    .catch((error) => {
      pendingRequest = null // Let the next visit to Home try again.
      throw error
    })
  return pendingRequest
}

// Returns { hospitals, loading }. hospitals is null while loading; after a failure it is FALLBACK_HOSPITALS.
export function useHospitals() {
  const [state, setState] = useState(() =>
    cachedHospitals ? { hospitals: cachedHospitals, loading: false } : { hospitals: null, loading: true },
  )

  useEffect(() => {
    if (cachedHospitals) return
    let active = true

    loadHospitals()
      .then((hospitals) => {
        if (active) setState({ hospitals, loading: false })
      })
      .catch((error) => {
        console.error('Could not load hospitals:', error)
        if (active) setState({ hospitals: FALLBACK_HOSPITALS, loading: false })
      })

    return () => {
      active = false
    }
  }, [])

  return state
}
