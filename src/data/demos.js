import nails1 from '../assets/demos/nails-1.webp'
import nails1m from '../assets/demos/nails-1-mobile.webp'
import nails2 from '../assets/demos/nails-2.webp'
import nails2m from '../assets/demos/nails-2-mobile.webp'
import nails3 from '../assets/demos/nails-3.webp'
import nails3m from '../assets/demos/nails-3-mobile.webp'

// ✏️ URL pública (de producción) de cada demo en Vercel.
// Usá el dominio del proyecto (Settings → Domains), NO la URL larga de cada deploy
// (…-kanon2024s-projects.vercel.app), que pide login de Vercel.
// Mientras `url` esté vacío, el botón muestra "Próximamente".
export const demosData = [
  {
    id: 'nails1',
    url: '', // pendiente: dominio público del proyecto de Lumière (demo-1-astro)
    desktop: nails1,
    mobile: nails1m,
    color: '#8a6a52',
    tags: ['Astro', 'Tailwind CSS', 'Iconify', 'WebP'],
  },
  {
    id: 'nails2',
    url: 'https://nails-demo-5o8n.vercel.app',
    desktop: nails2,
    mobile: nails2m,
    color: '#b0335a',
    tags: ['React', 'Vite', 'View Transitions', 'Framer Motion', 'Lightbox'],
  },
  {
    id: 'nails3',
    url: 'https://nails-demo-3kie.vercel.app',
    desktop: nails3,
    mobile: nails3m,
    color: '#cfa96e',
    tags: ['Next.js', 'shadcn/ui', 'Motion', 'Embla Carousel'],
  },
].map((d) => ({ ...d, host: d.url ? d.url.replace(/^https?:\/\//, '') : 'demo.vercel.app' }))

export const DEMOS_PATH = '/demos'
