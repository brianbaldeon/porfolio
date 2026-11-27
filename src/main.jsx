import React from 'react'
import ReactDOM from 'react-dom/client'
import { flushSync } from 'react-dom'
import App from './App.jsx'
import DemosPage from './pages/DemosPage.jsx'
import { ThemeProvider } from './context/ThemeContext'
import { DEMOS_PATH } from './data/demos'
import './index.css'
import './i18n/i18n.js'

// Ruteo mínimo sin librerías: /demos muestra la vitrina de demos, el resto el portfolio.
// (vercel.json ya redirige todas las rutas a index.html)
const path = window.location.pathname.replace(/\/+$/, '') || '/'
const Page = path === DEMOS_PATH ? DemosPage : App

// Render sincrónico: así la página ya está pintada cuando el navegador toma la
// "foto" de la view transition entre páginas (portfolio ⇄ /demos).
const root = ReactDOM.createRoot(document.getElementById('root'))
flushSync(() => {
  root.render(
    <React.StrictMode>
      {Page === App ? (
        <App />
      ) : (
        <ThemeProvider>
          <DemosPage />
        </ThemeProvider>
      )}
    </React.StrictMode>,
  )
})
