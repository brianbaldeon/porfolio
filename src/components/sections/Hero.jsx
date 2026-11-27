import { useTranslation } from 'react-i18next'
import { HiArrowRight, HiArrowUpRight } from 'react-icons/hi2'
import FotoCV from '../../assets/Foto-CV.jpg'
import { scrollTo } from '../../data/links'

// Entrada escalonada: cada línea aparece un poco después de la anterior.
const step = (ms) => ({ animationDelay: `${ms}ms` })

const Hero = () => {
  const { t } = useTranslation()

  return (
    <section id="hero" className="relative overflow-hidden bg-ink pt-16 text-paper">
      {/* brillo suave de fondo */}
      <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 animate-fade-in rounded-full bg-gold/15 blur-3xl" />

      <div className="container-custom relative">
        <div className="h-px w-full origin-left animate-line-in bg-gold/70" />

        <div className="grid items-center gap-12 py-16 md:grid-cols-[1.4fr_1fr] md:py-24">
          <div className="text-center md:text-left">
            <p className="mb-6 animate-fade-up text-xs font-bold uppercase tracking-[0.3em] text-gold" style={step(100)}>
              {t('hero.eyebrow')}
            </p>
            <p className="animate-fade-up text-2xl font-medium text-paper/90 md:text-3xl" style={step(200)}>
              {t('hero.greeting')}
            </p>
            <h1
              className="mt-1 animate-fade-up font-display text-6xl leading-[0.95] text-gold sm:text-7xl lg:text-8xl"
              style={step(300)}
            >
              {t('hero.first_name')}
            </h1>
            <p
              className="mt-3 animate-letters text-sm font-bold uppercase tracking-[0.55em] text-paper sm:text-base"
              style={step(500)}
            >
              {t('hero.last_name')}
            </p>
            <p
              className="mx-auto mt-8 max-w-lg animate-fade-up text-base leading-relaxed text-paper/75 md:mx-0 md:text-lg"
              style={step(650)}
            >
              {t('hero.tagline')}
            </p>

            <div className="mt-9 flex animate-fade-up flex-col justify-center gap-3 sm:flex-row md:justify-start" style={step(800)}>
              <button onClick={() => scrollTo('#contact')} className="btn-gold group">
                {t('hero.cta_contact')}
                <HiArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
              <button onClick={() => scrollTo('#projects')} className="btn-outline-light group">
                {t('hero.cta_projects')}
                <HiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            <p className="mt-8 inline-flex animate-fade-up items-center gap-2 text-sm text-paper/70" style={step(950)}>
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              {t('hero.available')}
            </p>
          </div>

          <div className="mx-auto w-full max-w-[320px] animate-photo-in" style={step(400)}>
            <img
              src={FotoCV}
              alt="Brian Baldeón"
              width={320}
              height={320}
              loading="eager"
              className="aspect-square w-full rounded-2xl object-cover shadow-gold transition-transform duration-500 hover:-translate-x-1 hover:-translate-y-1"
            />
          </div>
        </div>

        <div className="h-px w-full origin-right animate-line-in bg-gold/70" style={step(300)} />
        <div className="h-12 md:h-16" />
      </div>
    </section>
  )
}

export default Hero
