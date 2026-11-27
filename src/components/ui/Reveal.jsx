import { useIntersection } from '../../hooks/useIntersection'

// Aparece suavemente (fade + subida) cuando entra en pantalla, una sola vez.
const Reveal = ({ as: Tag = 'div', delay = 0, className = '', children, ...props }) => {
  const [ref, visible] = useIntersection()
  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      } ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}

export default Reveal
