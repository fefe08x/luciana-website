import { useEffect, useState } from 'react'
import { translations, type Language } from '../data/translations'

const STORAGE_KEY = 'luciana-language'

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'es'

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'es' || stored === 'en') return stored
  } catch {
    return 'es'
  }

  return 'es'
}

function upsertMeta(
  attribute: 'name' | 'property',
  key: string,
  content: string,
) {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  )

  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }

  element.setAttribute('content', content)
}

function ensureCanonicalUrl() {
  const existing = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  )

  if (existing) {
    upsertMeta('property', 'og:url', existing.href)
    return
  }

  const url = new URL(window.location.href)
  url.hash = ''
  url.search = ''
  if (url.pathname.endsWith('/index.html')) {
    url.pathname = url.pathname.slice(0, -'index.html'.length)
  }

  const canonical = document.createElement('link')
  canonical.rel = 'canonical'
  canonical.href = url.href
  document.head.appendChild(canonical)
  upsertMeta('property', 'og:url', url.href)
}

export function useLanguage() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage)

  useEffect(() => {
    const meta = translations[language].meta
    const alternateMeta = translations[language === 'es' ? 'en' : 'es'].meta

    document.documentElement.lang = language
    document.title = meta.title
    upsertMeta('name', 'description', meta.description)
    upsertMeta('property', 'og:title', meta.title)
    upsertMeta('property', 'og:description', meta.description)
    upsertMeta('property', 'og:locale', meta.locale)
    upsertMeta('property', 'og:locale:alternate', alternateMeta.locale)
    upsertMeta('name', 'twitter:title', meta.title)
    upsertMeta('name', 'twitter:description', meta.description)
    ensureCanonicalUrl()

    try {
      window.localStorage.setItem(STORAGE_KEY, language)
    } catch {
      return
    }
  }, [language])

  return {
    language,
    setLanguage,
    t: translations[language],
  }
}
