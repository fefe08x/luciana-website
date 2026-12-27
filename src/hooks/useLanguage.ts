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

export function useLanguage() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage)

  useEffect(() => {
    document.documentElement.lang = language
    document.title = translations[language].meta.title

    const description = document.querySelector('meta[name="description"]')
    if (description) {
      description.setAttribute('content', translations[language].meta.description)
    }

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
