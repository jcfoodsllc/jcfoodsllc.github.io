import { useEffect, useState } from 'react'

/* --- GitHub Pages SPA restore ------------------------------------------
   Direct visits to /chicken or /tea hit GitHub Pages' static 404.html,
   which bounces back to /?p=<original path>. Restore the real URL here,
   before React renders, so useRoute() sees the intended page. */
const params = new URLSearchParams(window.location.search)
const redirected = params.get('p')
if (redirected) {
  window.history.replaceState({}, '', redirected)
}

/** Current pathname, kept in sync with back/forward and in-app navigation. */
export function useRoute() {
  const [path, setPath] = useState(() => window.location.pathname)

  useEffect(() => {
    const onChange = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onChange)
    window.addEventListener('app:navigate', onChange)
    return () => {
      window.removeEventListener('popstate', onChange)
      window.removeEventListener('app:navigate', onChange)
    }
  }, [])

  return path
}

/** SPA navigation without a page reload. Falls back to a normal link
    when JS navigation is unavailable (the href is always the real URL). */
export function navigate(path) {
  window.history.pushState({}, '', path)
  window.dispatchEvent(new Event('app:navigate'))
  window.scrollTo(0, 0)
}