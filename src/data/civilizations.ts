import type { Civilization } from '@/types/card'
import { CIV_COSTS } from '@/data/costs'

/** Default background key for custom cards (resolved in Card via assets/bg). */
export const DEFAULT_BACKGROUND = 'european'

export const INITIAL_CIVILIZATIONS: Civilization[] = [
  {
    id: 'european',
    nameKey: 'civ.european',
    descriptionKey: 'civ.description.european',
    backgroundImage: 'european',
    isEuropean: true,
    costs: CIV_COSTS.european,
  },
  {
    id: 'egyptian',
    nameKey: 'civ.egyptian',
    descriptionKey: 'civ.description.egyptian',
    backgroundImage: 'egyptian',
    isEuropean: false,
    costs: CIV_COSTS.egyptian,
  },
  {
    id: 'african',
    nameKey: 'civ.african',
    descriptionKey: 'civ.description.african',
    backgroundImage: 'african',
    isEuropean: false,
    costs: CIV_COSTS.african,
  },
  {
    id: 'japanese',
    nameKey: 'civ.japanese',
    descriptionKey: 'civ.description.japanese',
    backgroundImage: 'japanese',
    isEuropean: false,
    costs: CIV_COSTS.japanese,
  },
  {
    id: 'arabian',
    nameKey: 'civ.arabian',
    descriptionKey: 'civ.description.arabian',
    backgroundImage: 'arabian',
    isEuropean: false,
    costs: CIV_COSTS.arabian,
  },
  {
    id: 'indian',
    nameKey: 'civ.indian',
    descriptionKey: 'civ.description.indian',
    backgroundImage: 'indian',
    isEuropean: false,
    costs: CIV_COSTS.indian,
  },
  {
    id: 'babylonian',
    nameKey: 'civ.babylonian',
    descriptionKey: 'civ.description.babylonian',
    backgroundImage: 'babylonian',
    isEuropean: false,
    costs: CIV_COSTS.babylonian,
  },
  {
    id: 'roman',
    nameKey: 'civ.roman',
    descriptionKey: 'civ.description.roman',
    backgroundImage: 'roman',
    isEuropean: false,
    costs: CIV_COSTS.roman,
  },
]
