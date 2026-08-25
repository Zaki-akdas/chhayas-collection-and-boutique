import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        plum: { DEFAULT: '#3A1F31', 900: '#241020', 800: '#2E1729', 700: '#3A1F31', 600: '#4B2A3F', 500: '#5F3851' },
        chocolate: { DEFAULT: '#2A1C18', 900: '#1A100D', 800: '#241712', 700: '#2A1C18' },
        ivory: '#F7F1E8',
        beige: { DEFAULT: '#E4D6C4', dark: '#C9B7A1' },
        rose: { DEFAULT: '#C79C9A', dark: '#A87F7D' },
        champagne: { DEFAULT: '#D9C4A0', light: '#EBDFC8' },
      },
      fontFamily: {
        serif: ['var(--font-display)', 'Cormorant Garamond', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['var(--font-body)', 'Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { editorial: '0.32em', wide2: '0.18em' },
      opacity: { '12': '0.12', '72': '0.72' },
      screens: { xs: '400px' },
    },
  },
  plugins: [],
};

export default config;
