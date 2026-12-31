/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      // Taken from the portrait: mustard kurta, navy waistcoat, red ribbon.
      colors: {
        mustard: { DEFAULT: '#eeb42f', deep: '#c98f12' },
        navy: { DEFAULT: '#14172e', raised: '#20253f', line: '#454c70' },
        ribbon: { DEFAULT: '#c4202f', bright: '#ff5a5f' },
        rule: '#d9dae1',
        muted: '#555a70',
      },
      fontFamily: {
        sans: ['"Archivo Variable"', 'Archivo', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
