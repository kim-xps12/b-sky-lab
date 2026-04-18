/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          900: '#0B0B0F',
          700: '#2A2A30',
          500: '#4A4A52',
          300: '#8B8B93',
        },
        paper: {
          0: '#FFFFFF',
          50: '#FAFAF7',
          100: '#F1F0EA',
        },
        rule: {
          soft: '#E5E3DC',
          hard: '#1A1A1F',
        },
        accent: {
          50: '#EEF3FB',
          100: '#D9E3F5',
          200: '#B5C7EA',
          500: '#0B4FAD',
          DEFAULT: '#0B4FAD',
          700: '#083A80',
          900: '#041E43',
        },
        'accent-alt': {
          500: '#0E9FB6',
        },
        danger: {
          500: '#B4261A',
        },
        success: {
          500: '#0C7A43',
        },
      },
      fontFamily: {
        sans: ['"Inter"', '"Noto Sans JP"', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"IBM Plex Mono"', '"Noto Sans Mono"', 'ui-monospace', 'Menlo', 'monospace'],
      },
      fontSize: {
        xs:       ['0.6875rem', { lineHeight: '1rem' }],
        sm:       ['0.8125rem', { lineHeight: '1.25rem' }],
        base:     ['0.9375rem', { lineHeight: '1.625rem' }],
        md:       ['1.0625rem', { lineHeight: '1.75rem' }],
        lg:       ['1.25rem',   { lineHeight: '1.875rem' }],
        xl:       ['1.5rem',    { lineHeight: '2.125rem' }],
        '2xl':    ['2rem',      { lineHeight: '2.5rem' }],
        '3xl':    ['2.5rem',    { lineHeight: '3rem' }],
        '4xl':    ['3.5rem',    { lineHeight: '3.75rem' }],
        '5xl':    ['4.5rem',    { lineHeight: '4.75rem' }],
        display:  ['6.5rem',    { lineHeight: '1' }],
      },
      letterSpacing: {
        mono: '0.14em',
        tightish: '-0.01em',
        jpNormal: '0.02em',
      },
      borderRadius: {
        none: '0',
        sm: '2px',
        md: '4px',
      },
      maxWidth: {
        prose: '720px',
        page: '1120px',
        wide: '1200px',
      },
      transitionTimingFunction: {
        'out-quart': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
