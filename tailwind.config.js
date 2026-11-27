/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Colores base del portfolio:
        //  ink   = azul pizarra (fondos oscuros y texto)
        //  gold  = turquesa (acento)
        //  paper = gris nube (fondos claros)
        ink: {
          DEFAULT: '#34495e',
          light: '#3d5772',
          deep: '#2c3e50',
          soft: '#5d6d7e',
        },
        gold: {
          DEFAULT: '#1abc9c',
          light: '#48d1b4',
          dark: '#16a085',
        },
        paper: {
          DEFAULT: '#ecf0f1',
          light: '#f7f9fa',
          line: '#d5dde0',
        },
        premium: '#8e44ad',
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        display: ['"DM Serif Display"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out both',
        'fade-up': 'fadeUp 0.9s cubic-bezier(0.22,1,0.36,1) both',
        'spin-in': 'spinIn 0.6s cubic-bezier(0.22,1,0.36,1) both',
        'line-in': 'lineIn 1.2s cubic-bezier(0.65,0,0.35,1) both',
        letters: 'letters 1.2s cubic-bezier(0.22,1,0.36,1) both',
        'photo-in': 'photoIn 1.1s cubic-bezier(0.22,1,0.36,1) both',
      },
      keyframes: {
        lineIn: { '0%': { transform: 'scaleX(0)' }, '100%': { transform: 'scaleX(1)' } },
        letters: {
          '0%': { opacity: '0', letterSpacing: '1.2em' },
          '100%': { opacity: '1', letterSpacing: '0.55em' },
        },
        photoIn: {
          '0%': { opacity: '0', transform: 'translateY(30px) rotate(-3deg) scale(0.94)' },
          '60%': { opacity: '1' },
          '100%': { opacity: '1', transform: 'none' },
        },
        spinIn: {
          '0%': { opacity: '0', transform: 'rotate(-120deg) scale(0.4)' },
          '100%': { opacity: '1', transform: 'rotate(0) scale(1)' },
        },
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      boxShadow: {
        card: '0 1px 0 rgba(20,33,62,0.04), 0 10px 30px -18px rgba(20,33,62,0.35)',
        'card-hover': '0 1px 0 rgba(20,33,62,0.04), 0 22px 40px -20px rgba(20,33,62,0.45)',
        gold: '10px 10px 0 0 #1abc9c',
      },
    },
  },
  plugins: [],
}
