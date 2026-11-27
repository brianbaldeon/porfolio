import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { HiAcademicCap } from 'react-icons/hi2'
import SectionTitle from '../ui/SectionTitle'
import Reveal from '../ui/Reveal'
import CountUp from '../ui/CountUp'
import { useIntersection } from '../../hooks/useIntersection'
import { useSkills } from '../../data/skills'

const levelKey = (n) => (n >= 90 ? 'expert' : n >= 80 ? 'advanced' : 'intermediate')

// Tarjeta de skill: entra escalonada y su barra se llena cuando aparece en pantalla.
const SkillCard = ({ skill, color, index, t }) => {
  const [ref, visible, from] = useIntersection()
  const Icon = skill.icon
  const delay = index * 90
  return (
    <div
      ref={ref}
      style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
      className={`panel p-5 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-card-hover ${
        visible ? 'translate-y-0 opacity-100' : `${from === 'above' ? '-translate-y-10' : 'translate-y-10'} opacity-0`
      }`}
    >
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-lg bg-paper dark:bg-ink-deep">
          <Icon className="h-6 w-6" style={{ color }} />
        </span>
        <div>
          <p className="font-bold">{skill.name}</p>
          <p className="text-xs text-ink-soft dark:text-paper/60">{t(`skills.levels.${levelKey(skill.level)}`)}</p>
        </div>
      </div>
      <div className="mt-5 flex items-center justify-between text-xs text-ink-soft dark:text-paper/60">
        <span>{t('skills.proficiency')}</span>
        {visible ? <CountUp value={`${skill.level}%`} duration={1200} /> : <span>0%</span>}
      </div>
      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-paper-line dark:bg-white/10">
        <div
          className="h-full rounded-full bg-ink transition-[width] duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] dark:bg-gold"
          style={{ width: visible ? `${skill.level}%` : '0%', transitionDelay: `${delay + 150}ms` }}
        />
      </div>
    </div>
  )
}

const Skills = () => {
  const { t } = useTranslation()
  const categories = useSkills()
  const [active, setActive] = useState(categories[0].key)
  const current = categories.find((c) => c.key === active)

  return (
    <section id="skills" className="section-padding border-t border-paper-line dark:border-white/5">
      <div className="container-custom">
        <SectionTitle number={4} title={t('skills.title')} subtitle={t('skills.subtitle')} />

        <Reveal className="rounded-3xl border border-paper-line bg-paper-light/60 p-4 sm:p-8 dark:border-white/10 dark:bg-ink-light/40">
          <div role="tablist" aria-label={t('skills.title')} className="mx-auto mb-8 flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-xl border border-paper-line bg-paper p-1 dark:border-white/10 dark:bg-ink-deep">
            {categories.map((c) => (
              <button
                key={c.key}
                role="tab"
                aria-selected={active === c.key}
                onClick={() => setActive(c.key)}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                  active === c.key
                    ? 'bg-ink text-paper shadow dark:bg-gold dark:text-ink'
                    : 'text-ink-soft hover:text-ink dark:text-paper/60 dark:hover:text-paper'
                }`}
              >
                {c.title}
              </button>
            ))}
          </div>

          <div key={active} role="tabpanel" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {current.items.map((skill, i) => (
              <SkillCard key={skill.name} skill={skill} color={current.color} index={i} t={t} />
            ))}
          </div>

          <p className="mx-auto mt-8 flex w-fit items-center gap-2 rounded-full border border-paper-line bg-paper px-4 py-1.5 text-xs text-ink-soft dark:border-white/10 dark:bg-ink-deep dark:text-paper/60">
            <HiAcademicCap className="h-4 w-4" /> {t('skills.learning')}
          </p>
        </Reveal>
      </div>
    </section>
  )
}

export default Skills
