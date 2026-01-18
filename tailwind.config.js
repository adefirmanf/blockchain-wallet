/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.{js,ts,tsx}', './components/**/*.{js,ts,tsx}'],

  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // Wise Brand Colors
        'wise-green': {
          bright: '#9FE870',
          forest: '#163300',
        },
        'wise-green-bright': '#9FE870',
        'wise-green-forest': '#163300',
        // Primary Colors
        'wise-primary': {
          DEFAULT: '#9FE870', // Bright Green
          dark: '#163300',    // Forest Green
        },
        // Semantic Colors
        'wise-success': '#00A046',
        'wise-warning': '#FFC043',
        'wise-error': '#D50000',
        'wise-info': '#007BFF',
        // Neutral Colors
        'wise-neutral': {
          50: '#F7F8F9',
          100: '#EEEFF0',
          200: '#DBDFE2',
          300: '#BEC4C9',
          400: '#9DA5AD',
          500: '#7A8388',
          600: '#5B6267',
          700: '#3F4449',
          800: '#2C2F33',
          900: '#1A1C1F',
        },
      },
    },
  },
  plugins: [],
};
