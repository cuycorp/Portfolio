import type { MetaDescriptor } from 'react-router'

/** Full public address of a path inside the site, e.g. "/about/" -> https://.../Portfolio/about/ */
export const absoluteUrl = (pathname: string) => __SITE_URL__ + pathname.replace(/^\//, '')

/**
 * Everything a page needs in its <head>: title, description, the link preview shown
 * when the address is pasted into LinkedIn or a chat (with a picture, given as a path
 * inside the site), and its one public address.
 */
export function pageMeta({ pathname, title, description, image }: { pathname: string; title: string; description: string; image?: string }): MetaDescriptor[] {
  const url = absoluteUrl(pathname)
  return [
    { title },
    { name: 'description', content: description },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: 'Francesca Camarena' },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:url', content: url },
    { property: 'og:locale', content: 'en_GB' },
    ...(image ? [{ property: 'og:image', content: absoluteUrl(image) }] : []),
    { name: 'twitter:card', content: image ? 'summary_large_image' : 'summary' },
    { tagName: 'link', rel: 'canonical', href: url },
  ]
}
