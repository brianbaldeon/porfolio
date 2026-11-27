import { useTranslation } from 'react-i18next'
import SectionTitle from '../ui/SectionTitle'
import Reveal from '../ui/Reveal'
import { experienceData } from '../../data/experience'

const Experience = () => {
  const { t } = useTranslation()

  return (
    <section id="experience" className="section-padding border-t border-paper-line dark:border-white/5">
      <div className="container-custom">
        <SectionTitle number={5} title={t('experience.title')} subtitle={t('experience.subtitle')} />

        <ol className="relative ml-2 md:ml-4">
          {/* riel de fondo + línea turquesa que se dibuja con el scroll */}
          <span className="absolute -left-px top-0 h-full w-0.5 bg-paper-line dark:bg-white/10" aria-hidden="true" />
          <span className="timeline-draw absolute -left-px top-0 h-full w-0.5 bg-gold" aria-hidden="true" />
          {experienceData.map((exp, i) => {
            const item = t(`experience.items.${exp.id}`, { returnObjects: true })
            return (
              <Reveal as="li" key={exp.id} variant="tilt-left" delay={i * 120} className="relative mb-10 pl-8 last:mb-0 md:pl-12">
                <span className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-[3px] border-paper bg-gold ring-4 ring-gold/20 dark:border-ink-deep" />
                <div className="grid gap-2 md:grid-cols-[180px_1fr] md:gap-8">
                  <p className="font-mono text-xs font-medium uppercase tracking-wider text-gold-dark dark:text-gold">
                    {item.period}
                  </p>
                  <div className="panel p-6 transition duration-300 hover:-translate-y-1 hover:shadow-card-hover">
                    <h3 className="text-lg font-bold">{item.role}</h3>
                    <p className="text-sm font-semibold text-ink-soft dark:text-paper/60">{item.company}</p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-soft dark:text-paper/75">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

export default Experience
