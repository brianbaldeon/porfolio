import { useTranslation } from 'react-i18next'
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa'
import SectionTitle from '../ui/SectionTitle'
import Reveal from '../ui/Reveal'
import { links } from '../../data/links'

const About = () => {
  const { t } = useTranslation()
  const facts = t('about.facts', { returnObjects: true })
  const stats = [
    { value: '20+', label: t('about.stat_projects') },
    { value: '3+', label: t('about.stat_years') },
    { value: '15+', label: t('about.stat_techs') },
  ]
  const socials = [
    { href: links.github, icon: FaGithub, label: 'GitHub' },
    { href: links.linkedin, icon: FaLinkedin, label: 'LinkedIn' },
    { href: links.whatsapp, icon: FaWhatsapp, label: 'WhatsApp' },
  ]

  return (
    <section id="about" className="section-padding">
      <div className="container-custom">
        <SectionTitle number={1} title={t('about.title')} />

        <div className="grid gap-12 md:grid-cols-[1.25fr_1fr] md:gap-16">
          <Reveal className="space-y-5 text-[15px] leading-relaxed text-ink-soft dark:text-paper/75 md:text-base">
            <p>{t('about.p1')}</p>
            <p>{t('about.p2')}</p>
            <p>{t('about.p3')}</p>
          </Reveal>

          <Reveal delay={150}>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-6">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-sm font-bold text-ink dark:text-paper">{f.label}</dt>
                  <dd className="mt-1 text-sm text-ink-soft dark:text-paper/70">{f.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 grid grid-cols-3 divide-x divide-paper-line border-y border-paper-line py-5 dark:divide-white/10 dark:border-white/10">
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="font-display text-3xl text-ink dark:text-gold">{s.value}</div>
                  <div className="mt-1 text-xs text-ink-soft dark:text-paper/60">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex gap-2">
              {socials.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-md border border-paper-line bg-paper-light text-ink transition hover:-translate-y-0.5 hover:border-gold hover:text-gold-dark dark:border-white/10 dark:bg-ink-light dark:text-paper dark:hover:text-gold"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default About
