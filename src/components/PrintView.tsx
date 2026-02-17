import { useEffect, useRef } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import html2canvas from 'html2canvas'
import { jsPDF } from 'jspdf'
import JSZip from 'jszip'
import type { Civilization } from '@/types/card'
import { useI18n } from '@/contexts/I18nContext'
import { Card } from './Card'

const CARDS_PER_PAGE = 9
const CARDS_PER_ROW = 3
const CARD_W_MM = 63.5
const CARD_H_MM = 88
const MARGIN_MM = 10

interface PrintViewProps {
  cards: Civilization[]
}

export function PrintView({ cards }: PrintViewProps) {
  const { t } = useI18n()
  const navigate = useNavigate()
  const location = useLocation()
  const containerRef = useRef<HTMLDivElement>(null)
  const exportTriggered = useRef(false)
  const isExport = location.state?.exportPdf === true
  const isExportImages = location.state?.exportImages === true

  useEffect(() => {
    if (!isExport || !containerRef.current || cards.length === 0) return

    const runExport = async () => {
      if (exportTriggered.current) return
      exportTriggered.current = true
      const elements = containerRef.current?.querySelectorAll<HTMLElement>('[data-export-card]')
      if (!elements?.length) {
        navigate('/')
        return
      }

      const doc = new jsPDF({ unit: 'mm', format: 'a4' })
      let cardIndex = 0

      for (let i = 0; i < elements.length; i++) {
        const el = elements[i]
        const canvas = await html2canvas(el, {
          scale: 2,
          useCORS: true,
          allowTaint: true,
          backgroundColor: null,
          logging: false,
        })
        const imgData = canvas.toDataURL('image/png')

        if (cardIndex > 0 && cardIndex % CARDS_PER_PAGE === 0) {
          doc.addPage()
        }
        const pageCardIndex = cardIndex % CARDS_PER_PAGE
        const pageRow = pageCardIndex % CARDS_PER_ROW
        const pageCol = Math.floor(pageCardIndex / CARDS_PER_ROW)
        const px = MARGIN_MM + pageRow * CARD_W_MM
        const py = MARGIN_MM + pageCol * CARD_H_MM

        doc.addImage(imgData, 'PNG', px, py, CARD_W_MM, CARD_H_MM)
        cardIndex++
      }

      doc.save('civs-of-catan-cards.pdf')
      navigate('/')
    }

    const timer = setTimeout(runExport, 800)
    return () => clearTimeout(timer)
  }, [isExport, cards, navigate])

  useEffect(() => {
    if (!isExportImages || !containerRef.current || cards.length === 0) return

    const runExportImages = async () => {
      if (exportTriggered.current) return
      exportTriggered.current = true
      const elements = containerRef.current?.querySelectorAll<HTMLElement>('[data-export-card]')
      if (!elements?.length) {
        navigate('/')
        return
      }

      const html2canvasOpts = {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: null,
        logging: false,
      }

      const zip = new JSZip()

      for (let i = 0; i < elements.length; i++) {
        const el = elements[i]
        const card = cards[i]
        const canvas = await html2canvas(el, html2canvasOpts)
        const dataUrl = canvas.toDataURL('image/png')
        const base64 = dataUrl.replace(/^data:image\/png;base64,/, '')
        zip.file(`catan-carta-${card.id}.png`, base64, { base64: true })
      }

      const blob = await zip.generateAsync({ type: 'blob' })
      const link = document.createElement('a')
      link.href = URL.createObjectURL(blob)
      link.download = 'catan-cartas.zip'
      link.click()
      URL.revokeObjectURL(link.href)

      navigate('/')
    }

    const timer = setTimeout(runExportImages, 800)
    return () => clearTimeout(timer)
  }, [isExportImages, cards, navigate])

  const pages = []
  for (let i = 0; i < cards.length; i += CARDS_PER_PAGE) {
    pages.push(cards.slice(i, i + CARDS_PER_PAGE))
  }

  if ((isExport || isExportImages) && cards.length === 0) {
    return (
      <div className="p-8 text-center">
        <p>Nenhuma carta para exportar.</p>
        <button type="button" onClick={() => navigate('/')} className="mt-2 text-catan-green underline">
          Voltar
        </button>
      </div>
    )
  }

  return (
    <div className="print-view" ref={containerRef}>
      {(isExport || isExportImages) && (
        <div className="print:hidden fixed inset-0 bg-stone-900/80 flex items-center justify-center z-20">
          <p className="text-white text-lg">
            {isExportImages ? t('ui.exportingImages') : t('ui.exportingPdf')}
          </p>
        </div>
      )}
      <div className="print:hidden fixed top-4 right-4 flex gap-2 z-10">
        <button
          type="button"
          onClick={() => window.print()}
          className="px-4 py-2 rounded bg-catan-green text-white shadow"
        >
          Imprimir
        </button>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="px-4 py-2 rounded bg-stone-500 text-white"
        >
          Voltar
        </button>
      </div>

      <div className="pt-16 print:pt-0">
        {pages.map((pageCards, pageIndex) => (
          <div
            key={pageIndex}
            className="print-page grid gap-3 p-4 print:p-2 mb-6 print:mb-0"
            style={{
              gridTemplateColumns: `repeat(${CARDS_PER_ROW}, 63.5mm)`,
              justifyContent: 'center',
            }}
          >
            {pageCards.map((card) => (
              <Card key={card.id} card={card} />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
