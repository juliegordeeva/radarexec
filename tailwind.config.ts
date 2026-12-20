import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#FAF8F3',
          surface: '#F0EEE8',
        },
        ink: {
          DEFAULT: '#192724',
          secondary: '#52605A',
        },
        accent: {
          DEFAULT: '#215646',
          deep: '#173F34',
        },
        line: {
          DEFAULT: '#D7DAD2',
        },
        // Legacy aliases mapped to editorial tokens (gradual migration)
        graphite: {
          deep: '#192724',
          DEFAULT: '#192724',
          light: '#52605A',
        },
        ivory: {
          DEFAULT: '#FAF8F3',
          soft: '#F0EEE8',
        },
        stone: {
          DEFAULT: '#52605A',
          light: '#677E73',
        },
        taupe: {
          DEFAULT: '#F0EEE8',
          light: '#E8E6DF',
        },
        champagne: {
          DEFAULT: '#215646',
          deep: '#173F34',
        },
        burgundy: '#4A1F24',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      fontSize: {
        // QA 1.4: H1 68/76 desktop; RU mobile 38/42.6
        'hero-desktop': ['4.25rem', { lineHeight: '1.12', letterSpacing: '-0.043em' }],
        'hero-mobile': ['2.375rem', { lineHeight: '1.12', letterSpacing: '-0.03em' }],
        // Approach / section: 57/64 desktop, 39/44 mobile
        'section-desktop': ['3.5625rem', { lineHeight: '1.12', letterSpacing: '-0.03em' }],
        'section-mobile': ['2.4375rem', { lineHeight: '1.13', letterSpacing: '-0.02em' }],
        subheadline: ['1.5rem', { lineHeight: '1.35' }],
        'subheadline-mobile': ['1.25rem', { lineHeight: '1.4' }],
        body: ['1.125rem', { lineHeight: '1.55' }],
        'body-mobile': ['1rem', { lineHeight: '1.55' }],
        label: ['0.8125rem', { lineHeight: '1.5', letterSpacing: '0.02em' }],
        cta: ['1.125rem', { lineHeight: '1.4', letterSpacing: '0' }],
      },
      maxWidth: {
        content: '1240px',
        prose: '65ch',
      },
      spacing: {
        'section-y': '6rem',
        'section-y-md': '5rem',
        'section-y-sm': '2.5rem',
      },
      transitionDuration: {
        hover: '150ms',
      },
    },
  },
  plugins: [],
};

export default config;
