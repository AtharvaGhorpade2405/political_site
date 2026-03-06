/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Outfit', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#1a365d',
          light: '#2b4c7e',
          dark: '#0f2440',
        },
        accent: {
          DEFAULT: '#e8a838',
          hover: '#d4922e',
        },
        surface: {
          DEFAULT: '#ffffff',
          alt: '#f0f4f8',
        },
        muted: '#64748b',
        border: '#e2e8f0',
      },
    },
  },
  plugins: [],
};
