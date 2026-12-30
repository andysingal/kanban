/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'accent-yellow': '#ecad0a',
        'primary-blue': '#209dd7',
        'secondary-purple': '#753991',
        'dark-navy': '#032147',
        'gray-text': '#888888',
      },
    },
  },
  plugins: [],
}
