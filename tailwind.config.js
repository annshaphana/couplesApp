/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.{js,ts,tsx}', './components/**/*.{js,ts,tsx}', './app/**/*.{js,ts,tsx}'],

  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: '#345acb',
        secondary: {
          100: '#654fae',
          200: '#130067',
          500: '#dfa345',
        },
      },
    },
  },
  plugins: [],
};
