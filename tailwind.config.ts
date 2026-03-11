import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        burgundy: {
          DEFAULT: '#6B2737',
          light: '#8B3A4D',
          dark: '#4A1A26',
        },
        gold: {
          DEFAULT: '#C9A84C',
          light: '#D4B96A',
          dark: '#A8872E',
        },
        cream: '#F5F0E8',
        charcoal: {
          DEFAULT: '#1A1A2E',
          light: '#2D2D45',
        },
        ivory: '#FEFAE0',
      },
      fontFamily: {
        'serif-display': ['"Playfair Display"', 'Georgia', 'serif'],
        'serif-body': ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      boxShadow: {
        'gold': '0 4px 20px rgba(201, 168, 76, 0.3)',
        'gold-lg': '0 8px 30px rgba(201, 168, 76, 0.4)',
        'inner-gold': 'inset 0 0 0 1px rgba(201, 168, 76, 0.4)',
      },
      backgroundImage: {
        'art-deco-stripe': 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(201,168,76,0.03) 10px, rgba(201,168,76,0.03) 20px)',
      },
    },
  },
  plugins: [],
}

export default config
