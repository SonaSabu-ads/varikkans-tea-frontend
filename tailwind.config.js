/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep Black and Metallic Golds from your business card
        premiumBlack: '#000000',
        goldLight: '#D4AF37', 
        goldDark: '#996515',
        goldSoft: '#F1E5AC',
      },
      fontFamily: {
        // Luxury serif for headings, clean sans for details
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};