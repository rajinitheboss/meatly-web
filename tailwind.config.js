/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#9B1C1C',
          'red-light': '#C53030',
          'red-dark': '#6B0000',
          cream: '#F5F0E8',
          'cream-dark': '#E8DDD0',
          charcoal: '#0f0f0f',
          surface: '#1a1a1a',
          border: '#2a2a2a',
          gold: '#D4AF37',
          muted: '#6b7280',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
