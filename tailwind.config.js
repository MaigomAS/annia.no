/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#030914',
        fjord: '#0B2236',
        arctic: '#C7E6FF',
        cyanMist: '#5BA8F5',
        lichen: '#6F8FAF',
        bone: '#F7F8FA',
        steel: '#91A0B3',
        slateNordic: '#2E4A68',
        auroraViolet: '#B26CFF',
        auroraPink: '#D77BFF',
        auroraSky: '#6FD6FF',
        inkBlue: '#071525',
      },
      fontFamily: {
        display: ['Inter', 'ui-sans-serif', 'system-ui'],
        body: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      boxShadow: {
        glow: '0 0 80px rgba(91, 168, 245, 0.18)',
        aurora: '0 18px 52px rgba(178, 108, 255, 0.28)',
        panel: '0 24px 80px rgba(0, 0, 0, 0.34)',
      },
      backgroundImage: {
        'radial-fjord': 'radial-gradient(circle at 8% 6%, rgba(46,74,104,.48), transparent 30%), radial-gradient(circle at 78% 18%, rgba(178,108,255,.16), transparent 22%), radial-gradient(circle at 70% 72%, rgba(91,168,245,.14), transparent 27%), linear-gradient(135deg, #030914 0%, #071525 36%, #0B2236 72%, #111B2B 100%)',
        'aurora-action': 'linear-gradient(110deg, #6FD6FF 0%, #7195FF 44%, #B26CFF 72%, #D77BFF 100%)',
        'hero-wash': 'linear-gradient(135deg, rgba(247,248,250,.98) 0%, rgba(228,235,242,.95) 48%, rgba(199,230,255,.5) 100%)',
        'nordic-panel': 'linear-gradient(145deg, rgba(11,34,54,.94) 0%, rgba(46,74,104,.9) 56%, rgba(7,21,37,.96) 100%)',
        grid: 'linear-gradient(rgba(199,230,255,.055) 1px, transparent 1px), linear-gradient(90deg, rgba(199,230,255,.055) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
}
