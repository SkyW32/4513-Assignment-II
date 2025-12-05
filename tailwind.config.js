/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#111827',
          accent: '#f59e0b',
          muted: '#6b7280',
          light: '#f3f4f6',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient':
          'linear-gradient(120deg, rgba(17,24,39,0.9), rgba(249,158,11,0.7))',
      },
    },
  },
  plugins: [],
}

