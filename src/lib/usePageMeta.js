import { useEffect } from 'react'
import { SITE } from './site.js'

const DEFAULT_IMAGE = '/og-image.jpg'
const DEFAULT_TITLE = 'Personalized wishes, shared with one link'

function upsertMeta(attribute, key, content) {
  if (!content) return
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function upsertLink(rel, href) {
  if (!href) return
  let element = document.head.querySelector(`link[rel="${rel}"]`)
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', rel)
    document.head.appendChild(element)
  }
  element.setAttribute('href', href)
}

function absolute(path) {
  try {
    return new URL(path, SITE.url).href
  } catch {
    return SITE.url
  }
}

/**
 * Keeps the document head correct for the current route: title, description,
 * canonical URL, Open Graph/Twitter cards and robots directives.
 *
 * Pass `noindex` for private pages (shared wishes, error screens).
 */
export default function usePageMeta(title, description, options = {}) {
  const {
    path,
    noindex = false,
    image = DEFAULT_IMAGE,
    type = 'website',
  } = options

  useEffect(() => {
    const fullTitle = title ? `${title} · ${SITE.name}` : `${SITE.name} — ${DEFAULT_TITLE}`
    const summary = description || SITE.description
    const route = path || window.location.pathname || '/'
    const url = absolute(route)
    const imageUrl = absolute(image)

    document.title = fullTitle
    upsertMeta('name', 'description', summary)
    upsertMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow')
    upsertLink('canonical', url)

    upsertMeta('property', 'og:type', type)
    upsertMeta('property', 'og:site_name', SITE.name)
    upsertMeta('property', 'og:title', fullTitle)
    upsertMeta('property', 'og:description', summary)
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:image', imageUrl)
    upsertMeta('property', 'og:image:width', '1200')
    upsertMeta('property', 'og:image:height', '630')
    upsertMeta('property', 'og:image:alt', `${SITE.name} — ${SITE.tagline}`)

    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', fullTitle)
    upsertMeta('name', 'twitter:description', summary)
    upsertMeta('name', 'twitter:image', imageUrl)
    upsertMeta('name', 'twitter:image:alt', `${SITE.name} — ${SITE.tagline}`)
  }, [title, description, path, noindex, image, type])
}
