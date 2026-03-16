export default {
  content: [
    "./app/**/*.{ts,tsx}",
    "../../packages/ui/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)"],
        serif: ["var(--font-sora)"], // Change heading to serif to make it work as font-serif
      },
      fontSize: {
        'xs': ['12px', { lineHeight: '16px', letterSpacing: '0.2px' }],      // Body/XSmall
        'sm': ['14px', { lineHeight: '20px' }],                             // Body/Small, UI/Label
        'base': ['16px', { lineHeight: '24px' }],                           // Body/Default, UI/Button/Large
        'lg': ['18px', { lineHeight: '26px' }],                             // H5, Body/Large
        'xl': ['22px', { lineHeight: '30px', letterSpacing: '-0.005em' }],  // H4, H3/Mobile
        '2xl': ['28px', { lineHeight: '34px', letterSpacing: '-0.005em' }], // H2/Mobile
        '3xl': ['32px', { lineHeight: '40px', letterSpacing: '-0.01em' }],  // H3/Desktop
        '4xl': ['40px', { lineHeight: '46px', letterSpacing: '-0.01em' }],  // H1/Mobile
        '5xl': ['48px', { lineHeight: '54px', letterSpacing: '-0.015em' }], // H2/Desktop
        '6xl': ['72px', { lineHeight: '78px', letterSpacing: '-0.02em' }],  // H1/Desktop
        '7xl': ['96px', { lineHeight: '100px', letterSpacing: '-0.03em' }], // Display
      },
      fontWeight: {
        normal: '400',
        medium: '500', 
        semibold: '600',
        bold: '700',
      },
      letterSpacing: {
        tighter: '-0.03em',
        tight: '-0.02em',
        normal: '0',
        wide: '0.2px',
        wider: '0.4px',
        widest: '0.6px',
      }
    },
  },
};