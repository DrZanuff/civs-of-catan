import type { ConstructionCosts } from '@/types/card'

/** Standard / European construction costs */
export const STANDARD_COSTS: ConstructionCosts = {
  road: ['wood', 'brick'],
  boat: ['wood', 'sheep'],
  settlement: ['wood', 'brick', 'wheat', 'sheep'],
  city: ['wheat', 'wheat', 'ore', 'ore', 'ore'],
  developmentCard: ['wheat', 'sheep', 'ore'],
}

/** Per-civilization construction costs */
export const CIV_COSTS: Record<string, ConstructionCosts> = {
  european: {
    road: ['wood', 'brick'],
    boat: ['wood', 'sheep'],
    settlement: ['wood', 'brick', 'wheat', 'sheep'],
    city: ['wheat', 'wheat', 'ore', 'ore', 'ore'],
    developmentCard: ['wheat', 'sheep', 'ore'],
  },
  egyptian: {
    road: ['brick', 'ore'],
    boat: ['wood', 'wood'],
    settlement: ['wood', 'wood', 'wheat', 'sheep'],
    city: ['brick', 'brick', 'wheat', 'sheep', 'sheep'],
    developmentCard: ['wheat', 'ore', 'ore'],
  },
  african: {
    road: ['sheep', 'ore'],
    boat: ['wood', 'wood'],
    settlement: ['wood', 'wheat', 'wheat', 'sheep'],
    city: ['wood', 'brick', 'brick', 'sheep', 'sheep'],
    developmentCard: ['brick', 'wheat', 'ore'],
  },
  japanese: {
    road: ['wood', 'ore'],
    boat: ['wood', 'sheep'],
    settlement: ['wood', 'wood', 'brick', 'wheat'],
    city: ['brick', 'wheat', 'sheep', 'ore', 'ore'],
    developmentCard: ['wheat', 'wheat', 'sheep'],
  },
  arabian: {
    road: ['sheep', 'ore'],
    boat: ['wood', 'sheep'],
    settlement: ['wood', 'wheat', 'wheat', 'sheep'],
    city: ['wood', 'brick', 'brick', 'sheep', 'ore'],
    developmentCard: ['brick', 'wheat', 'sheep'],
  },
  indian: {
    road: ['ore', 'ore'],
    boat: ['wood', 'sheep'],
    settlement: ['brick', 'brick', 'wheat', 'wheat'],
    city: ['wood', 'brick', 'wheat', 'sheep', 'ore'],
    developmentCard: ['wood', 'brick', 'sheep'],
  },
  babylonian: {
    road: ['brick', 'ore'],
    boat: ['wood', 'wood'],
    settlement: ['wood', 'brick', 'wheat', 'ore'],
    city: ['brick', 'brick', 'wheat', 'ore', 'ore'],
    developmentCard: ['sheep', 'sheep', 'sheep'],
  },
  roman: {
    road: ['brick', 'brick'],
    boat: ['wood', 'wood'],
    settlement: ['wood', 'wheat', 'sheep', 'sheep'],
    city: ['wood', 'brick', 'wheat', 'ore', 'ore'],
    developmentCard: ['wheat', 'sheep', 'ore'],
  },
}
