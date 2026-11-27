import { useEffect, useRef, useState } from 'react'
import { REVEAL_ONCE, VIEW_ZONE } from '../config/motion'

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/**
 * Devuelve [ref, visible, from].
 *  - visible: true mientras el elemento está en pantalla.
 *  - from: 'below' | 'above' → por dónde está (o por dónde salió) el elemento,
 *    para animarlo en la dirección del scroll.
 * Con `once` (por defecto REVEAL_ONCE) se queda visible después de aparecer.
 * Con "reducir movimiento" activado, es visible siempre.
 */
export const useIntersection = ({
  once = REVEAL_ONCE,
  threshold = 0.15,
  rootMargin = VIEW_ZONE,
  initiallyVisible = false, // arranca visible (p. ej. destino de una view transition)
} = {}) => {
  const ref = useRef(null)
  const [state, setState] = useState(() => ({ visible: initiallyVisible || prefersReducedMotion(), from: 'below' }))

  useEffect(() => {
    const element = ref.current
    if (!element || prefersReducedMotion()) return
    if (!('IntersectionObserver' in window)) {
      setState({ visible: true, from: 'below' })
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const from = entry.boundingClientRect.top < (entry.rootBounds?.top ?? 0) ? 'above' : 'below'
        if (entry.isIntersecting && entry.intersectionRatio >= threshold) {
          setState({ visible: true, from })
          if (once) observer.disconnect()
        } else if (!entry.isIntersecting) {
          // solo se oculta cuando salió del todo: evita parpadeos en los bordes
          setState({ visible: false, from })
        }
      },
      { threshold: [0, threshold], rootMargin }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [once, threshold, rootMargin])

  return [ref, state.visible, state.from]
}
