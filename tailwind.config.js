/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: 'hsl(180, 85%, 60%)',
        primary: 'hsl(210, 90%, 55%)',
        success: 'hsl(140, 60%, 50%)',
        surface: 'hsl(220, 20%, 15%)',
        warning: 'hsl(30, 80%, 50%)',
        background: 'hsl(220, 20%, 10%)',
        'text-primary': 'hsl(220, 15%, 90%)',
        'text-secondary': 'hsl(220, 15%, 70%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(220, 50%, 10%, 0.20)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px hsl(180, 85%, 60%)' },
          '100%': { boxShadow: '0 0 20px hsl(180, 85%, 60%), 0 0 30px hsl(180, 85%, 60%)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
    },
  },
  plugins: [],
}