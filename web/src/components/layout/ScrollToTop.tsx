import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Resets scroll on navigation. When the URL carries a hash (an in-page anchor
 * such as `/learn#reference` or `/evaluation#bar-1d`), scrolls to that element
 * instead: on a client-side navigation the browser won't do it by itself, and
 * the target may only appear once the page's lazy chunk has loaded, so we
 * retry briefly before giving up.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
      return
    }
    let id: string
    try {
      id = decodeURIComponent(hash.slice(1))
    } catch {
      return
    }
    let tries = 0
    let timer: number | undefined
    const attempt = () => {
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ block: 'start' })
        return
      }
      if (++tries < 40) timer = window.setTimeout(attempt, 50)
    }
    attempt()
    return () => window.clearTimeout(timer)
  }, [pathname, hash])

  return null
}
