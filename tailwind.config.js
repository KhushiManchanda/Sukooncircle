/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sukoon: {
          olive: '#6F8B74',    // Primary Olive Green
          beige: '#F3EDE3',    // Light Beige background / primary neutral
          cream: '#F5F0E6',    // Soft Cream for alternate backgrounds
          terracotta: '#C77B5B', // Accent color
          brown: '#3E3228',    // Deep Earth Brown for text
          earth: '#8C6A4A',    // Story/Philosophy Brown
          sage: '#E4ECE2',     // Soft Sage highlight
          'sage-dark': '#5F775F', // Dark olive for titles
          'sage-light': '#DDE5D6', // Soft sage for cards
          
          // Legacy mappings for stability during transition
          green: '#6F8B74',
          charcoal: '#3E3228',
          saffron: '#C77B5B',
          clay: '#8C6A4A',
          coral: '#C77B5B',
          blue: '#6F8B74',
        }
      },
      boxShadow: {
        'floating': '0 20px 50px rgba(0, 0, 0, 0.1)',
        'floating-hover': '0 40px 80px rgba(0, 0, 0, 0.15)',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      }
    },
  },
  plugins: [],
}
