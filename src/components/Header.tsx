import { Link } from 'react-router-dom'
import { useI18n } from '@/contexts/I18nContext'

interface HeaderProps {
  onPrint?: () => void
  onExport?: () => void
  onExportImages?: () => void
}

export function Header({ onPrint, onExport, onExportImages }: HeaderProps) {
  const { t, language, setLanguage } = useI18n()

  return (
    <header className="bg-catan-green text-stone-100 shadow-md">
      <div className="container mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-2">
        <Link to="/" className="font-display font-bold text-lg text-catan-gold hover:text-amber-200">
          Civs of Catan
        </Link>
        <nav className="flex items-center gap-3 flex-wrap">
          <Link
            to="/card/new"
            className="px-3 py-1 rounded bg-catan-gold/80 text-stone-900 font-medium hover:bg-catan-gold"
          >
            {t('ui.newCard')}
          </Link>
          {onPrint && (
            <button
              type="button"
              onClick={onPrint}
              className="px-3 py-1 rounded bg-stone-600 hover:bg-stone-500"
            >
              {t('ui.print')}
            </button>
          )}
          {onExport && (
            <button
              type="button"
              onClick={onExport}
              className="px-3 py-1 rounded bg-stone-600 hover:bg-stone-500"
            >
              {t('ui.export')}
            </button>
          )}
          {onExportImages && (
            <button
              type="button"
              onClick={onExportImages}
              className="px-3 py-1 rounded bg-stone-600 hover:bg-stone-500"
            >
              {t('ui.exportImages')}
            </button>
          )}
          <div className="flex items-center gap-1">
            <span className="text-sm text-stone-300">{t('ui.language')}:</span>
            <button
              type="button"
              onClick={() => setLanguage('pt')}
              className={`px-2 py-0.5 rounded text-sm ${language === 'pt' ? 'bg-catan-gold text-stone-900' : 'hover:bg-stone-600'}`}
            >
              {t('ui.portuguese')}
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`px-2 py-0.5 rounded text-sm ${language === 'en' ? 'bg-catan-gold text-stone-900' : 'hover:bg-stone-600'}`}
            >
              {t('ui.english')}
            </button>
          </div>
        </nav>
      </div>
    </header>
  )
}
