import nails1 from '../assets/demos/nails-1.webp'
import nails1m from '../assets/demos/nails-1-mobile.webp'
import nails2 from '../assets/demos/nails-2.webp'
import nails2m from '../assets/demos/nails-2-mobile.webp'
import nails3 from '../assets/demos/nails-3.webp'
import nails3m from '../assets/demos/nails-3-mobile.webp'

// ✏️ Cuando subas cada demo (por ejemplo a Vercel), pegá su URL en `url`.
// Mientras `url` esté vacío, el botón muestra "Próximamente".
export const demosData = [
  {
    id: 'nails1',
    url: '',
    host: 'lumiere-nails.vercel.app',
    desktop: nails1,
    mobile: nails1m,
    color: '#8a6a52',
    tags: ['Astro', 'Tailwind CSS', 'Iconify', 'WebP'],
  },
  {
    id: 'nails2',
    url: '',
    host: 'rose-studio.vercel.app',
    desktop: nails2,
    mobile: nails2m,
    color: '#b0335a',
    tags: ['React', 'Vite', 'View Transitions', 'Framer Motion', 'Lightbox'],
  },
  {
    id: 'nails3',
    url: '',
    host: 'atelier-noir.vercel.app',
    desktop: nails3,
    mobile: nails3m,
    color: '#cfa96e',
    tags: ['Next.js', 'shadcn/ui', 'Motion', 'Embla Carousel'],
  },
]
