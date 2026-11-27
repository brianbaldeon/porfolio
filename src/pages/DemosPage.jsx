import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { HiArrowLeft, HiArrowUpRight, HiCheck } from 'react-icons/hi2'
import { FaWhatsapp } from 'react-icons/fa'
import { Logo, Toggles } from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import Reveal from '../components/ui/Reveal'
import DeviceMockup from '../components/ui/DeviceMockup'
import ScrollProgress from '../components/ui/ScrollProgress'
import { demosData } from '../data/demos'
import { links } from '../data/links'

/**
 * Página /demos: vitrina con las 3 landing pages de uñas, pensada para mandarle
 * el link directo a una clienta y que elija el estilo que más le guste.
 */
// Demo desde la que se llegó (/demos#nails2), se calcula una vez al cargar.
const arrivedAt = typeof window !== 'undefined' ? window.location.hash.slice(1) : ''

const DemosPage = () => {
  const { t, i18n } = useTranslation()

  useEffect(() => {
    document.title = `${t('demosPage.title')} | Brian Baldeón`
  }, [t, i18n.language])

  return (
    <div className="min-h-screen bg-paper text-ink transition-colors duration-300 dark:bg-ink-deep dark:text-paper">
      <ScrollProgress />

      {/* Barra superior */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/95 backdrop-blur-md">
        <div className="container-custom flex h-16 items-center justify-between">
          <a href="/" aria-label="Brian Baldeón">
            <Logo />
          </a>
          <div className="flex items-center gap-2">
            <a
              href="/#projects"
              className="hidden items-center gap-1.5 rounded-md px-3 py-2 text-sm font-semibold text-paper/80 transition hover:text-gold sm:inline-flex"
            >
              <HiArrowLeft className="h-4 w-4" /> {t('demosPage.back')}
            </a>
            <Toggles />
          </div>
        </div>
      </header>

      <main className="overflow-x-clip">
        {/* Encabezado */}
        <section className="bg-ink pt-16 text-paper">
          <div className="container-custom pb-16 pt-14 md:pb-20 md:pt-20">
            <p className="animate-fade-up text-xs font-bold uppercase tracking-[0.3em] text-gold">
              {t('demosPage.eyebrow')}
            </p>
            <h1
              className="mt-4 max-w-3xl animate-fade-up font-display text-4xl leading-tight sm:text-5xl md:text-6xl"
              style={{ animationDelay: '120ms' }}
            >
              {t('demosPage.title')}
            </h1>
            <p
              className="mt-5 max-w-2xl animate-fade-up text-base leading-relaxed text-paper/75 md:text-lg"
              style={{ animationDelay: '240ms' }}
            >
              {t('demosPage.intro')}
            </p>
            {/* índice rápido */}
            <nav className="mt-8 flex animate-fade-up flex-wrap gap-2" style={{ animationDelay: '360ms' }}>
              {demosData.map((d, i) => (
                <a
                  key={d.id}
                  href={`#${d.id}`}
                  className="rounded-full border border-paper/25 px-4 py-1.5 text-sm font-semibold text-paper/85 transition hover:border-gold hover:text-gold"
                >
                  {i + 1}. {t(`projects.demos.items.${d.id}.title`)}
                </a>
              ))}
            </nav>
          </div>
        </section>

        {/* Las 3 demos */}
        <section className="section-padding">
          <div className="container-custom space-y-24 md:space-y-32">
            {demosData.map((demo, i) => {
              const item = t(`projects.demos.items.${demo.id}`, { returnObjects: true })
              const reversed = i % 2 === 1
              return (
                <article
                  key={demo.id}
                  id={demo.id}
                  className="grid scroll-mt-24 items-center gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16"
                >
                  {/* Si llegamos desde el carrusel (/demos#id), esta captura es el destino de la
                      view transition: arranca visible para que la imagen "aterrice" acá. */}
                  <Reveal
                    variant={reversed ? 'right' : 'left'}
                    initiallyVisible={arrivedAt === demo.id}
                    className={reversed ? 'lg:order-2' : ''}
                  >
                    <DeviceMockup demo={demo} title={item.title} vtName={`demo-shot-${demo.id}`} eager={i === 0} />
                  </Reveal>

                  <div>
                    <Reveal>
                      <p className="font-mono text-xs tracking-[0.25em] text-ink-soft dark:text-paper/60">
                        {t('projects.demos.badge').toUpperCase()} {String(i + 1).padStart(2, '0')}
                      </p>
                      <h2 className="mt-2 font-display text-4xl md:text-5xl">{item.title}</h2>
                      <p className="mt-2 text-sm font-semibold" style={{ color: demo.color }}>
                        {t(`demosPage.styles.${demo.id}`)}
                      </p>
                      <p className="mt-4 leading-relaxed text-ink-soft dark:text-paper/75">{item.description}</p>
                    </Reveal>

                    <ul className="mt-6 space-y-2.5">
                      {item.features?.map((f, fi) => (
                        <Reveal as="li" key={f} variant="right" distance={24} delay={150 + fi * 90} className="flex items-start gap-2.5 text-sm">
                          <HiCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark dark:text-gold" /> {f}
                        </Reveal>
                      ))}
                    </ul>

                    <Reveal delay={300} className="mt-6 flex flex-wrap gap-2">
                      {demo.tags.map((tag) => (
                        <span key={tag} className="chip">
                          {tag}
                        </span>
                      ))}
                    </Reveal>

                    <Reveal delay={400} className="mt-8 flex flex-wrap gap-3">
                      {demo.url ? (
                        <a href={demo.url} target="_blank" rel="noopener noreferrer" className="btn-ink group">
                          {t('demosPage.open')}
                          <HiArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </a>
                      ) : (
                        <span className="inline-flex items-center rounded-md border-2 border-dashed border-paper-line px-5 py-2.5 text-sm font-semibold text-ink-soft dark:border-white/15 dark:text-paper/60">
                          {t('projects.demos.soon')}
                        </span>
                      )}
                    </Reveal>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        {/* Llamado a la acción */}
        <section className="border-t border-paper-line pb-24 pt-20 dark:border-white/5">
          <Reveal variant="scale" className="container-custom">
            <div className="rounded-3xl bg-ink px-6 py-14 text-center text-paper sm:px-12">
              <h2 className="font-display text-3xl md:text-4xl">{t('demosPage.cta_title')}</h2>
              <p className="mx-auto mt-4 max-w-xl text-paper/75">{t('demosPage.cta_text')}</p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-gold">
                  <FaWhatsapp className="h-4 w-4" /> {t('demosPage.cta_whatsapp')}
                </a>
                <a href="/#contact" className="btn-outline-light">
                  {t('demosPage.cta_contact')}
                </a>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default DemosPage
