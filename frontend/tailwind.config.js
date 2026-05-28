/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9fa',
          100: '#d9f0f2',
          200: '#b8e1e6',
          300: '#8bcbcf',
          400: '#5ba49f', // Main Teal
          500: '#438a86',
          600: '#356f6c',
          700: '#2d5a58',
          800: '#284a48',
          900: '#243f3e',
        },
        secondary: {
          50: '#f2f7fb',
          100: '#e4eef6',
          200: '#c2dcea',
          300: '#8dc0da',
          400: '#509fc4',
          500: '#2d4b63', // Main Deep Blue
          600: '#243e54',
          700: '#1d3244',
          800: '#192a3a',
          900: '#162533',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}
