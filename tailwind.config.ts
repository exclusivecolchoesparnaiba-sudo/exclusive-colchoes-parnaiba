import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    container: { center: true, padding: { DEFAULT: '1.25rem', md: '2rem' }, screens: { '2xl': '1280px' } },
    extend: {
      colors: {
        brand: { DEFAULT: '#1200A7', 50: '#EEEDFB', 100: '#DCD9F7', 200: '#B4ADEF', 400: '#4B3BD6', 600: '#1200A7', 700: '#0E0086', 800: '#0A0066', 900: '#070046' },
        ink: { DEFAULT: '#0E0C26', soft: '#3B3953', mute: '#6B6980' },
        sand: { DEFAULT: '#F5F1EA', 50: '#FBF9F5', 100: '#F5F1EA', 200: '#EAE3D6', 300: '#D9CDB8' },
        gold: { DEFAULT: '#B08D57', light: '#D9C29B' },
        whats: { DEFAULT: '#1FAF5A', dark: '#178A47' },
      },
      fontFamily: {
        sans: ['"Inter Tight Variable"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      fontSize: {
        'display-xl': ['clamp(2.9rem, 6.6vw, 6.2rem)', { lineHeight: '0.98', letterSpacing: '-0.025em' }],
        'display-lg': ['clamp(2.3rem, 4.6vw, 4.2rem)', { lineHeight: '1.02', letterSpacing: '-0.02em' }],
        'display-md': ['clamp(1.9rem, 3.2vw, 2.9rem)', { lineHeight: '1.06', letterSpacing: '-0.015em' }],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(14,12,38,.04), 0 8px 24px -8px rgba(14,12,38,.10)',
        lift: '0 2px 4px rgba(14,12,38,.04), 0 24px 48px -16px rgba(14,12,38,.22)',
        glow: '0 10px 30px -8px rgba(31,175,90,.55)',
      },
      borderRadius: { '4xl': '2rem' },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        ping2: { '0%': { transform: 'scale(1)', opacity: '.55' }, '80%,100%': { transform: 'scale(1.7)', opacity: '0' } },
      },
      animation: { marquee: 'marquee 40s linear infinite', ping2: 'ping2 2.4s cubic-bezier(0,0,.2,1) infinite' },
    },
  },
  plugins: [],
};
export default config;
