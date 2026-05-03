/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Cores suaves para o fundo e detalhes
        brand: {
          light: '#f8fafc', // slate-50
          DEFAULT: '#0f172a', // slate-900 (para textos principais)
          accent: '#3b82f6', // blue-500 (para botões de ação)
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Fonte limpa e moderna
      }
    },
  },
  plugins: [],
}