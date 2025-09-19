/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(222 85% 40%)',
        accent: 'hsl(140 70% 50%)',
        background: 'hsl(0 0% 98%)',
        surface: 'hsl(0 0% 100%)',
        text: 'hsl(220 10% 15%)',
        muted: 'hsl(220 10% 40%)',
        dark: {
          primary: 'hsl(220 30% 15%)',
          secondary: 'hsl(220 25% 20%)',
          surface: 'hsl(220 20% 25%)',
          text: 'hsl(0 0% 95%)',
          muted: 'hsl(220 10% 70%)'
        }
      },
      spacing: {
        'sm': '8px',
        'md': '16px',
        'lg': '24px'
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px'
      },
      boxShadow: {
        'card': '0 2px 4px hsla(0, 0%, 0%, 0.05)',
        'modal': '0 12px 28px hsla(0, 0%, 0%, 0.15)'
      }
    },
  },
  plugins: [],
}