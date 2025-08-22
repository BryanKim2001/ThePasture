/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        pasture: {
          sand: '#F5E7D3',
          paper: '#FAF3E8',
          ink: '#5B4636',
          accent: '#C38E5A',   // warm amber-brown (buttons/links)
          accentDark: '#A06F3F'
        }
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'system-ui', 'Segoe UI', 'Helvetica', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 18px -8px rgba(91, 70, 54, 0.18)'
      },
      borderRadius: {
        xl2: '1.2rem'
      }
    },
  },
  plugins: [],
}
