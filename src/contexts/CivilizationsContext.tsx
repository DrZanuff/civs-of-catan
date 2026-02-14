import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from 'react'
import type { Civilization } from '@/types/card'
import { INITIAL_CIVILIZATIONS } from '@/data/civilizations'

const STORAGE_KEY = 'civs-of-catan-cards'

interface CivilizationsContextValue {
  civilizations: Civilization[]
  getCard: (id: string) => Civilization | undefined
  addCard: (card: Civilization) => void
  updateCard: (id: string, card: Partial<Civilization>) => void
  removeCard: (id: string) => void
}

const CivilizationsContext = createContext<CivilizationsContextValue | null>(null)

function loadStored(): Civilization[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as Civilization[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function mergeWithInitial(custom: Civilization[]): Civilization[] {
  const initialIds = new Set(INITIAL_CIVILIZATIONS.map((c) => c.id))
  const customOnly = custom.filter((c) => !initialIds.has(c.id))
  return [...INITIAL_CIVILIZATIONS, ...customOnly]
}

export function CivilizationsProvider({ children }: { children: ReactNode }) {
  const [civilizations, setCivilizations] = useState<Civilization[]>(() => {
    const custom = loadStored()
    return mergeWithInitial(custom)
  })

  useEffect(() => {
    const custom = civilizations.filter(
      (c) => !INITIAL_CIVILIZATIONS.some((i) => i.id === c.id)
    )
    localStorage.setItem(STORAGE_KEY, JSON.stringify(custom))
  }, [civilizations])

  const getCard = useCallback(
    (id: string) => civilizations.find((c) => c.id === id),
    [civilizations]
  )

  const addCard = useCallback((card: Civilization) => {
    setCivilizations((prev) => {
      if (prev.some((c) => c.id === card.id)) return prev
      return [...prev, card]
    })
  }, [])

  const updateCard = useCallback((id: string, updates: Partial<Civilization>) => {
    setCivilizations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates } : c))
    )
  }, [])

  const removeCard = useCallback((id: string) => {
    setCivilizations((prev) => prev.filter((c) => c.id !== id))
  }, [])

  return (
    <CivilizationsContext.Provider
      value={{
        civilizations,
        getCard,
        addCard,
        updateCard,
        removeCard,
      }}
    >
      {children}
    </CivilizationsContext.Provider>
  )
}

export function useCivilizations() {
  const ctx = useContext(CivilizationsContext)
  if (!ctx) throw new Error('useCivilizations must be used within CivilizationsProvider')
  return ctx
}
