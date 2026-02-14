import { CardGrid } from '@/components/CardGrid'
import { useCivilizations } from '@/contexts/CivilizationsContext'

export function HomePage() {
  const { civilizations } = useCivilizations()

  return <CardGrid cards={civilizations} />
}
