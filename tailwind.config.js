export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'ryogoku-red': '#A41A13',
        'ryogoku-black': '#1E1E1E',
        'ryogoku-gold': '#D4AF37',
        'ryogoku-indigo': '#1C2841',
      },
      fontFamily: {
        sans: ['Noto Sans JP', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
