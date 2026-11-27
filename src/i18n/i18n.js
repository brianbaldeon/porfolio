import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import es from './locales/es.json'
import en from './locales/en.json'

// Cada visita arranca en español; el idioma elegido se recuerda solo durante la visita
// (sessionStorage), para que no se pierda al pasar del portfolio a /demos.
const sessionLang = () => {
  try {
    return sessionStorage.getItem('lng')
  } catch {
    return null
  }
}

i18n.use(initReactI18next).init({
  resources: {
    es: { translation: es },
    en: { translation: en },
  },
  lng: sessionLang() || 'es',
  fallbackLng: 'es',
  interpolation: {
    escapeValue: false,
  },
})

if (typeof window !== 'undefined') {
  document.documentElement.lang = i18n.language

  const stored = localStorage.getItem('lang')
  if (stored) {
    localStorage.removeItem('lang')
  }
}

i18n.on('languageChanged', (lng) => {
  if (typeof window !== 'undefined') {
    document.documentElement.lang = lng
    try {
      sessionStorage.setItem('lng', lng)
    } catch {
      /* sin sessionStorage: no pasa nada */
    }
  }
})

export default i18n
