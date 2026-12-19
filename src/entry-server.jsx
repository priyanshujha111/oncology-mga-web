import { StrictMode } from 'react'
import { prerender } from 'react-dom/static'
import { HelmetProvider } from 'react-helmet-async'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'

// Used only at build time, by scripts/prerender.mjs.
export {
  loadCourseDetail,
  loadCourseList,
  loadOncologyCourses,
  seedCourseDetail,
  seedCourses,
} from './data/oncologyCourseApi.js'
export { countCourses, seedCourseStats } from './hooks/useCourseStats.js'

// Returns the HTML of one page. The tree must match the one in main.jsx, which takes this HTML over.
export async function renderPage(path) {
  const errors = []
  const { prelude } = await prerender(
    <StrictMode>
      <HelmetProvider>
        <StaticRouter location={path}>
          <App />
        </StaticRouter>
      </HelmetProvider>
    </StrictMode>,
    {
      // By default React moves large sections to the end of the HTML and puts them in place with a
      // script, which a crawler without JS would not run.
      progressiveChunkSize: Infinity,
      onError: (error) => errors.push(error),
    },
  )
  const html = await new Response(prelude).text()
  if (errors.length > 0) throw errors[0]
  return html
}
