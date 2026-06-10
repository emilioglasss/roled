/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        bg: '#080808',
        surface: '#111111',
        'surface-2': '#1a1a1a',
        gold: '#c9a96e',
        'gold-2': '#e0c080',
        'gold-dim': 'rgba(201,169,110,0.12)',
        border: 'rgba(255,255,255,0.07)',
        muted: 'rgba(240,240,240,0.5)',
      },
      fontFamily: {
        display: ['var(--font-bebas)', 'Impact', 'sans-serif'],
        body: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #c9a96e 0%, #e0c080 50%, #c9a96e 100%)',
        'glass': 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)',
      },
      animation: {
        'scroll-bar': 'scrollBar 2.2s cubic-bezier(.22,.61,.36,1) infinite',
        'pulse-dot': 'pulseDot 2.8s ease infinite',
        'marquee': 'marquee 40s linear infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        scrollBar: {
          '0%': { transform: 'translateX(-110%)' },
          '100%': { transform: 'translateX(260%)' },
        },
        pulseDot: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.3' },
        },
        marquee: {
          to: { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      boxShadow: {
        'gold': '0 0 30px rgba(201,169,110,0.2)',
        'gold-lg': '0 0 60px rgba(201,169,110,0.25)',
        'glass': '0 8px 32px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
