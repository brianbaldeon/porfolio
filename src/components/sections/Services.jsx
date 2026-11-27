import { useTranslation } from 'react-i18next'
import { HiGlobeAlt, HiCog6Tooth, HiChartBar, HiLifebuoy } from 'react-icons/hi2'
import SectionTitle from '../ui/SectionTitle'
import Reveal from '../ui/Reveal'
import { scrollTo } from '../../data/links'
import { DURATION, STAGGER } from '../../config/motion'

const icons = { web: HiGlobeAlt, automation: HiCog6Tooth, data: HiChartBar, support: HiLifebuoy }

const Services = () => {
  const { t } = useTranslation()
  const groups = t('services.groups', { returnObjects: true })

  return (
    <section id="services" className="section-padding border-t border-paper-line dark:border-white/5">
      <div className="container-custom">
        <SectionTitle number={2} title={t('services.title')} subtitle={t('services.subtitle')} />

        <div className="grid gap-6 md:grid-cols-2">
          {groups.map((g, gi) => {
            const Icon = icons[g.id]
            return (
              // Las cards entran de derecha a izquierda en barrido: la de la izquierda
              // primero y la de la derecha un poco después.
              <Reveal key={g.id} variant="right" delay={(gi % 2) * STAGGER * 1.6} duration={DURATION + 100}>
               <div className="panel h-full p-6 transition duration-300 hover:-translate-y-1 hover:shadow-card-hover">
                <div className="mb-4 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-md bg-ink text-gold dark:bg-ink-deep">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-bold">{g.title}</h3>
                </div>

                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="text-[10px] uppercase tracking-[0.15em] text-ink-soft dark:text-paper/50">
                      <th className="w-[42%] pb-2 font-semibold">{t('services.col_service')}</th>
                      <th className="pb-2 font-semibold">{t('services.col_solves')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {g.items.map((it, i) => (
                      // cada fila se desliza desde la derecha, después de la card
                      <Reveal
                        as="tr"
                        key={it.name}
                        variant="right"
                        distance={20}
                        delay={(gi % 2) * STAGGER * 1.6 + 300 + i * STAGGER}
                        className="border-t border-paper-line align-top dark:border-white/10"
                      >
                        <td className="py-3 pr-4 font-semibold text-ink dark:text-paper">{it.name}</td>
                        <td className="py-3 text-ink-soft dark:text-paper/70">{it.solves}</td>
                      </Reveal>
                    ))}
                  </tbody>
                </table>

                <button
                  onClick={() => scrollTo('#contact')}
                  className="mt-4 text-xs font-bold uppercase tracking-[0.15em] text-gold-dark transition hover:text-ink dark:text-gold dark:hover:text-paper"
                >
                  {t('services.cta')} →
                </button>
               </div>
              </Reveal>
            )
          })}
        </div>

        <Reveal as="p" variant="fade" className="mt-8 text-sm text-ink-soft dark:text-paper/60">
          {t('services.note')}
        </Reveal>
      </div>
    </section>
  )
}

export default Services
