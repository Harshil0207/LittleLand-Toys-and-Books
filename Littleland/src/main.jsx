import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { HelmetProvider } from 'react-helmet-async'
import OfflineOverlay from './components/Error/OfflineOverlay.jsx'
import ErrorBoundary from './components/Error/ErrorBoundary.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
      <OfflineOverlay />
    </HelmetProvider>
  </StrictMode>,
)
