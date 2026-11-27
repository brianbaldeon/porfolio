// Links personales. Se leen de las variables de entorno (.env / Vercel) y,
// si no están definidas, usan estos valores por defecto.
export const links = {
  email: import.meta.env.VITE_EMAIL && !import.meta.env.VITE_EMAIL.includes('ejemplo')
    ? import.meta.env.VITE_EMAIL
    : '',
  whatsapp: import.meta.env.VITE_WHATSAPP || 'https://wa.me/qr/4F624XZFL4IQP1',
  github: import.meta.env.VITE_GITHUB_URL || 'https://github.com/brianbaldeon',
  linkedin: import.meta.env.VITE_LINKEDIN_URL || 'https://www.linkedin.com/in/brian-baldeon/',
}

export const scrollTo = (selector) =>
  document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
