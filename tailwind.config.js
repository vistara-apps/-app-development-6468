/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'app-bg': 'hsl(200 14% 96%)',
        'app-accent': 'hsl(160 80% 50%)',
        'app-primary': 'hsl(250 80% 50%)',
        'app-surface': 'hsl(0 0% 100%)',
        'app-text-primary': 'hsl(230 10% 20%)',
        'app-text-secondary': 'hsl(230 10% 40%)',
      },
      borderRadius: {
        'app-lg': '16px',
        'app-md': '10px',
        'app-sm': '6px',
      },
      spacing: {
        'app-xs': '4px',
        'app-sm': '8px',
        'app-md': '12px',
        'app-lg': '16px',
        'app-xl': '20px',
        'app-xxl': '24px',
      },
      boxShadow: {
        'app-card': '0 4px 10px rgba(0, 0, 0, 0.08)',
      },
      animation: {
        'fade-in': 'fadeIn 200ms ease-in-out',
        'slide-up': 'slideUp 200ms ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}