import { useEffect, useState } from 'react'

/* --- GitHub Pages SPA restore ------------------------------------------
   Direct visits to /chicken or /tea hit GitHub Pages' static 404.html,
   which bounces back to /?p=<original path>. Restore the real URL here,
   before React renders, so useRoute() sees the intended page. The
   sessionStorage 'redirect' entry is a fallback for when the ?p= param
   has been stripped (e.g. by analytics/cleanup scripts). */
const params = new URLSearchParams(window.location.search)
const redirected = params.get('p')
if (redirected) {
  window.history.replaceState({}, '', redirected)
} else {
  const stored = window.sessionStorage.getItem('redirect')
  if (stored && stored !== window.location.pathname + window.location.search) {
    window.history.replaceState({}, '', stored)
    window.sessionStorage.removeItem('redirect')
  }
}

/** Read the current location (path + hash) — the two halves that decide
    which page renders and which section anchor is targeted. */
function readLocation() {
  return { path: window.location.pathname, hash: window.location.hash }
}

/** Current pathname, kept in sync with back/forward and in-app navigation.
    Re-renders when the hash changes too, so hash-only navigation (e.g.
    clicking a #menu link) is always observed by the app. */
export function useRoute() {
  const [loc, setLoc] = useState(readLocation)

  useEffect(() => {
    const onChange = () => setLoc(readLocation())
    window.addEventListener('popstate', onChange)
    window.addEventListener('hashchange', onChange)
    window.addEventListener('app:navigate', onChange)
    return () => {
      window.removeEventListener('popstate', onChange)
      window.removeEventListener('hashchange', onChange)
      window.removeEventListener('app:navigate', onChange)
    }
  }, [])

  return loc.path
}

/** Scroll to the section named by the current location's hash, if any.
    Runs on location change (initial load, anchor clicks, back/forward)
    so anchor navigation always moves the page to the right section. */
export function useHashScroll() {
  const [loc, setLoc] = useState(readLocation)

  useEffect(() => {
    const onChange = () => setLoc(readLocation())
    window.addEventListener('popstate', onChange)
    window.addEventListener('hashchange', onChange)
    window.addEventListener('app:navigate', onChange)
    return () => {
      window.removeEventListener('popstate', onChange)
      window.removeEventListener('hashchange', onChange)
      window.removeEventListener('app:navigate', onChange)
    }
  }, [])

  const { path, hash } = loc

  useEffect(() => {
    const id = hash.replace(/^#/, '')
    if (!id) return
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'auto', block: 'start' })
    } else {
      // Section may not be mounted yet (fonts/images can shift layout);
      // retry once the page has finished loading.
      const onLoaded = () =>
        document.getElementById(id)?.scrollIntoView({ behavior: 'auto', block: 'start' })
      window.addEventListener('load', onLoaded, { once: true })
      return () => window.removeEventListener('load', onLoaded)
    }
  }, [path, hash])
}

/** SPA navigation without a page reload. Falls back to a normal link
    when JS navigation is unavailable (the href is always the real URL). */
export function navigate(path) {
  window.history.pushState({}, '', path)
  window.dispatchEvent(new Event('app:navigate'))
  window.scrollTo(0, 0)
}