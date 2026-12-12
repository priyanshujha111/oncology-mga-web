import { useEffect, useRef, useState } from 'react'

// Returns [ref, seen]. `seen` flips to true once, when the element first scrolls into view.
// rootMargin grows the viewport for the check: '600px 0px' flips it when the element is still 600px
// below the screen, which is how sections start loading heavy data just before they are reached.
export default function useSeenOnce(threshold = 0.15, rootMargin = '0px') {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true)
          observer.disconnect()
        }
      },
      { threshold, rootMargin },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [threshold, rootMargin])

  return [ref, seen]
}
