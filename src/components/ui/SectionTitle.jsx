import { useIntersection } from '../../hooks/useIntersection'

// Encabezado numerado: "BB · 01" + título cuyo subrayado se dibuja al aparecer.
const SectionTitle = ({ number, title, subtitle, action }) => {
  const [ref, visible, from] = useIntersection()
  const base = 'transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]'
  const show = visible
    ? 'translate-y-0 opacity-100'
    : `${from === 'above' ? '-translate-y-6' : 'translate-y-6'} opacity-0`

  return (
    <div ref={ref} className="mb-12 flex flex-wrap items-end justify-between gap-4 md:mb-14">
      <div>
        <p className={`mb-3 font-mono text-xs font-medium tracking-[0.25em] text-ink-soft dark:text-paper/60 ${base} ${show}`}>
          BB · {String(number).padStart(2, '0')}
        </p>
        <h2
          className={`relative inline-block pb-2 font-display text-4xl text-ink delay-100 dark:text-paper md:text-5xl ${base} ${show}`}
        >
          {title}
          <span
            className={`absolute bottom-0 left-0 h-1 w-full origin-left rounded-full bg-gold transition-transform delay-300 duration-[900ms] ease-[cubic-bezier(0.65,0,0.35,1)] ${
              visible ? 'scale-x-100' : 'scale-x-0'
            }`}
          />
        </h2>
        {subtitle && (
          <p className={`mt-4 max-w-2xl text-ink-soft delay-200 dark:text-paper/70 ${base} ${show}`}>{subtitle}</p>
        )}
      </div>
      {action && <div className={`${base} delay-300 ${show}`}>{action}</div>}
    </div>
  )
}

export default SectionTitle
