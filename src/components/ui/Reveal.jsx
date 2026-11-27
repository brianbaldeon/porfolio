import { useIntersection } from '../../hooks/useIntersection'

// Estado inicial (oculto) de cada variante. Al entrar en pantalla todas vuelven a su lugar.
const hidden = {
  up: 'translate-y-12 opacity-0',
  down: '-translate-y-10 opacity-0',
  left: '-translate-x-12 opacity-0',
  right: 'translate-x-12 opacity-0',
  scale: 'scale-95 opacity-0',
  blur: 'translate-y-6 opacity-0 blur-sm',
  fade: 'opacity-0',
}

/**
 * Scroll reveal: el contenido aparece (sube, se desliza o se enfoca) cuando
 * entra en pantalla, una sola vez.
 *   <Reveal variant="left" delay={150}>…</Reveal>
 * Para listas, usá delay={i * 90} y los elementos aparecen escalonados.
 */
const Reveal = ({ as: Tag = 'div', variant = 'up', delay = 0, duration = 800, className = '', children, ...props }) => {
  const [ref, visible] = useIntersection()
  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay}ms`, transitionDuration: `${duration}ms` }}
      className={`transition-[opacity,transform,filter] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
        visible ? 'translate-x-0 translate-y-0 scale-100 opacity-100 blur-0' : hidden[variant]
      } ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}

export default Reveal
