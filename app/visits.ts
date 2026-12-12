// Counts visits with GoatCounter, without cookies and without loading its script: the
// site calls its counting address itself, which GoatCounter documents as stable
// (https://www.goatcounter.com/help/pixel).
import { useEffect } from 'react'
import { useLocation } from 'react-router'

/** Counts each page shown, whether opened by its address or from another page of the site. */
export function useCountedVisits() {
  const { pathname } = useLocation()
  useEffect(() => countVisit(pathname), [pathname])
}

/**
 * Only people on the published site count: not a local preview, nor a browser driven by a
 * test. The bare address only redirects, so the homepage it leads to is counted instead.
 */
const isVisit = (path: string) =>
  __GOATCOUNTER__ !== '' && window.location.href.startsWith(__SITE_URL__) && !navigator.webdriver && path !== '/'

/** The path is the one inside the site, so the counts carry over to a custom domain. */
function countVisit(path: string) {
  if (!isVisit(path)) return
  const visit = new URLSearchParams({
    p: path,
    t: document.title,
    r: document.referrer,
    s: String(window.screen.width),
  })
  navigator.sendBeacon(`https://${__GOATCOUNTER__}.goatcounter.com/count?${visit}`)
}
