/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: 'rgb(var(--bg) / <alpha-value>)',
          950: 'rgb(var(--bg-deep) / <alpha-value>)',
          900: 'rgb(var(--bg) / <alpha-value>)',
          850: 'rgb(var(--bg-alt) / <alpha-value>)',
          800: 'rgb(var(--surface) / <alpha-value>)',
          700: 'rgb(var(--surface-soft) / <alpha-value>)',
        },
        bone: {
          DEFAULT: 'rgb(var(--ink) / <alpha-value>)',
          muted: 'rgb(var(--ink-muted) / <alpha-value>)',
          subtle: 'rgb(var(--ink-subtle) / <alpha-value>)',
        },
        emeraldSignal: {
          DEFAULT: 'rgb(var(--accent) / <alpha-value>)',
          dim: 'rgb(var(--accent-bright) / <alpha-value>)',
        },
        brass: {
          DEFAULT: 'rgb(var(--brass) / <alpha-value>)',
          muted: 'rgb(var(--brass) / 0.8)',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderColor: {
        hairline: 'var(--hairline)',
        hairlineStrong: 'var(--hairline-strong)',
      },
      boxShadow: {
        editorial: 'var(--shadow-editorial)',
        console: 'var(--shadow-console)',
      },
    },
  },
  plugins: [],
};
