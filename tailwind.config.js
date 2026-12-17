/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif'],
        devanagari: ['"Noto Sans Devanagari"', 'sans-serif'],
      },
      colors: {
        hospital: {
          navy: '#0F2B5B',
          blue: '#16468F',
          sky: '#EFF6FF',
          teal: '#0D9488',
          emerald: '#059669',
          slate: '#475569',
        },
      },
      boxShadow: {
        soft: '0 10px 40px -10px rgba(15, 43, 91, 0.08)',
        card: '0 4px 24px -4px rgba(15, 43, 91, 0.06)',
      },
    },
  },
  plugins: [],
};
