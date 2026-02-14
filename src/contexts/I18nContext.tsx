import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from 'react'

export type Language = 'pt' | 'en'

type Translations = Record<string, string | Record<string, string>>

interface I18nContextValue {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
  getTranslation: (key: string, lang: Language) => string
  loading: boolean
}

const I18nContext = createContext<I18nContextValue | null>(null)

function getNested(obj: Record<string, unknown>, path: string): string | undefined {
  const parts = path.split('.')
  let current: unknown = obj
  for (const part of parts) {
    if (current == null || typeof current !== 'object') return undefined
    current = (current as Record<string, unknown>)[part]
  }
  return typeof current === 'string' ? current : undefined
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const stored = localStorage.getItem('civs-lang') as Language | null
    return stored === 'pt' || stored === 'en' ? stored : 'pt'
  })
  const [translations, setTranslations] = useState<Translations>({ pt: {}, en: {} })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const [ptRes, enRes] = await Promise.all([
          fetch('/locales/pt.json'),
          fetch('/locales/en.json'),
        ])
        const pt = await ptRes.json()
        const en = await enRes.json()
        setTranslations({ pt, en })
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem('civs-lang', lang)
  }, [])

  const t = useCallback(
    (key: string): string => {
      const value = getNested(translations[language] as Record<string, unknown>, key)
      return value ?? key
    },
    [language, translations]
  )

  const getTranslation = useCallback(
    (key: string, lang: Language): string => {
      const value = getNested(translations[lang] as Record<string, unknown>, key)
      return value ?? key
    },
    [translations]
  )

  return (
    <I18nContext.Provider value={{ language, setLanguage, t, getTranslation, loading }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used within I18nProvider')
  return ctx
}
