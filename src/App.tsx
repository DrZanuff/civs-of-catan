import { Routes, Route, useNavigate } from 'react-router-dom'
import { Header } from './components/Header'
import { HomePage } from './pages/HomePage'
import { CardDetailPage } from './pages/CardDetailPage'
import { PrintView } from './components/PrintView'
import { useCivilizations } from './contexts/CivilizationsContext'

function App() {
  const { civilizations } = useCivilizations()
  const navigate = useNavigate()

  const handlePrint = () => navigate('/print')
  const handleExport = () => {
    navigate('/print', { state: { exportPdf: true } })
  }
  const handleExportImages = () => {
    navigate('/print', { state: { exportImages: true } })
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header onPrint={handlePrint} onExport={handleExport} onExportImages={handleExportImages} />
      <main className="flex-1 container mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/card/new" element={<CardDetailPage />} />
          <Route path="/card/:id" element={<CardDetailPage />} />
          <Route path="/print" element={<PrintView cards={civilizations} />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
