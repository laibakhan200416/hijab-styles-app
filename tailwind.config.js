/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      boxShadow: {
        card: '0 8px 30px rgba(0,0,0,0.06)',
      },
      colors: {
        primary: '#0ea5e9',
        accent: '#f43f5e',
      },
    },
  },
  plugins: [],
}
