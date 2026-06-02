export function AnimatedAnniaLogo() {
  return (
    <span className="annia-brand-mark" aria-hidden="true">
      <span className="annia-brand-halo" />
      <svg className="annia-brand-glyph" viewBox="0 0 96 96" role="img">
        <defs>
          <linearGradient id="annia-glyph-gradient" x1="18" y1="12" x2="78" y2="84" gradientUnits="userSpaceOnUse">
            <stop stopColor="#6FD6FF" />
            <stop offset="0.52" stopColor="#F7F8FA" />
            <stop offset="1" stopColor="#B26CFF" />
          </linearGradient>
          <filter id="annia-glyph-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <circle className="annia-brand-orbit annia-brand-orbit-a" cx="48" cy="48" r="39" />
        <circle className="annia-brand-orbit annia-brand-orbit-b" cx="48" cy="48" r="27" />
        <circle className="annia-brand-core" cx="48" cy="48" r="22" />
        <g className="annia-brand-symbol" filter="url(#annia-glyph-glow)">
          <path className="annia-brand-axis" d="M48 14V82" />
          <path className="annia-brand-wing" d="M40 31L25 57L40 45Z" />
          <path className="annia-brand-wing" d="M56 31L71 57L56 45Z" />
          <path className="annia-brand-wing" d="M40 51L25 39L40 65Z" />
          <path className="annia-brand-wing" d="M56 51L71 39L56 65Z" />
          <path className="annia-brand-wing annia-brand-chevron" d="M44 43L39 48L44 53Z" />
          <path className="annia-brand-wing annia-brand-chevron" d="M52 43L57 48L52 53Z" />
        </g>
        <circle className="annia-brand-spark annia-brand-spark-a" cx="78" cy="35" r="2.1" />
        <circle className="annia-brand-spark annia-brand-spark-b" cx="21" cy="64" r="1.6" />
      </svg>
    </span>
  )
}
