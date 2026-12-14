/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Mevcut VELORA paleti (brand-identity/color-palette.md)
        ivory: '#F5F0E8',
        sand: '#D8C8B5',
        sage: '#8C9680',
        olive: '#454D3D',
        charcoal: '#252823',
        // Arayüz için ikincil metin tonu (Ivory üzerinde kontrast kodda hesaplanır)
        muted: '#5F605A',
      },
      fontFamily: {
        // Yazı tipi lisansı doğrulanana kadar paketlenmez; güvenli yedekler kullanılır.
        display: [
          '"Cormorant Garamond"',
          '"Cormorant"',
          'Georgia',
          '"Times New Roman"',
          'serif',
        ],
        sans: [
          'Manrope',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          '"Segoe UI"',
          'Roboto',
          '"Helvetica Neue"',
          'Arial',
          'sans-serif',
        ],
      },
      letterSpacing: {
        editorial: '0.18em',
        wider2: '0.26em',
      },
      maxWidth: {
        prose: '38rem',
      },
    },
  },
  plugins: [],
};
