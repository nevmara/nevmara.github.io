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
          secondary: 'rgb(var(--md-sys-color-secondary) / <alpha-value>)',
          onSecondary: 'rgb(var(--md-sys-color-on-secondary) / <alpha-value>)',
          secondaryContainer: 'rgb(var(--md-sys-color-secondary-container) / <alpha-value>)',
          onSecondaryContainer: 'rgb(var(--md-sys-color-on-secondary-container) / <alpha-value>)',
          tertiary: 'rgb(var(--md-sys-color-tertiary) / <alpha-value>)',
          onTertiary: 'rgb(var(--md-sys-color-on-tertiary) / <alpha-value>)',
          tertiaryContainer: 'rgb(var(--md-sys-color-tertiary-container) / <alpha-value>)',
          onTertiaryContainer: 'rgb(var(--md-sys-color-on-tertiary-container) / <alpha-value>)',
          surface: 'rgb(var(--md-sys-color-surface) / <alpha-value>)',
          onSurface: 'rgb(var(--md-sys-color-on-surface) / <alpha-value>)',
          surfaceVariant: 'rgb(var(--md-sys-color-surface-variant) / <alpha-value>)',
          onSurfaceVariant: 'rgb(var(--md-sys-color-on-surface-variant) / <alpha-value>)',
          surfaceContainerLowest: 'rgb(var(--md-sys-color-surface-container-lowest) / <alpha-value>)',
          surfaceContainerLow: 'rgb(var(--md-sys-color-surface-container-low) / <alpha-value>)',
          surfaceContainer: 'rgb(var(--md-sys-color-surface-container) / <alpha-value>)',
          surfaceContainerHigh: 'rgb(var(--md-sys-color-surface-container-high) / <alpha-value>)',
          surfaceContainerHighest: 'rgb(var(--md-sys-color-surface-container-highest) / <alpha-value>)',
          inverseSurface: 'rgb(var(--md-sys-color-inverse-surface) / <alpha-value>)',
          inverseOnSurface: 'rgb(var(--md-sys-color-inverse-on-surface) / <alpha-value>)',
          inversePrimary: 'rgb(var(--md-sys-color-inverse-primary) / <alpha-value>)',
          outline: 'rgb(var(--md-sys-color-outline) / <alpha-value>)',
          outlineVariant: 'rgb(var(--md-sys-color-outline-variant) / <alpha-value>)',
        },
      },
      borderRadius: {
        'md-card': '32px',
        'md-modal': '36px',
      },
      animation: {
        'spring-up': 'springUp 1s cubic-bezier(0.175, 0.885, 0.32, 1.1) forwards',
      },
      keyframes: {
        springUp: {
          '0%': { opacity: 0, transform: 'translateY(40px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [typography],
};
