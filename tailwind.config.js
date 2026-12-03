/**
 * Design tokens. Loaded by src/styles/global.css.
 *
 * Spacing keys are pixel values: `p-24` is 24px, not Tailwind's usual 96px.
 * Responsive font sizes read CSS variables defined in src/styles/global.css.
 *
 * @type {import('tailwindcss').Config}
 */
export default {
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      cream: { DEFAULT: '#F5F2EC', dark: '#EBE6DC' },
      charcoal: '#1A1A1A',
      // `small` shades are for text under 24px, where the main shades miss WCAG AA contrast on cream.
      terracotta: { DEFAULT: '#B8623A', small: '#A85832' },
      taupe: { DEFAULT: '#8B7355', small: '#806A4E' },
    },
    fontFamily: {
      serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      sans: ['Inter', 'system-ui', 'sans-serif'],
    },
    fontSize: {
      display: ['var(--size-display)', 'var(--leading-display)'],
      h1: ['var(--size-h1)', 'var(--leading-h1)'],
      h2: ['var(--size-h2)', 'var(--leading-h2)'],
      h3: ['24px', '32px'],
      pullquote: ['48px', '56px'],
      'body-lg': ['var(--size-body-lg)', '32px'],
      body: ['16px', '26px'],
      small: ['14px', '22px'],
      micro: ['12px', '18px'],
    },
    spacing: {
      0: '0px',
      4: '4px',
      8: '8px',
      16: '16px',
      24: '24px',
      32: '32px',
      48: '48px',
      64: '64px',
      96: '96px',
      128: '128px',
      160: '160px',
    },
    extend: {
      letterSpacing: { caps: '0.15em' },
      maxWidth: { content: '1280px', prose: '720px' },
    },
  },
};
