import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Scrolls to top on route change, unless there's an in-page anchor to jump to. */
export default function ScrollToTop() {
  const location = useLocation()

  useEffect(() => {
    if (!location.hash || location.pathname === '/wish') {
      window.scrollTo(0, 0)
      return undefined
    }

    const id = decodeURIComponent(location.hash.slice(1))
    let frame
    let attempts = 0

    // The target can belong to a lazy-loaded route, so wait for it to mount.
    const scrollWhenReady = () => {
      const element = document.getElementById(id)
      if (element) {
        element.scrollIntoView({ behavior: 'auto', block: 'start' })
        return
      }
      if (attempts++ < 30) {
        frame = window.requestAnimationFrame(scrollWhenReady)
      } else {
        window.scrollTo(0, 0)
      }
    }

    frame = window.requestAnimationFrame(scrollWhenReady)
    return () => window.cancelAnimationFrame(frame)
  }, [location.pathname, location.hash])

  return null
}
