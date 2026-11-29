/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#101010',
        coal: '#191919',
        graphite: '#232323',
        ivory: '#F5F1E8',
        gold: { DEFAULT: '#C6A46A', soft: '#D8BF8F', deep: '#9C7F4D' },
        mute: '#A5A5A5',
      },
      fontFamily: {
        display: ['"Archivo Variable"', 'Archivo', 'system-ui', 'sans-serif'],
        sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { label: '0.24em', wideish: '0.12em' },
      transitionTimingFunction: { lux: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      screens: { xs: '420px' },
    },
  },
  plugins: [],
};
