/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Core palette — dark dramatic
        void: '#0A0A0B',
        abyss: '#111113',
        shadow: '#1A1A1E',
        mist: '#2A2A30',
        // Accent — blood red (emergency)
        genting: {
          50:  '#FFF1F1',
          100: '#FFE0E0',
          200: '#FFC5C5',
          300: '#FF9494',
          400: '#FF5454',
          500: '#FF1F1F',
          600: '#E60000',
          700: '#C40000',
          800: '#A30000',
          900: '#7A0000',
          950: '#450000',
        },
        // Neutral (off-white)
        bone: {
          50:  '#FAFAF8',
          100: '#F5F4F0',
          200: '#E8E6DF',
          300: '#D4D0C5',
          400: '#B0A99A',
          500: '#8C836E',
          600: '#6B6354',
          700: '#524C40',
          800: '#3A3630',
          900: '#272420',
        },
        // Status
        warn: '#F59E0B',
        ok: '#22C55E',
        info: '#3B82F6',
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        display: ['"Unbounded"', 'cursive'],
      },
      fontSize: {
        'xs':   ['0.75rem',  { lineHeight: '1.25rem' }],
        'sm':   ['0.875rem', { lineHeight: '1.375rem' }],
        'base': ['1rem',     { lineHeight: '1.625rem' }],
        'lg':   ['1.125rem', { lineHeight: '1.75rem' }],
        'xl':   ['1.25rem',  { lineHeight: '1.875rem' }],
        '2xl':  ['1.5rem',   { lineHeight: '2rem' }],
        '3xl':  ['1.875rem', { lineHeight: '2.375rem' }],
        '4xl':  ['2.25rem',  { lineHeight: '2.75rem' }],
        '5xl':  ['3rem',     { lineHeight: '1.1' }],
        '6xl':  ['3.75rem',  { lineHeight: '1.05' }],
        '7xl':  ['4.5rem',   { lineHeight: '1' }],
        '8xl':  ['6rem',     { lineHeight: '1' }],
        '9xl':  ['8rem',     { lineHeight: '1' }],
        'ice-blood': ['4rem', { lineHeight: '1', fontWeight: '900' }],
      },
      spacing: {
        'safe-top': 'env(safe-area-inset-top)',
        'safe-bottom': 'env(safe-area-inset-bottom)',
      },
      borderRadius: {
        'card': '0.75rem',
        'pill': '9999px',
      },
      screens: {
        'xs': '375px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1440px',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'cinematic': 'cubic-bezier(0.76, 0, 0.24, 1)',
      },
      transitionDuration: {
        '250': '250ms',
        '400': '400ms',
        '600': '600ms',
        '800': '800ms',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(32px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-red': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(230,0,0,0.4)' },
          '50%': { boxShadow: '0 0 0 12px rgba(230,0,0,0)' },
        },
        'scan-line': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.6s cubic-bezier(0.4,0,0.2,1) forwards',
        'fade-up': 'fade-up 0.8s cubic-bezier(0.4,0,0.2,1) forwards',
        'pulse-red': 'pulse-red 2s ease-in-out infinite',
        'scan-line': 'scan-line 2s linear infinite',
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
}
