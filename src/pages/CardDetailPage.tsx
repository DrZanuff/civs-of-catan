import { useParams, useNavigate, Link } from 'react-router-dom'
import { useState } from 'react'
import { Card } from '@/components/Card'
import { CardEditor } from '@/components/CardEditor'
import { useCivilizations } from '@/contexts/CivilizationsContext'
import { useI18n } from '@/contexts/I18nContext'
import { INITIAL_CIVILIZATIONS } from '@/data/civilizations'

export function CardDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { t } = useI18n()
  const { getCard, addCard, updateCard, removeCard } = useCivilizations()
  const [editing, setEditing] = useState(id === 'new')

  const card = id === 'new' ? null : getCard(id ?? '')

  const isNew = id === 'new'
  const isInitial = card ? INITIAL_CIVILIZATIONS.some((c) => c.id === card.id) : false

  const handleSave = (updated: import('@/types/card').Civilization) => {
    if (isNew) {
      addCard(updated)
      navigate(`/card/${updated.id}`)
    } else {
      updateCard(updated.id, updated)
    }
    setEditing(false)
  }

  const handleCancel = () => {
    if (isNew) navigate('/')
    else setEditing(false)
  }

  if (!isNew && id && !card) {
    return (
      <div className="text-center py-8">
        <p className="text-stone-600">{t('ui.cardNotFound')}</p>
        <Link to="/" className="text-catan-green underline mt-2 inline-block">
          {t('ui.back')}
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-4 flex items-center gap-2">
        <Link to="/" className="text-catan-green hover:underline">
          {t('ui.back')}
        </Link>
        {!isNew && card && !editing && (
          <button
            type="button"
            onClick={() => setEditing(true)}
            className="ml-4 px-3 py-1 rounded bg-catan-gold text-stone-900"
          >
            {t('ui.edit')}
          </button>
        )}
        {!isNew && card && !isInitial && (
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Remover esta carta?')) {
                removeCard(card.id)
                navigate('/')
              }
            }}
            className="ml-2 px-3 py-1 rounded bg-red-600 text-white"
          >
            {t('ui.remove')}
          </button>
        )}
      </div>

      {editing ? (
        <CardEditor
          card={card ?? undefined}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      ) : card ? (
        <div className="flex justify-center min-h-[60vh] items-center pt-16 pb-12">
          <div
            className="inline-block origin-center"
            style={{ transform: 'scale(1.85)' }}
          >
            <Card card={card} />
          </div>
        </div>
      ) : null}
    </div>
  )
}
