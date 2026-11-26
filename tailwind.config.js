/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  corePlugins: {
    // Let tasteskill system.css own base element resets & typography scale
    preflight: false,
  },
  theme: {
    extend: {
      colors: {
        void: '#141311',
        abyss: '#1D1C19',
        shadow: '#262522',
        mist: '#D9D7D0',
        paper: {
          DEFAULT: '#F8F7F4',
          surface: '#EBEAE7',
          border: '#DCDAD3',
        },
        ink: {
          DEFAULT: '#141311',
          muted: '#686764',
        },
        signal: {
          DEFAULT: '#C92616',
          deep: '#A61E11',
        },
        genting: {
          50:  '#FDF2F1',
          100: '#FCE3E0',
          200: '#F9C9C4',
          300: '#F2A39A',
          400: '#E56B5E',
          500: '#C92616',
          600: '#C92616',
          700: '#A61E11',
          800: '#87180E',
          900: '#6E140C',
          950: '#3D0A06',
        },
        bone: {
          50:  '#F8F7F4',
          100: '#F1F0EC',
          200: '#E6E4DD',
          300: '#D4D1C7',
          400: '#9E9B92',
          500: '#686764',
          600: '#52514E',
          700: '#3A3936',
          800: '#252421',
          900: '#141311',
        },
        warn: '#B45309',
        ok: '#15803D',
        info: '#1D4ED8',
      },
      fontFamily: {
        display: ['"Urbanist"', 'system-ui', 'sans-serif'],
        sans: ['"Urbanist"', 'system-ui', 'sans-serif'],
        mono: ['"DM Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      borderRadius: {
        card: '12px',
        lg: '20px',
        pill: '9999px',
      },
    },
  },
  plugins: [],
}
