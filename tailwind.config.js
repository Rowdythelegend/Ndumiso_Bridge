/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bridge: {
          dark: '#050a14',
          neon: '#00f2ff',
          success: '#00ff9d',
          accent: '#7000ff'
        }
      }
    },
  },
  plugins: [],
}
