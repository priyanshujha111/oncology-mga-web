import { useEffect, useState } from 'react'
import { loadCourseList } from '../data/oncologyCourseApi.js'

// Shown if the course API cannot be reached and no counts came with the page (counts from the live list
// on 19 December 2026). Keep these in step with the live catalogue.
export const FALLBACK_STATS = { total: 551, fellowship: 438, certificate: 49, pgDiploma: 64 }

// Computed once and shared by every component that uses the hook. Prerendered pages arrive with the counts
// made at build time (see seedCourseStats), so every visit to a deployment shows the same numbers and the
// browser never downloads the course list for them.
let cachedStats = null

export function seedCourseStats(stats) {
  cachedStats = stats
}

export function countCourses(list) {
  const countType = (type) => list.filter((course) => String(course.type ?? '').trim().toLowerCase() === type).length
  return {
    total: list.length,
    fellowship: countType('fellowship'),
    certificate: countType('certificate'),
    pgDiploma: countType('pg diploma'),
  }
}

// Returns { stats, loading, error }. On failure, stats holds FALLBACK_STATS and error is set.
// The full course list is a ~280 KB download, so nothing is fetched until `enabled` is true (StatsCounter
// turns it on as its section nears the screen); until then it reports loading.
export default function useCourseStats(enabled = true) {
  const [state, setState] = useState(() =>
    cachedStats ? { stats: cachedStats, loading: false, error: null } : { stats: null, loading: true, error: null },
  )

  useEffect(() => {
    if (cachedStats || !enabled) return
    let active = true

    loadCourseList()
      .then((list) => {
        cachedStats = countCourses(list)
        if (active) setState({ stats: cachedStats, loading: false, error: null })
      })
      .catch((error) => {
        console.error('Could not load course stats:', error)
        if (active) setState({ stats: FALLBACK_STATS, loading: false, error })
      })

    return () => {
      active = false
    }
  }, [enabled])

  return state
}
