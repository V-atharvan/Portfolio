/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        portfolio: {
          bg: '#F7F7F2',               // Primary background
          surface: '#E9EEE7',          // Secondary surface
          'surface-subtle': '#FAF9F5', // Soft editorial paper tint
          'surface-muted': '#F0F1EC',  // Muted surface
          forest: '#263B32',           // Primary accent
          'forest-hover': '#1B2B24',   // Primary accent hover
          sage: '#8A9B83',             // Supporting muted accent
          'sage-light': '#E9EEE7',     // Secondary surface alias
          'sage-hover': '#788972',     // Supporting hover
          charcoal: '#303632',         // Main text
          muted: '#737A75',            // Secondary text
          border: '#E5E7E2',           // Borders
          'border-dark': '#CFD3C9',    // Subtle darker border
        }
      },
      fontFamily: {
        sans: ['"Alegreya Sans"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        serif: ['"Alegreya Sans"', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      maxWidth: {
        'container': '1000px',
      },
      screens: {
        'xs': '375px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1440px',
      },
      boxShadow: {
        'subtle': '0 1px 2px 0 rgba(38, 59, 50, 0.03)',
        'card': '0 2px 8px -2px rgba(38, 59, 50, 0.04)',
        'card-hover': '0 4px 12px -2px rgba(38, 59, 50, 0.06)',
      }
    },
  },
  plugins: [],
}
