// Encabezado numerado: "BB · 01" + título con subrayado dorado.
const SectionTitle = ({ number, title, subtitle, action }) => {
  return (
    <div className="mb-12 flex flex-wrap items-end justify-between gap-4 md:mb-14">
      <div>
        <p className="mb-3 font-mono text-xs font-medium tracking-[0.25em] text-ink-soft dark:text-paper/60">
          BB · {String(number).padStart(2, '0')}
        </p>
        <h2 className="relative inline-block pb-2 font-display text-4xl text-ink dark:text-paper md:text-5xl">
          {title}
          <span className="absolute bottom-0 left-0 h-1 w-full rounded-full bg-gold" />
        </h2>
        {subtitle && <p className="mt-4 max-w-2xl text-ink-soft dark:text-paper/70">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

export default SectionTitle
