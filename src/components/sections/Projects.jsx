import { useTranslation } from 'react-i18next'
import { FaGithub } from 'react-icons/fa'
import { HiArrowUpRight, HiCodeBracket } from 'react-icons/hi2'
import SectionTitle from '../ui/SectionTitle'
import Reveal from '../ui/Reveal'
import DemosCarousel from '../ui/DemosCarousel'
import { projectsData } from '../../data/projects'
import { links } from '../../data/links'

const Projects = () => {
  const { t } = useTranslation()

  return (
    <section id="projects" className="section-padding border-t border-paper-line dark:border-white/5">
      <div className="container-custom">
        <SectionTitle
          number={3}
          title={t('projects.title')}
          action={
            <a href={links.github} target="_blank" rel="noopener noreferrer" className="btn-outline py-2 text-xs">
              {t('projects.view_all')} <HiArrowUpRight className="h-3.5 w-3.5" />
            </a>
          }
        />

        {/* Demos para clientes */}
        <div className="mb-16">
          <Reveal className="mb-6">
            <h3 className="font-display text-2xl md:text-3xl">{t('projects.demos.title')}</h3>
            <p className="mt-2 max-w-3xl text-ink-soft dark:text-paper/70">{t('projects.demos.subtitle')}</p>
          </Reveal>
          <Reveal variant="zoom" delay={150} duration={1000}>
            <DemosCarousel />
          </Reveal>
        </div>

        {/* Otros proyectos */}
        <Reveal as="h3" className="mb-6 font-display text-2xl md:text-3xl">
          {t('projects.subtitle')}
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2">
          {projectsData.map((project, i) => {
            const item = t(`projects.items.${project.id}`, { returnObjects: true })
            const hasDemo = project.demo && project.demo !== '#'
            return (
              <Reveal key={project.id} variant="flip" delay={(i % 2) * 150 + Math.floor(i / 2) * 80}>
                <article className="panel group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-card-hover">
                  <div
                    className="relative grid h-36 place-items-center overflow-hidden bg-ink"
                    style={{ backgroundImage: `radial-gradient(circle at 80% 20%, ${project.color}55, transparent 60%)` }}
                  >
                    <HiCodeBracket className="h-12 w-12 text-gold/80 transition duration-500 group-hover:scale-110" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h4 className="text-lg font-bold">{item.title}</h4>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft dark:text-paper/70">
                      {item.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="chip">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-5 flex gap-2">
                      <a href={project.repo} target="_blank" rel="noopener noreferrer" className="btn-outline flex-1 py-2 text-xs">
                        <FaGithub className="h-4 w-4" /> {t('projects.view_code')}
                      </a>
                      {hasDemo && (
                        <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn-ink flex-1 py-2 text-xs">
                          {t('projects.view_demo')} <HiArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Projects
