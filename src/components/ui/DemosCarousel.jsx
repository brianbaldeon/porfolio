import { useCallback, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { HiChevronLeft, HiChevronRight, HiArrowUpRight, HiCheck } from 'react-icons/hi2'
import { demosData } from '../../data/demos'

const AUTOPLAY_MS = 7000

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

const DemosCarousel = () => {
  const { t } = useTranslation()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchX = useRef(null)
  const total = demosData.length

  const go = useCallback((i) => setIndex((i + total) % total), [total])
  const next = useCallback(() => go(index + 1), [go, index])
  const prev = useCallback(() => go(index - 1), [go, index])

  // Autoplay: se pausa con hover/foco y no corre si el usuario pidió reducir movimiento.
  useEffect(() => {
    if (paused || prefersReducedMotion()) return
    const id = setTimeout(next, AUTOPLAY_MS)
    return () => clearTimeout(id)
  }, [index, paused, next])

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') next()
    if (e.key === 'ArrowLeft') prev()
  }

  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX
    setPaused(true)
  }
  const onTouchEnd = (e) => {
    if (touchX.current === null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    if (Math.abs(dx) > 50) (dx < 0 ? next : prev)()
    touchX.current = null
    setPaused(false)
  }

  const arrow =
    'grid h-11 w-11 place-items-center rounded-md border border-paper-line bg-paper-light text-ink transition hover:border-gold hover:text-gold-dark dark:border-white/10 dark:bg-ink-light dark:text-paper dark:hover:text-gold'

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label={t('projects.demos.title')}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={onKeyDown}
    >
      <div className="panel overflow-hidden" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <div
          className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {demosData.map((demo, i) => {
            const item = t(`projects.demos.items.${demo.id}`, { returnObjects: true })
            const active = i === index
            return (
              <article
                key={demo.id}
                className="grid w-full shrink-0 items-center gap-8 p-5 sm:p-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12 lg:p-10"
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} / ${total}`}
                aria-hidden={!active}
              >
                {/* Mockups: navegador + celular */}
                <div className="relative pb-10 pr-10 sm:pb-12 sm:pr-16">
                  <div
                    className="absolute -left-6 -top-6 h-40 w-40 rounded-full opacity-30 blur-3xl"
                    style={{ backgroundColor: demo.color }}
                  />
                  <div className="relative overflow-hidden rounded-xl border border-paper-line bg-paper shadow-card dark:border-white/10">
                    <div className="flex items-center gap-1.5 border-b border-paper-line bg-paper-light px-3 py-2 dark:border-white/10 dark:bg-ink-deep">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                      <span className="ml-3 truncate rounded bg-paper px-3 py-0.5 font-mono text-[10px] text-ink-soft dark:bg-ink-light dark:text-paper/60">
                        {demo.host}
                      </span>
                    </div>
                    <img
                      src={demo.desktop}
                      alt={`${item.title} — desktop`}
                      width={1200}
                      height={750}
                      loading={i === 0 ? 'eager' : 'lazy'}
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                  </div>
                  <div className="absolute bottom-0 right-0 w-[26%] min-w-[90px] max-w-[150px] rounded-[1.4rem] border-[5px] border-ink bg-ink shadow-card-hover">
                    <img
                      src={demo.mobile}
                      alt={`${item.title} — mobile`}
                      width={500}
                      height={1080}
                      loading="lazy"
                      className="aspect-[500/1080] w-full rounded-[1rem] object-cover object-top"
                    />
                  </div>
                </div>

                {/* Texto */}
                <div>
                  <span className="font-mono text-xs tracking-[0.2em] text-ink-soft dark:text-paper/60">
                    {t('projects.demos.badge').toUpperCase()} {i + 1}/{total}
                  </span>
                  <h4 className="mt-2 font-display text-3xl md:text-4xl">{item.title}</h4>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft dark:text-paper/70 md:text-base">
                    {item.description}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {item.features?.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <HiCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark dark:text-gold" /> {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {demo.tags.map((tag) => (
                      <span key={tag} className="chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-7">
                    {demo.url ? (
                      <a
                        href={demo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={active ? 0 : -1}
                        className="btn-ink"
                      >
                        {t('projects.view_demo')} <HiArrowUpRight className="h-4 w-4" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center rounded-md border-2 border-dashed border-paper-line px-5 py-2.5 text-sm font-semibold text-ink-soft dark:border-white/15 dark:text-paper/60">
                        {t('projects.demos.soon')}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {/* Controles */}
      <div className="mt-6 flex items-center justify-center gap-4">
        <button onClick={prev} aria-label={t('projects.demos.prev')} className={arrow}>
          <HiChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex gap-2">
          {demosData.map((demo, i) => (
            <button
              key={demo.id}
              onClick={() => go(i)}
              aria-label={`${t('projects.demos.goto')} ${i + 1}`}
              aria-current={i === index}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === index ? 'w-8 bg-gold' : 'w-2.5 bg-paper-line hover:bg-ink-soft dark:bg-white/20'
              }`}
            />
          ))}
        </div>
        <button onClick={next} aria-label={t('projects.demos.next')} className={arrow}>
          <HiChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}

export default DemosCarousel
