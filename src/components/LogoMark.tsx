type LogoMarkProps = {
  className?: string
}

export function LogoMark({ className = '' }: LogoMarkProps) {
  return (
    <span className={`annia-logo-mark ${className}`} aria-hidden="true">
      <span className="annia-logo-mark__core">A</span>
    </span>
  )
}
