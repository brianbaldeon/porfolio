import { useIntersection } from '../../hooks/useIntersection'
import { DURATION, DISTANCE, EASING, EXIT_DURATION } from '../../config/motion'

/**
 * Estado oculto de cada variante (transform + filtro). `dir` es 1 si el elemento
 * entra desde abajo (scrolleando hacia abajo) y -1 si entra desde arriba, así las
 * variantes verticales siguen la dirección del scroll.
 */
const variants = {
  up: (d, dir) => ({ transform: `translate3d(0, ${d * dir}px, 0)` }),
  down: (d, dir) => ({ transform: `translate3d(0, ${-d * dir}px, 0)` }),
  left: (d) => ({ transform: `translate3d(${-d * 1.5}px, 0, 0)` }), // entra desde la izquierda
  right: (d) => ({ transform: `translate3d(${d * 1.5}px, 0, 0)` }), // entra desde la derecha
  scale: () => ({ transform: 'scale(0.94)' }),
  zoom: () => ({ transform: 'scale(1.06)', filter: 'blur(6px)' }),
  blur: (d, dir) => ({ transform: `translate3d(0, ${(d / 2) * dir}px, 0)`, filter: 'blur(8px)' }),
  // se "despliega" como una carta girando sobre su borde inferior/superior
  flip: (d, dir) => ({
    transform: `perspective(900px) rotateX(${18 * dir}deg) translate3d(0, ${(d / 2) * dir}px, 0)`,
    transformOrigin: dir > 0 ? 'bottom center' : 'top center',
  }),
  // entra desde la derecha con una leve inclinación, como una tarjeta que se apoya
  'tilt-right': (d) => ({ transform: `translate3d(${d * 1.5}px, 0, 0) rotate(3deg)`, transformOrigin: 'right center' }),
  'tilt-left': (d) => ({ transform: `translate3d(${-d * 1.5}px, 0, 0) rotate(-3deg)`, transformOrigin: 'left center' }),
  fade: () => ({}),
}

// Visible: no se fija transform ni filter, así los efectos hover de las clases siguen funcionando.
const shown = { opacity: 1 }

/**
 * Scroll reveal: el contenido aparece al entrar en pantalla y (si REVEAL_ONCE es false)
 * se oculta al salir, para volver a animarse al scrollear en cualquier dirección.
 *
 *   <Reveal variant="right" delay={i * STAGGER}>…</Reveal>
 *
 * Variantes: up, down, left, right, scale, zoom, blur, flip, tilt-right, tilt-left, fade.
 * Props: delay (ms), duration (ms), distance (px), once (aparece una sola vez).
 */
const Reveal = ({
  as: Tag = 'div',
  variant = 'up',
  delay = 0,
  duration = DURATION,
  distance = DISTANCE,
  once,
  initiallyVisible = false,
  className = '',
  style,
  children,
  ...props
}) => {
  const [ref, visible, from] = useIntersection({ ...(once === undefined ? {} : { once }), initiallyVisible })
  const dir = from === 'above' ? -1 : 1
  const hiddenStyle = { opacity: 0, ...(variants[variant] || variants.up)(distance, dir) }

  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        ...(visible ? shown : hiddenStyle),
        transitionProperty: 'opacity, transform, filter',
        transitionDuration: `${visible ? duration : EXIT_DURATION}ms`,
        transitionTimingFunction: EASING,
        // el escalonado solo al aparecer; al ocultarse lo hace enseguida
        transitionDelay: visible ? `${delay}ms` : '0ms',
        willChange: 'opacity, transform',
        ...style,
      }}
      {...props}
    >
      {children}
    </Tag>
  )
}

export default Reveal
