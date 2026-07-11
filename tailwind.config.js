/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        black: '#0C0C0E',
        charcoal: '#141417',
        'charcoal-2': '#1D1D21',
        line: '#2A2A2F',
        gold: '#C8A253',
        'gold-light': '#E6CE92',
        'gold-deep': '#93762F',
        ivory: '#F4F0E8',
        muted: '#9C968C',
      },
      fontFamily: {
        display: ['"Bodoni Moda"', 'serif'],
        sans: ['Jost', 'sans-serif'],
        mono: ['Jost', 'sans-serif'],
      },

      spacing: {
        '8px': '8px',
        '16px': '16px',
        '24px': '24px',
        '32px': '32px',
        '48px': '48px',
        '64px': '64px',
        '96px': '96px',
        '128px': '128px',
        '160px': '160px',
      },
    },
  },
  plugins: [],
}
