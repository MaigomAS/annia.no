/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#020B1F',
        fjord: '#061B3D',
        arctic: '#C8D9FF',
        cyanMist: '#9B7CFF',
        lichen: '#19B8A6',
        bone: '#F7FAFF',
        steel: '#AAB8D8',
      },
      fontFamily: {
        display: ['Inter', 'ui-sans-serif', 'system-ui'],
        body: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      boxShadow: {
        glow: '0 0 80px rgba(155, 124, 255, 0.22)',
        panel: '0 24px 80px rgba(0, 0, 0, 0.32)',
      },
      backgroundImage: {
        'radial-fjord': 'radial-gradient(circle at 20% 20%, rgba(155,124,255,.18), transparent 28%), radial-gradient(circle at 80% 0%, rgba(25,184,166,.14), transparent 24%), linear-gradient(135deg, #020B1F 0%, #061B3D 52%, #031129 100%)',
        grid: 'linear-gradient(rgba(200,217,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(200,217,255,.06) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
}
