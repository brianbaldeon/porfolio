import { useTranslation } from 'react-i18next'
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa'
import { HiHeart } from 'react-icons/hi2'
import { Logo } from './Navbar'
import { links } from '../../data/links'

const Footer = () => {
  const { t } = useTranslation()
  const year = new Date().getFullYear()
  const socials = [
    { href: links.github, icon: FaGithub, label: 'GitHub' },
    { href: links.whatsapp, icon: FaWhatsapp, label: 'WhatsApp' },
    { href: links.linkedin, icon: FaLinkedin, label: 'LinkedIn' },
  ]

  return (
    <footer className="bg-ink text-paper">
      <div className="container-custom">
        <div className="h-px w-full bg-gold/70" />
        <div className="flex flex-col items-center justify-between gap-6 py-10 md:flex-row">
          <Logo />
          <div className="flex gap-2">
            {socials.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid h-9 w-9 place-items-center rounded-md border border-white/15 text-paper/80 transition hover:border-gold hover:text-gold"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
          <div className="text-center text-xs text-paper/60 md:text-right">
            <p className="font-semibold text-paper">
              © {year} Brian Baldeón. {t('footer.rights')}
            </p>
            <p className="mt-1 flex items-center justify-center gap-1 md:justify-end">
              {t('footer.built')} <HiHeart className="h-3.5 w-3.5 text-gold" />
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
