import { useState, useEffect } from 'react'
import type { Civilization, ConstructionCosts, ResourceType } from '@/types/card'
import { useI18n } from '@/contexts/I18nContext'
import { DEFAULT_BACKGROUND } from '@/data/civilizations'
import { STANDARD_COSTS } from '@/data/costs'

const RESOURCES: ResourceType[] = ['wood', 'brick', 'sheep', 'wheat', 'ore']

function costToString(cost: string[]): string {
  return cost.join(', ')
}
function stringToCost(s: string): ResourceType[] {
  const out: ResourceType[] = []
  const parts = s.split(/[\s,]+/).map((x) => x.trim().toLowerCase())
  for (const p of parts) {
    if (RESOURCES.includes(p as ResourceType)) out.push(p as ResourceType)
  }
  return out
}

interface CardEditorProps {
  card?: Civilization | null
  onSave: (card: Civilization) => void
  onCancel: () => void
}

export function CardEditor({ card, onSave, onCancel }: CardEditorProps) {
  const { t, getTranslation } = useI18n()
  const isNew = !card

  const [id, setId] = useState('')
  const [namePt, setNamePt] = useState('')
  const [nameEn, setNameEn] = useState('')
  const [descriptionPt, setDescriptionPt] = useState('')
  const [descriptionEn, setDescriptionEn] = useState('')
  const [backgroundImage, setBackgroundImage] = useState(DEFAULT_BACKGROUND)
  const [costRoad, setCostRoad] = useState('')
  const [costBoat, setCostBoat] = useState('')
  const [costSettlement, setCostSettlement] = useState('')
  const [costCity, setCostCity] = useState('')
  const [costDevCard, setCostDevCard] = useState('')

  useEffect(() => {
    const costs = card?.costs ?? STANDARD_COSTS
    if (card) {
      setId(card.id)
      setNamePt(card.customName?.pt ?? getTranslation(card.nameKey, 'pt'))
      setNameEn(card.customName?.en ?? getTranslation(card.nameKey, 'en'))
      setDescriptionPt(card.customDescription?.pt ?? getTranslation(card.descriptionKey, 'pt'))
      setDescriptionEn(card.customDescription?.en ?? getTranslation(card.descriptionKey, 'en'))
      setBackgroundImage(card.backgroundImage)
    } else {
      setId('')
      setNamePt('')
      setNameEn('')
      setDescriptionPt('')
      setDescriptionEn('')
      setBackgroundImage(DEFAULT_BACKGROUND)
    }
    setCostRoad(costToString(costs.road))
    setCostBoat(costToString(costs.boat))
    setCostSettlement(costToString(costs.settlement))
    setCostCity(costToString(costs.city))
    setCostDevCard(costToString(costs.developmentCard))
  }, [card, getTranslation])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const customName = namePt || nameEn ? { pt: namePt, en: nameEn } : undefined
    const customDescription =
      descriptionPt || descriptionEn
        ? { pt: descriptionPt, en: descriptionEn }
        : undefined
    const newId = isNew ? id || 'custom-' + Date.now() : card!.id
    const costs: ConstructionCosts = {
      road: stringToCost(costRoad).length ? stringToCost(costRoad) : STANDARD_COSTS.road,
      boat: stringToCost(costBoat).length ? stringToCost(costBoat) : STANDARD_COSTS.boat,
      settlement: stringToCost(costSettlement).length ? stringToCost(costSettlement) : STANDARD_COSTS.settlement,
      city: stringToCost(costCity).length ? stringToCost(costCity) : STANDARD_COSTS.city,
      developmentCard: stringToCost(costDevCard).length ? stringToCost(costDevCard) : STANDARD_COSTS.developmentCard,
    }
    onSave({
      id: newId,
      nameKey: isNew ? 'civ.custom' : card!.nameKey,
      descriptionKey: isNew ? 'civ.description.custom' : card!.descriptionKey,
      backgroundImage,
      isEuropean: card?.isEuropean ?? false,
      costs,
      ...(customName && { customName }),
      ...(customDescription && { customDescription }),
    })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl mx-auto space-y-4 p-4 bg-white rounded-lg shadow border border-stone-200"
    >
      <h2 className="font-display text-xl text-catan-green">
        {isNew ? t('ui.newCard') : t('ui.edit')}
      </h2>

      {isNew && (
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1">ID (único)</label>
          <input
            type="text"
            value={id}
            onChange={(e) => setId(e.target.value)}
            className="w-full px-3 py-2 border border-stone-300 rounded"
            placeholder="ex: my-civ"
          />
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1">Nome (PT)</label>
          <input
            type="text"
            value={namePt}
            onChange={(e) => setNamePt(e.target.value)}
            className="w-full px-3 py-2 border border-stone-300 rounded"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1">Nome (EN)</label>
          <input
            type="text"
            value={nameEn}
            onChange={(e) => setNameEn(e.target.value)}
            className="w-full px-3 py-2 border border-stone-300 rounded"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-stone-700 mb-1">Descrição (PT)</label>
        <textarea
          value={descriptionPt}
          onChange={(e) => setDescriptionPt(e.target.value)}
          rows={3}
          className="w-full px-3 py-2 border border-stone-300 rounded"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-stone-700 mb-1">Descrição (EN)</label>
        <textarea
          value={descriptionEn}
          onChange={(e) => setDescriptionEn(e.target.value)}
          rows={3}
          className="w-full px-3 py-2 border border-stone-300 rounded"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-stone-700 mb-1">
          Imagem de fundo (caminho)
        </label>
        <input
          type="text"
          value={backgroundImage}
          onChange={(e) => setBackgroundImage(e.target.value)}
          className="w-full px-3 py-2 border border-stone-300 rounded"
          placeholder="ex: european, egyptian ou /caminho/para/imagem.jpg"
        />
      </div>

      <div className="border-t pt-4">
        <h3 className="text-sm font-medium text-stone-700 mb-2">Custos das construções</h3>
        <p className="text-xs text-stone-500 mb-2">
          wood, brick, sheep, wheat, ore (separados por vírgula)
        </p>
        <div className="space-y-2">
          <div>
            <label className="block text-xs text-stone-600">{t('card.cost.roads')}</label>
            <input
              type="text"
              value={costRoad}
              onChange={(e) => setCostRoad(e.target.value)}
              className="w-full px-2 py-1 text-sm border border-stone-300 rounded"
            />
          </div>
          <div>
            <label className="block text-xs text-stone-600">{t('card.cost.boats')}</label>
            <input
              type="text"
              value={costBoat}
              onChange={(e) => setCostBoat(e.target.value)}
              className="w-full px-2 py-1 text-sm border border-stone-300 rounded"
            />
          </div>
          <div>
            <label className="block text-xs text-stone-600">{t('card.cost.settlement')}</label>
            <input
              type="text"
              value={costSettlement}
              onChange={(e) => setCostSettlement(e.target.value)}
              className="w-full px-2 py-1 text-sm border border-stone-300 rounded"
            />
          </div>
          <div>
            <label className="block text-xs text-stone-600">{t('card.cost.city')}</label>
            <input
              type="text"
              value={costCity}
              onChange={(e) => setCostCity(e.target.value)}
              className="w-full px-2 py-1 text-sm border border-stone-300 rounded"
            />
          </div>
          <div>
            <label className="block text-xs text-stone-600">{t('card.cost.developmentCard')}</label>
            <input
              type="text"
              value={costDevCard}
              onChange={(e) => setCostDevCard(e.target.value)}
              className="w-full px-2 py-1 text-sm border border-stone-300 rounded"
            />
          </div>
        </div>
      </div>

      <div className="flex gap-2 pt-2">
        <button
          type="submit"
          className="px-4 py-2 rounded bg-catan-green text-white hover:bg-catan-earth"
        >
          {t('ui.save')}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 rounded bg-stone-300 hover:bg-stone-400"
        >
          {t('ui.cancel')}
        </button>
      </div>
    </form>
  )
}
