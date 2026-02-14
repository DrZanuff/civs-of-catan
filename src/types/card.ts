/** Catan resource types for construction costs */
export type ResourceType = 'wood' | 'brick' | 'sheep' | 'wheat' | 'ore'

/** Cost of one buildable: array of resource types (e.g. [wood, wood, ore] = 2 wood, 1 ore) */
export type BuildCost = ResourceType[]

export interface ConstructionCosts {
  road: BuildCost
  boat: BuildCost
  settlement: BuildCost
  city: BuildCost
  developmentCard: BuildCost
}

export interface Civilization {
  id: string
  nameKey: string
  descriptionKey: string
  backgroundImage: string
  isEuropean: boolean
  /** Construction costs (default: standard Catan). Override per civ if needed. */
  costs?: ConstructionCosts
  /** Override for custom cards: names per language */
  customName?: { pt: string; en: string }
  /** Override for custom cards: descriptions per language */
  customDescription?: { pt: string; en: string }
}

export type Card = Civilization
