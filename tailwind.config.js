export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          dark: '#462f1b',    // Marrón oscuro
          DEFAULT: '#865829', // Marrón medio
          light: '#ddc477',   // Dorado
        },
        secondary: {
          DEFAULT: '#d9c78f', // Beige dorado
          light: '#ede7e0',   // Crema claro
        }
      }
    }
  },
  plugins: [],
}