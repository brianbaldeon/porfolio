import { useTranslation } from 'react-i18next'
import { HiArrowRight, HiArrowUpRight } from 'react-icons/hi2'
import FotoCV from '../../assets/Foto-CV.jpg'
import { scrollTo } from '../../data/links'

const Hero = () => {
  const { t } = useTranslation()

  return (
    <section id="hero" className="bg-ink pt-16 text-paper">
      <div className="container-custom">
        <div className="h-px w-full bg-gold/70" />

        <div className="grid items-center gap-12 py-16 md:grid-cols-[1.4fr_1fr] md:py-24">
          <div className="animate-fade-up text-center md:text-left">
            <p className="mb-6 text-xs font-bold uppercase tracking-[0.3em] text-gold">
              {t('hero.eyebrow')}
            </p>
            <p className="text-2xl font-medium text-paper/90 md:text-3xl">{t('hero.greeting')}</p>
            <h1 className="mt-1 font-display text-6xl leading-[0.95] text-gold sm:text-7xl lg:text-8xl">
              {t('hero.first_name')}
            </h1>
            <p className="mt-3 text-sm font-bold uppercase tracking-[0.55em] text-paper sm:text-base">
              {t('hero.last_name')}
            </p>
            <p className="mx-auto mt-8 max-w-lg text-base leading-relaxed text-paper/75 md:mx-0 md:text-lg">
              {t('hero.tagline')}
            </p>

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row md:justify-start">
              <button onClick={() => scrollTo('#contact')} className="btn-gold">
                {t('hero.cta_contact')} <HiArrowUpRight className="h-4 w-4" />
              </button>
              <button onClick={() => scrollTo('#projects')} className="btn-outline-light">
                {t('hero.cta_projects')} <HiArrowRight className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-8 inline-flex items-center gap-2 text-sm text-paper/70">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              {t('hero.available')}
            </p>
          </div>

          <div className="animate-fade-in mx-auto w-full max-w-[320px] [animation-delay:200ms]">
            <img
              src={FotoCV}
              alt="Brian Baldeón"
              width={320}
              height={320}
              loading="eager"
              className="aspect-square w-full rounded-2xl object-cover shadow-gold"
            />
          </div>
        </div>

        <div className="h-px w-full bg-gold/70" />
        <div className="h-12 md:h-16" />
      </div>
    </section>
  )
}

export default Hero
