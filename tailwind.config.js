/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-base':      '#040b18',
        'bg-surface':   '#07111f',
        'bg-elevated':  '#0b1829',
        'bg-card':      '#0f1e33',
        'amber-c':      '#c2620a',
        'amber-mid':    '#d97706',
        'amber-gold':   '#f59e0b',
        'blue-vivid':   '#2563eb',
        'blue-bright':  '#3b82f6',
        'blue-light':   '#60a5fa',
        'text-primary':   '#eef2ff',
        'text-secondary': '#94a3b8',
        'text-muted':     '#4b5e7e',
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body:    ['Plus Jakarta Sans', 'sans-serif'],
      },
      borderRadius: {
        'sm-c': '8px',
        'md-c': '14px',
        'lg-c': '24px',
      },
      keyframes: {
        navPulse: {
          '0%, 100%': { boxShadow: '0 0 8px #d97706' },
          '50%':       { boxShadow: '0 0 20px #f59e0b, 0 0 40px rgba(217,119,6,0.25)' },
        },
        pulseDot: {
          '0%, 100%': { boxShadow: '0 0 6px rgba(34,197,94,0.5)' },
          '50%':       { boxShadow: '0 0 18px rgba(34,197,94,0.9)' },
        },
        shimmer: {
          '0%':   { left: '-40%' },
          '100%': { left: '110%' },
        },
        chipIn: {
          from: { opacity: '0', transform: 'translateY(10px) scale(0.95)' },
          to:   { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
      },
      animation: {
        'nav-pulse': 'navPulse 2.5s ease-in-out infinite',
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
        shimmer:     'shimmer 2.4s ease-in-out infinite',
        'chip-in':   'chipIn 0.4s ease forwards',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
}
