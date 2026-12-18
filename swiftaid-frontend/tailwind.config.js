/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', 'Segoe UI', 'sans-serif'],
      },
      colors: {
        ink: {
          950: '#070d19',
          900: '#0b1424',
          800: '#101b30',
          700: '#17253f',
          600: '#223356',
          500: '#33486f',
        },
        line: '#1f3050',
        accent: { DEFAULT: '#3b82f6', soft: '#1d3a6b' },
        crit: { DEFAULT: '#ef4444', soft: '#3a1620' },
        warn: { DEFAULT: '#f59e0b', soft: '#38290d' },
        info: { DEFAULT: '#38bdf8', soft: '#0f2f40' },
        ok: { DEFAULT: '#22c55e', soft: '#0f3322' },
      },
    },
  },
  plugins: [],
}
