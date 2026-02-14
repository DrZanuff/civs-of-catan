import { useNavigate } from 'react-router-dom'
import type { Civilization } from '@/types/card'
import { Card } from './Card'

interface CardGridProps {
  cards: Civilization[]
}

export function CardGrid({ cards }: CardGridProps) {
  const navigate = useNavigate()
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 justify-items-center">
      {cards.map((card) => (
        <Card
          key={card.id}
          card={card}
          onClick={() => navigate(`/card/${card.id}`)}
        />
      ))}
    </div>
  )
}
