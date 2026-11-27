import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { flushSync } from 'react-dom'

const ThemeContext = createContext()

const readSavedTheme = () => {
  try {
    return localStorage.getItem('theme') || 'light'
  } catch {
    return 'light'
  }
}

const applyTheme = (theme) => {
  document.documentElement.classList.toggle('dark', theme === 'dark')

  // color de la barra del navegador en el celular
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#34495e' : '#ecf0f1')

  try {
    localStorage.setItem('theme', theme)
  } catch {
    /* sin localStorage: el tema solo dura esta visita */
  }
}

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(readSavedTheme)

  useEffect(() => applyTheme(theme), [theme])

  /**
   * Cambia el tema. Si se pasa el evento del click, el tema nuevo aparece como
   * una luna creciente que nace en el botón (View Transitions API).
   * Sin soporte o con "reducir movimiento", cambia al instante.
   */
  const toggleTheme = useCallback(
    (event) => {
      const next = theme === 'dark' ? 'light' : 'dark'
      const change = () => {
        applyTheme(next)
        flushSync(() => setTheme(next))
      }

      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      if (!document.startViewTransition || reduced) {
        change()
        return
      }

      // Origen de la luna: el centro del botón (o la esquina superior derecha).
      const rect = event?.currentTarget?.getBoundingClientRect?.()
      const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 40
      const y = rect ? rect.top + rect.height / 2 : 32
      const maxR = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))

      const root = document.documentElement
      root.style.setProperty('--moon-x', `${x}px`)
      root.style.setProperty('--moon-y', `${y}px`)
      root.classList.add('moon-transition')

      const transition = document.startViewTransition(change)

      transition.ready
        .then(() => {
          root.animate(
            {
              // radio de la luna y desplazamiento de la "sombra" que la hace creciente
              '--moon-r': ['0px', `${maxR * 0.35}px`, `${maxR * 1.05}px`],
              '--moon-o': ['0px', `${maxR * 0.14}px`, `${maxR * 2.2}px`],
            },
            {
              duration: 900,
              easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
              pseudoElement: '::view-transition-new(root)',
              fill: 'both',
            }
          )
        })
        .catch(() => {})

      transition.finished.finally(() => root.classList.remove('moon-transition'))
    },
    [theme]
  )

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>
}

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used within ThemeProvider')
  return context
}
