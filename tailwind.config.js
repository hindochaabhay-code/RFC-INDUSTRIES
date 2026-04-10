/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        industrial: {
          light: '#f5f7fa',
          DEFAULT: '#2c3e50',
          dark: '#1a252f',
          accent: '#e74c3c'
        }
      }
    },
  },
  plugins: [],
};
