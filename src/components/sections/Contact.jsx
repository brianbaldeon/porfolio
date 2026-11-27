import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa'
import { HiEnvelope, HiPaperAirplane, HiCheckCircle, HiExclamationCircle } from 'react-icons/hi2'
import SectionTitle from '../ui/SectionTitle'
import Reveal from '../ui/Reveal'
import { sendContactEmail } from '../../utils/emailjs'
import { links } from '../../data/links'

const empty = { name: '', email: '', company: '', phone: '', interest: '', message: '', website: '' }

const Contact = () => {
  const { t } = useTranslation()
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState('idle')
  const interests = t('contact.interests', { returnObjects: true })

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    if (form.website) return // honeypot: lo completan solo los bots
    setStatus('sending')
    try {
      // Los campos extra se agregan al mensaje para que lleguen sin tocar la plantilla de EmailJS.
      const extra = [
        form.company && `${t('contact.company')}: ${form.company}`,
        form.phone && `${t('contact.phone')}: ${form.phone}`,
        form.interest && `${t('contact.interest')}: ${form.interest}`,
      ].filter(Boolean)
      await sendContactEmail({
        name: form.name,
        email: form.email,
        message: [...extra, extra.length ? '' : null, form.message].filter((l) => l !== null).join('\n'),
      })
      setStatus('success')
      setForm(empty)
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
    setTimeout(() => setStatus('idle'), 6000)
  }

  const contactItems = [
    links.email && { icon: HiEnvelope, label: links.email, href: `mailto:${links.email}` },
    { icon: FaWhatsapp, label: 'WhatsApp', href: links.whatsapp },
    { icon: FaGithub, label: links.github.replace('https://', ''), href: links.github },
    { icon: FaLinkedin, label: links.linkedin.replace('https://www.', ''), href: links.linkedin },
  ].filter(Boolean)

  return (
    <section id="contact" className="section-padding border-t border-paper-line dark:border-white/5">
      <div className="container-custom">
        <SectionTitle number={6} title={t('contact.title')} />

        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal variant="tilt-left" className="panel flex flex-col p-6 sm:p-8">
            <h3 className="text-xl font-bold">{t('contact.info_title')}</h3>
            <p className="mt-1 text-sm text-ink-soft dark:text-paper/60">{t('contact.info_subtitle')}</p>

            <ul className="mt-6 space-y-3">
              {contactItems.map(({ icon: Icon, label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-lg p-2 -mx-2 text-sm transition hover:bg-paper dark:hover:bg-ink-deep"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-paper-line text-ink-soft transition group-hover:border-gold group-hover:text-gold-dark dark:border-white/10 dark:text-paper/70 dark:group-hover:text-gold">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="break-all">{label}</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-8">
              <h4 className="font-bold">{t('contact.together_title')}</h4>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-paper/70">{t('contact.together_text')}</p>
              <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-outline mt-5 w-full">
                <FaWhatsapp className="h-4 w-4" /> {t('contact.whatsapp')}
              </a>
            </div>
          </Reveal>

          <Reveal variant="tilt-right" delay={120} className="panel p-6 sm:p-8">
            <h3 className="text-xl font-bold">{t('contact.form_title')}</h3>
            <p className="mt-1 text-sm text-ink-soft dark:text-paper/60">{t('contact.form_subtitle')}</p>

            <form onSubmit={onSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold">{t('contact.name')}</span>
                <input name="name" required value={form.name} onChange={onChange} placeholder={t('contact.name_placeholder')} className="field" />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold">{t('contact.email')}</span>
                <input type="email" name="email" required value={form.email} onChange={onChange} placeholder={t('contact.email_placeholder')} className="field" />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold">{t('contact.company')} <span className="font-normal text-ink-soft dark:text-paper/50">({t('contact.optional')})</span></span>
                <input name="company" value={form.company} onChange={onChange} className="field" />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold">{t('contact.phone')} <span className="font-normal text-ink-soft dark:text-paper/50">({t('contact.optional')})</span></span>
                <input type="tel" name="phone" value={form.phone} onChange={onChange} className="field" />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-1.5 block text-xs font-semibold">{t('contact.interest')}</span>
                <select name="interest" value={form.interest} onChange={onChange} className="field">
                  <option value="">{t('contact.interest_placeholder')}</option>
                  {interests.map((i) => (
                    <option key={i}>{i}</option>
                  ))}
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-1.5 block text-xs font-semibold">{t('contact.message')}</span>
                <textarea name="message" required rows={5} value={form.message} onChange={onChange} placeholder={t('contact.message_placeholder')} className="field resize-none" />
              </label>
              {/* honeypot invisible para bots */}
              <input type="text" name="website" value={form.website} onChange={onChange} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

              <button type="submit" disabled={status === 'sending'} className="btn-ink sm:col-span-2 disabled:opacity-60">
                <HiPaperAirplane className="h-4 w-4" />
                {status === 'sending' ? t('contact.sending') : t('contact.send')}
              </button>

              {status === 'success' && (
                <p className="flex items-center gap-2 rounded-md bg-emerald-500/15 p-3 text-sm font-medium text-emerald-700 dark:text-emerald-400 sm:col-span-2">
                  <HiCheckCircle className="h-5 w-5" /> {t('contact.success')}
                </p>
              )}
              {status === 'error' && (
                <p className="flex items-center gap-2 rounded-md bg-red-500/15 p-3 text-sm font-medium text-red-700 dark:text-red-400 sm:col-span-2">
                  <HiExclamationCircle className="h-5 w-5" /> {t('contact.error')}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default Contact
