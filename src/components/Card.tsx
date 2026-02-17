import { useState } from 'react'
import type { Civilization, ResourceType } from '@/types/card'
import { useI18n } from '@/contexts/I18nContext'
import { STANDARD_COSTS } from '@/data/costs'
import { getBgUrl, DEFAULT_BG_URL } from '@/assets/bg'

import woodIcon from '@/assets/icons/wood.png'
import brickIcon from '@/assets/icons/brick.png'
import sheepIcon from '@/assets/icons/wool.png'
import wheatIcon from '@/assets/icons/wheat.png'
import oreIcon from '@/assets/icons/ore.png'

const RESOURCE_ICONS: Record<ResourceType, string> = {
  wood: woodIcon,
  brick: brickIcon,
  sheep: sheepIcon,
  wheat: wheatIcon,
  ore: oreIcon,
}

interface CardProps {
  card: Civilization
  className?: string
  /** When provided, the card is clickable (e.g. grid). When omitted, card is display-only (detail/print). */
  onClick?: () => void
}

function CostIcons({ cost }: { cost: string[] }) {
  return (
    <span className="inline-flex items-center gap-1 flex-wrap">
      {cost.map((r, i) => (
        <img
          key={i}
          src={RESOURCE_ICONS[r as ResourceType]}
          alt=""
          className="w-6 h-6 object-contain"
        />
      ))}
    </span>
  )
}

export function Card({ card, className = '', onClick }: CardProps) {
  const { t, language } = useI18n()
  const [bgError, setBgError] = useState(false)

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (onClick && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault()
      onClick()
    }
  }

  const name = card.customName?.[language] ?? t(card.nameKey)
  const description =
    card.customDescription?.[language] ?? t(card.descriptionKey)
  const intro = t('card.intro')
  const after = t('card.after')
  const bodyText = intro + after + description

  const costs = card.costs ?? STANDARD_COSTS
  const bgImage = getBgUrl(card.backgroundImage) || DEFAULT_BG_URL

  const content = (
    <div
      className={`
        relative flex-1 min-h-0 min-w-0 flex flex-col overflow-hidden
        bg-white text-stone-800 shadow rounded-sm
        ${className}
      `}>
      {/* Background: white base + image with low opacity */}
      <div className="absolute inset-0 bg-white" aria-hidden />
      {!bgError && (
        <div
          className="absolute inset-0 opacity-80 bg-cover bg-center"
          style={{ backgroundImage: `url(${bgImage})` }}
          aria-hidden>
          <img
            src={bgImage}
            alt=""
            className="sr-only"
            onError={() => setBgError(true)}
          />
        </div>
      )}

      {/* Content with semi-transparent white behind text/icons */}
      <div className="relative flex flex-col flex-1 min-h-0 p-2">
        <div className="bg-white/65 rounded p-1">
          <h2 className="font-display text-sm font-bold text-catan-green text-center leading-tight">
            {name}
          </h2>

          {/* Row 1: Roads + Boats */}
          <div className="flex gap-3 text-[10px]">
            <div className="flex-1">
              <div className="font-medium mb-0.5">{t('card.cost.roads')}</div>
              <CostIcons cost={costs.road} />
            </div>
            <div className="flex-1">
              <div className="font-medium mb-0.5">{t('card.cost.boats')}</div>
              <CostIcons cost={costs.boat} />
            </div>
          </div>

          {/* Row 2: Settlement */}
          <div className="text-[10px]">
            <div className="font-medium mb-0.5">
              {t('card.cost.settlement')}
            </div>
            <CostIcons cost={costs.settlement} />
          </div>

          {/* Row 3: City */}
          <div className="text-[10px]">
            <div className="font-medium mb-0.5">{t('card.cost.city')}</div>
            <CostIcons cost={costs.city} />
          </div>

          {/* Row 4: Development cards */}
          <div className="text-[10px]">
            <div className="font-medium mb-0.5">
              {t('card.cost.developmentCard')}
            </div>
            <CostIcons cost={costs.developmentCard} />
          </div>
        </div>

        <div className="bg-white/65 rounded p-1 mt-1 flex-1 min-h-0">
          <p className="text-[8px] leading-tight font-body">{bodyText}</p>
        </div>
      </div>
    </div>
  )

  const frameClass =
    'relative inline-block card-size flex flex-col bg-[#f5f0e6] border-2 bg-[#f5f0e6] rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-catan-gold focus-visible:ring-offset-2 p-[2.5mm] box-border'

  // const cornerMark =
  //   'absolute w-[2.5mm] h-[2.5mm] flex items-center justify-center pointer-events-none text-gray-400 text-[2mm] leading-none font-light'

  // const corners = (
  //   <>
  //     <span className={`${cornerMark} left-0 top-0`} aria-hidden>
  //       +
  //     </span>
  //     <span className={`${cornerMark} right-0 top-0`} aria-hidden>
  //       +
  //     </span>
  //     <span className={`${cornerMark} left-0 bottom-0`} aria-hidden>
  //       +
  //     </span>
  //     <span className={`${cornerMark} right-0 bottom-0`} aria-hidden>
  //       +
  //     </span>
  //   </>
  // )

  if (onClick) {
    return (
      <div
        role="button"
        tabIndex={0}
        onClick={onClick}
        onKeyDown={handleKeyDown}
        className={`${frameClass} cursor-pointer hover:opacity-95 transition-opacity`}>
        {/* {corners} */}
        {content}
      </div>
    )
  }

  return (
    <div className={frameClass} data-export-card>
      {/* {corners} */}
      {content}
    </div>
  )
}
