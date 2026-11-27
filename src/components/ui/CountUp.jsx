import { useEffect, useState } from 'react'
import { useIntersection, prefersReducedMotion } from '../../hooks/useIntersection'

// Cuenta desde 0 hasta el valor ("20+", "3+", "95%") cuando entra en pantalla.
const CountUp = ({ value, duration = 1400, className = '' }) => {
  const [, target, suffix] = String(value).match(/^(\d+)(.*)$/) || [null, 0, value]
  const end = Number(target)
  const [ref, visible] = useIntersection()
  const [n, setN] = useState(prefersReducedMotion() ? end : 0)

  useEffect(() => {
    if (prefersReducedMotion()) return setN(end)
    if (!visible) return setN(0) // fuera de pantalla vuelve a 0 y cuenta de nuevo al reaparecer
    let raf
    const start = performance.now()
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1)
      setN(Math.round(end * (1 - Math.pow(1 - p, 3)))) // ease-out cúbico
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [visible, end, duration])

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {n}
      {suffix}
    </span>
  )
}

export default CountUp
