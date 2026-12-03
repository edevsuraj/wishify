/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FBF7F0',
        paper: '#FFFDF9',
        ink: '#241C18',
        cocoa: '#5C4A40',
        taupe: '#7A6559',
        coral: {
          DEFAULT: '#E8607A',
          light: '#F6A6B2',
          deep: '#C94261',
        },
        gold: {
          DEFAULT: '#C99A3F',
          light: '#EBCB8B',
          deep: '#9C7423',
        },
        plum: '#4B2142',
        sage: '#7E9A83',
      },
      fontFamily: {
        // UI / body — clean geometric sans, great screen readability
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        // Display / headings — editorial high-contrast serif, elegant & celebratory
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        elegant: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        literary: ['Lora', 'Georgia', 'serif'],
        card: ['"DM Serif Display"', 'Georgia', 'serif'],
        label: ['"Libre Baskerville"', 'Georgia', 'serif'],
        // Handwritten / card script
        script: ['Caveat', 'cursive'],
        // Formal calligraphy script — romantic, invitations
        fancy: ['"Great Vibes"', 'Caveat', 'cursive'],
        romantic: ['"Great Vibes"', 'Caveat', 'cursive'],
        signature: ['Allura', 'cursive'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(36,28,24,0.04), 0 12px 32px -12px rgba(36,28,24,0.16)',
        lift: '0 2px 4px rgba(36,28,24,0.05), 0 28px 60px -24px rgba(36,28,24,0.28)',
        glow: '0 0 0 1px rgba(232,96,122,0.18), 0 24px 60px -20px rgba(232,96,122,0.45)',
        inner: 'inset 0 1px 0 rgba(255,255,255,0.6)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem',
      },
    },
  },
  plugins: [],
}
