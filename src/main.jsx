import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import App from './App.jsx'
import { seedCourseDetail, seedCourses } from './data/oncologyCourseApi.js'
import { seedCourseStats } from './hooks/useCourseStats.js'
import './index.css'

const container = document.getElementById('root')

// Keep this tree in step with the one in entry-server.jsx.
const app = (
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>
)

// These query strings change what the page first shows, and the prerendered HTML was made without them.
const CONTENT_PARAMS = ['type', 'course']
const SEED_TIMEOUT_MS = 5000

const trimSlash = (path) => path.replace(/\/+$/, '') || '/'

// True when the HTML in the document was prerendered (scripts/prerender.mjs) for this exact URL and
// the course data it was made from is loaded, so React can take it over as it is.
async function loadPrerenderedData() {
  const script = document.getElementById('prerender-data')
  if (!script) return false
  const { path, coursesUrl, detail, stats } = JSON.parse(script.textContent)
  // The catalogue counts are the same for every URL, so they are used even when the HTML is not.
  if (stats) seedCourseStats(stats)
  const params = new URLSearchParams(window.location.search)
  if (trimSlash(window.location.pathname) !== path || CONTENT_PARAMS.some((name) => params.has(name))) return false
  // Link state (React Router keeps it under `usr`) survives a reload and changes the page in the same way.
  if (CONTENT_PARAMS.some((name) => window.history.state?.usr?.[name])) return false

  if (coursesUrl) {
    const response = await fetch(coursesUrl, { signal: AbortSignal.timeout(SEED_TIMEOUT_MS) })
    if (!response.ok) return false
    seedCourses(await response.json())
  }
  if (detail) seedCourseDetail(detail.slug, detail.data)
  return true
}

loadPrerenderedData()
  .catch(() => false)
  .then((prerendered) => {
    if (prerendered) {
      hydrateRoot(container, app)
      return
    }
    // Start from an empty page. The head tags already here (the fallback title, or another page's
    // prerendered tags) go too, because each page adds its own and they would be duplicated.
    document.head
      .querySelectorAll('title, link[rel="canonical"], meta[name="description"], meta[name="robots"]')
      .forEach((tag) => tag.remove())
    container.replaceChildren()
    createRoot(container).render(app)
  })
