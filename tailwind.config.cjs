const typography = require('@tailwindcss/typography');

module.exports = {
  darkMode: 'class',
  content: ['./index.html', './404.html'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'serif'],
      },
      colors: {
        md: {
          primary: 'rgb(var(--md-sys-color-primary) / <alpha-value>)',
          onPrimary: 'rgb(var(--md-sys-color-on-primary) / <alpha-value>)',
          primaryContainer: 'rgb(var(--md-sys-color-primary-container) / <alpha-value>)',
          onPrimaryContainer: 'rgb(var(--md-sys-color-on-primary-container) / <alpha-value>)',
          surface: 'rgb(var(--md-sys-color-surface) / <alpha-value>)',
          onSurface: 'rgb(var(--md-sys-color-on-surface) / <alpha-value>)',
          onSurfaceVariant: 'rgb(var(--md-sys-color-on-surface-variant) / <alpha-value>)',
          surfaceContainerLow: 'rgb(var(--md-sys-color-surface-container-low) / <alpha-value>)',
          surfaceContainer: 'rgb(var(--md-sys-color-surface-container) / <alpha-value>)',
          surfaceContainerHigh: 'rgb(var(--md-sys-color-surface-container-high) / <alpha-value>)',
          surfaceContainerHighest: 'rgb(var(--md-sys-color-surface-container-highest) / <alpha-value>)',
          inverseSurface: 'rgb(var(--md-sys-color-inverse-surface) / <alpha-value>)',
          inverseOnSurface: 'rgb(var(--md-sys-color-inverse-on-surface) / <alpha-value>)',
          outlineVariant: 'rgb(var(--md-sys-color-outline-variant) / <alpha-value>)',
        },
      },
      borderRadius: {
        'md-card': '32px',
        'md-modal': '36px',
      },
    },
  },
  plugins: [typography],
};