/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6C5CE7',
          light: '#A29BFE',
          dark: '#5A4BD1',
        },
        secondary: {
          DEFAULT: '#3498DB',
          light: '#74B9FF',
          dark: '#2980B9',
        },
        accent: {
          DEFAULT: '#FDCB6E',
          light: '#FFEAA7',
          dark: '#E17055',
        },
        success: {
          DEFAULT: '#2ECC71',
          light: '#55EFC4',
          dark: '#27AE60',
        },
        error: {
          DEFAULT: '#FF6B6B',
          light: '#FF8E8E',
          dark: '#E55555',
        },
        bg: {
          DEFAULT: '#F8F9FD',
          dark: '#1A1A2E',
        },
        card: {
          DEFAULT: '#FFFFFF',
          dark: '#16213E',
        },
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        nunito: ['Nunito', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      animation: {
        'bounce-in': 'bounceIn 0.5s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'slide-in-right': 'slideInRight 0.4s ease-out',
        'fade-in': 'fadeIn 0.3s ease-out',
        'pulse-green': 'pulseGreen 0.6s ease-out',
        'pulse-red': 'pulseRed 0.6s ease-out',
        'celebrate': 'celebrate 0.8s ease-out',
        'spin-slow': 'spin 3s linear infinite',
        'float': 'float 3s ease-in-out infinite',
        'wiggle': 'wiggle 0.3s ease-in-out',
      },
      keyframes: {
        bounceIn: {
          '0%': { transform: 'scale(0.3)', opacity: '0' },
          '50%': { transform: 'scale(1.05)' },
          '70%': { transform: 'scale(0.9)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(30px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        pulseGreen: {
          '0%': { boxShadow: '0 0 0 0 rgba(46, 204, 113, 0.7)' },
          '70%': { boxShadow: '0 0 0 10px rgba(46, 204, 113, 0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(46, 204, 113, 0)' },
        },
        pulseRed: {
          '0%': { boxShadow: '0 0 0 0 rgba(255, 107, 107, 0.7)' },
          '70%': { boxShadow: '0 0 0 10px rgba(255, 107, 107, 0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(255, 107, 107, 0)' },
        },
        celebrate: {
          '0%': { transform: 'scale(1) rotate(0deg)' },
          '25%': { transform: 'scale(1.1) rotate(-3deg)' },
          '50%': { transform: 'scale(1.15) rotate(3deg)' },
          '75%': { transform: 'scale(1.05) rotate(-1deg)' },
          '100%': { transform: 'scale(1) rotate(0deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #6C5CE7 0%, #3498DB 100%)',
        'gradient-accent': 'linear-gradient(135deg, #FDCB6E 0%, #E17055 100%)',
        'gradient-success': 'linear-gradient(135deg, #2ECC71 0%, #27AE60 100%)',
        'gradient-dark': 'linear-gradient(135deg, #1A1A2E 0%, #16213E 100%)',
      },
    },
  },
  plugins: [],
}
