/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: '#0B3954',
        accent: '#005B41'
      },
      container: {
        center: true,
        padding: '1rem'
      }
    }
  },
  plugins: [],
}
