import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { I18nProvider } from './contexts/I18nContext'
import { CivilizationsProvider } from './contexts/CivilizationsContext'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <I18nProvider>
        <CivilizationsProvider>
          <App />
        </CivilizationsProvider>
      </I18nProvider>
    </BrowserRouter>
  </StrictMode>,
)
