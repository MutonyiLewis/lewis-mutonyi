/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        // Signature palette: Deep navy with electric cyan accent
        // Inspired by the intersection of intelligence + technology
        brand: {
          50: '#edfcff',
          100: '#d6f7ff',
          200: '#b5f2ff',
          300: '#83ebff',
          400: '#48daff',
          500: '#1ec1ff',
          600: '#06a3f5',
          700: '#0284c7',
          800: '#0369a1',
          900: '#0c4a6e',
        },
        surface: {
          dark: '#080c14',
          'dark-2': '#0d1320',
          'dark-3': '#111827',
          'dark-4': '#1a2332',
          'dark-5': '#243040',
        },
        accent: {
          cyan: '#1ec1ff',
          'cyan-dim': '#0ea5e9',
          emerald: '#10b981',
          violet: '#7c3aed',
          amber: '#f59e0b',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-mesh': 'radial-gradient(at 40% 20%, hsla(200,100%,74%,0.08) 0px, transparent 50%), radial-gradient(at 80% 0%, hsla(189,100%,56%,0.06) 0px, transparent 50%), radial-gradient(at 0% 50%, hsla(220,100%,74%,0.05) 0px, transparent 50%)',
        'hero-glow': 'radial-gradient(ellipse at 50% 0%, rgba(30, 193, 255, 0.12) 0%, transparent 60%)',
        'card-glow': 'linear-gradient(135deg, rgba(30, 193, 255, 0.05) 0%, rgba(124, 58, 237, 0.05) 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'gradient-shift': 'gradientShift 8s ease infinite',
        'scan': 'scan 3s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
      },
      boxShadow: {
        'glow-cyan': '0 0 30px rgba(30, 193, 255, 0.2)',
        'glow-cyan-lg': '0 0 60px rgba(30, 193, 255, 0.15)',
        'card': '0 1px 3px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04)',
        'card-hover': '0 8px 30px rgba(0,0,0,0.4), 0 0 0 1px rgba(30, 193, 255, 0.2)',
      },
      borderColor: {
        subtle: 'rgba(255,255,255,0.07)',
        'subtle-hover': 'rgba(255,255,255,0.12)',
        brand: 'rgba(30, 193, 255, 0.3)',
      },
    },
  },
  plugins: [],
}
