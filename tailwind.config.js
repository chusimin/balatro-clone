/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      backgroundImage: {
        'joker-bg': 'linear-gradient(135deg, #8b5cf6 0%, #d946ef 50%, #ec4899 100%)'
      }
    }
  },
  plugins: []
}
