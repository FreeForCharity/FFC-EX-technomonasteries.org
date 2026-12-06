// Self-hosted fonts. Every family is loaded with next/font/local from woff2
// files committed under src/fonts/, so `next build` never contacts Google.
// The Google Fonts loader (next/font/google) downloads from
// fonts.googleapis.com at build time, and a slow or failed fetch broke CI,
// Lighthouse and the Pages deploy (FreeForCharity/FFC-IN-Footer_Only_Template#163).
// __tests__/lib/fonts.test.ts fails if that loader comes back.
//
// Files are the @fontsource 5.3.0 builds, each family with its SIL Open Font
// License in src/fonts/<family>/LICENSE. A family with a variable build loads
// ONE `<family>-<subset>-wght-<style>.woff2` covering a weight range (the same
// single file the Google loader served); the others load one file per weight.
// Export names, CSS variable names, weights and preload settings are the same
// as the Google version, so no page or style edits are needed.
//
// next/font/local requires literal options at module scope, which is why each
// family is spelled out rather than built by a helper.
import localFont from 'next/font/local'

// Metamorphous: main title "TECHNO MONASTERIES".
export const metamorphous = localFont({
  src: [
    {
      path: '../fonts/metamorphous/metamorphous-latin-400-normal.woff2',
      weight: '400',
      style: 'normal',
    },
  ],
  display: 'swap',
  variable: '--font-metamorphous',
  fallback: ['Georgia', 'Times New Roman', 'serif'],
  adjustFontFallback: 'Times New Roman',
})

// Nova Flat: page titles.
export const novaFlat = localFont({
  src: [
    { path: '../fonts/nova-flat/nova-flat-latin-400-normal.woff2', weight: '400', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-nova-flat',
  fallback: ['Helvetica Neue', 'Arial', 'sans-serif'],
  adjustFontFallback: 'Arial',
})

// Modern Antiqua: was loaded inline in src/app/layout.tsx; moved here with the others.
export const modernAntiqua = localFont({
  src: [
    {
      path: '../fonts/modern-antiqua/modern-antiqua-latin-400-normal.woff2',
      weight: '400',
      style: 'normal',
    },
  ],
  display: 'swap',
  variable: '--font-modern-antiqua',
  fallback: ['Georgia', 'Times New Roman', 'serif'],
  adjustFontFallback: 'Times New Roman',
})
