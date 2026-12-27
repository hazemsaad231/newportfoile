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
          DEFAULT: '#8750f7',
          light: '#a78bfa',
          dark: '#6d28d9',
        },
        surface: {
          DEFAULT: '#0c0c14',
          elevated: '#12121e',
        },
      },
      fontFamily: {
        sans: ['Cambria', 'Cochin', 'Georgia', 'Times', '"Times New Roman"', 'serif'],
        display: ['Cambria', 'Cochin', 'Georgia', 'Times', '"Times New Roman"', 'serif'],
      },
      boxShadow: {
        'glow-sm': '0 0 20px -5px rgba(135, 80, 247, 0.35)',
        'glow': '0 0 36px -8px rgba(135, 80, 247, 0.5)',
        'glow-lg': '0 0 55px -10px rgba(135, 80, 247, 0.65)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.45)',
      },
    },
  },
  plugins: [],
}
