import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { useTranslation } from 'react-i18next'
import { HiSun, HiMoon, HiMenu, HiX } from 'react-icons/hi'
import { useTheme } from '../../context/ThemeContext'
import { scrollTo } from '../../data/links'

export const Logo = ({ className = '' }) => (
  <span className={`flex items-center gap-2 ${className}`}>
    <span className="font-display text-2xl leading-none text-gold">BB</span>
    <span className="h-6 w-px bg-gold/60" />
    <span className="text-[10px] font-bold uppercase leading-tight tracking-[0.2em] text-paper">
      Brian
      <br />
      Baldeón
    </span>
  </span>
)

// Cambia el idioma con una view transition: el texto viejo se desenfoca y el nuevo aparece.
const switchLanguage = (i18n) => {
  const next = i18n.language === 'es' ? 'en' : 'es'
  const change = () => flushSync(() => i18n.changeLanguage(next))
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if (!document.startViewTransition || reduced) return change()

  const root = document.documentElement
  root.classList.add('lang-transition')
  document.startViewTransition(change).finished.finally(() => root.classList.remove('lang-transition'))
}

export const Toggles = ({ onClick }) => {
  const { i18n } = useTranslation()
  const { theme, toggleTheme } = useTheme()
  return (
    <div className="flex items-center gap-1">
      <button
        onClick={() => {
          switchLanguage(i18n)
          onClick?.()
        }}
        className="rounded-md px-2.5 py-1.5 text-xs font-bold uppercase tracking-wider text-paper/80 transition hover:bg-white/10 hover:text-gold"
        aria-label="Cambiar idioma / Change language"
      >
        {i18n.language === 'es' ? 'EN' : 'ES'}
      </button>
      <button
        onClick={(e) => {
          toggleTheme(e)
          onClick?.()
        }}
        className="group rounded-md p-2 text-paper/80 transition hover:bg-white/10 hover:text-gold"
        aria-label="Cambiar tema / Toggle theme"
      >
        <span key={theme} className="block animate-spin-in">
          {theme === 'dark' ? <HiSun className="h-4 w-4" /> : <HiMoon className="h-4 w-4" />}
        </span>
      </button>
    </div>
  )
}

const Navbar = () => {
  const { t } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const onResize = () => window.innerWidth >= 768 && setOpen(false)
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  const links = [
    { href: '#about', label: t('nav.about') },
    { href: '#services', label: t('nav.services') },
    { href: '#projects', label: t('nav.projects') },
    { href: '#skills', label: t('nav.skills') },
    { href: '#experience', label: t('nav.experience') },
    { href: '#contact', label: t('nav.contact') },
  ]

  const go = (e, href) => {
    e.preventDefault()
    scrollTo(href)
    setOpen(false)
  }

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled || open
          ? 'border-white/10 bg-ink/95 shadow-lg backdrop-blur-md'
          : 'border-transparent bg-ink'
      }`}
    >
      <div className="container-custom flex h-16 items-center justify-between">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
            setOpen(false)
          }}
          aria-label="Inicio"
        >
          <Logo />
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => go(e, l.href)}
              className="rounded-md px-3 py-2 text-sm font-semibold text-paper/80 transition hover:text-gold"
            >
              {l.label}
            </a>
          ))}
          <span className="mx-2 h-5 w-px bg-white/15" />
          <Toggles />
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-md p-2 text-paper md:hidden"
          aria-label={open ? t('nav.close') : t('nav.menu')}
          aria-expanded={open}
        >
          {open ? <HiX className="h-6 w-6" /> : <HiMenu className="h-6 w-6" />}
        </button>
      </div>

      <div
        className={`overflow-hidden transition-all duration-300 md:hidden ${
          open ? 'max-h-[520px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="container-custom border-t border-white/10 pb-4">
          <div className="flex flex-col py-2">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => go(e, l.href)}
                className="rounded-md px-2 py-3 text-base font-semibold text-paper/85 hover:text-gold"
              >
                {l.label}
              </a>
            ))}
          </div>
          <div className="border-t border-white/10 pt-3">
            <Toggles onClick={() => setOpen(false)} />
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
