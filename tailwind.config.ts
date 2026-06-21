import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx,mdx}', './components/**/*.{ts,tsx}', './content/**/*.mdx'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Aurora glass — dark-first palette
        base: '#08081a',
        'base-soft': '#0c0c24',
        'base-elevated': '#11112e',
        ink: '#ECECFF',
        muted: '#A6A6CE',
        faint: '#6B6B92',
        line: 'rgba(255, 255, 255, 0.08)',
        'line-strong': 'rgba(255, 255, 255, 0.14)',
        accent: '#8B5CF6', // violet
        'accent-soft': '#A78BFA',
        'accent-2': '#22D3EE', // cyan
        'accent-3': '#E879F9', // fuchsia
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(139, 92, 246, 0.25), 0 18px 50px -20px rgba(139, 92, 246, 0.5)',
        'glow-cyan': '0 0 0 1px rgba(34, 211, 238, 0.25), 0 18px 50px -20px rgba(34, 211, 238, 0.45)',
        glass: '0 24px 60px -28px rgba(0, 0, 0, 0.8)',
      },
      keyframes: {
        'aurora-float': {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(6%, -8%) scale(1.12)' },
          '66%': { transform: 'translate(-7%, 6%) scale(0.92)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        'float-soft': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        blink: 'blink 1s steps(2, start) infinite',
        marquee: 'marquee 32s linear infinite',
        'float-soft': 'float-soft 6s ease-in-out infinite',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}

export default config
