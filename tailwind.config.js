/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Hind Siliguri"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Hind Siliguri"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        latin: ['"Plus Jakarta Sans"', '"Hind Siliguri"', 'system-ui', 'sans-serif'],
      },
      colors: {
        sia: {
          cosmos: '#070B14',
          midnight: '#0F172A',
          cobalt: '#0B6AB8',
          ember: '#F37820',
          crimson: '#E31E24',
          emerald: '#10B981',
        },
      },
    },
  },
  plugins: [],
};
