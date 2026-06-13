/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,html}'],
  theme: {
    // 8px base spacing system (overrides default scale)
    spacing: {
      0: '0px',
      0.5: '4px',
      1: '8px',
      2: '16px',
      3: '24px',
      4: '32px',
      5: '40px',
      6: '48px',
      7: '56px',
      8: '64px',
      9: '72px',
      10: '80px',
      11: '88px',
      12: '96px',
      14: '112px',
      16: '128px',
      20: '160px',
      24: '192px',
      32: '256px',
      px: '1px',
    },
    extend: {
      colors: {
        // SENYARA palette — DESIGN.md ONLY
        'warm-stone': '#F3EFE8',
        'soft-black': '#232220',
        'bronze': '#B08A5A',
        'bronze-hover': '#9A774A',
        'forest-deep': '#1F3A2E',
        'emerald-cta': '#1F9D6E',
        'emerald-hover': '#178A5E',
        'steel-blue': '#3A5A78',
        'ivory': '#FFFFFF',
        'mist-gray': '#E9E4DC',
        'soft-sand': '#F7F4EE',
        'ink-black': '#11100F',
      },
      fontFamily: {
        sans: [
          '"Zalando Sans Expanded"',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'sans-serif',
        ],
        serif: ['ui-serif', 'Georgia', '"Times New Roman"', 'serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      fontSize: {
        // Hierarchy from DESIGN.md
        display: ['48px', { lineHeight: '60px', letterSpacing: '0px', fontWeight: '700' }],
        h1: ['36px', { lineHeight: '48px', letterSpacing: '0px', fontWeight: '600' }],
        h2: ['28px', { lineHeight: '36px', letterSpacing: '0px', fontWeight: '600' }],
        h3: ['20.8px', { lineHeight: '31.2px', letterSpacing: '0px', fontWeight: '500' }],
        'body-lg': ['16px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '600' }],
        body: ['14.4px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '400' }],
        'body-sm': ['13.6px', { lineHeight: '20.4px', letterSpacing: '0px', fontWeight: '500' }],
        caption: ['12px', { lineHeight: '16px', letterSpacing: '0px', fontWeight: '400' }],
        code: ['14px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '400' }],
      },
      borderRadius: {
        pill: '24px',
      },
      boxShadow: {
        card: '0 2px 6px rgba(0, 0, 0, 0.06)',
        cta: '0 4px 12px rgba(31, 157, 110, 0.3)',
        'cta-hover': '0 6px 16px rgba(31, 157, 110, 0.4)',
        soft: '0 8px 24px rgba(35, 34, 32, 0.08)',
      },
      maxWidth: {
        container: '1200px',
      },
    },
  },
  plugins: [],
}