import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type CTAButtonProps = {
  children: ReactNode
  to?: string
  variant?: 'primary' | 'secondary' | 'ghost'
}

export function CTAButton({ children, to = '/', variant = 'primary' }: CTAButtonProps) {
  const styles = {
    primary: 'border-auroraViolet/70 bg-aurora-action bg-[length:140%_140%] text-midnight shadow-aurora hover:border-arctic hover:bg-[position:100%_50%]',
    secondary: 'border-white/15 bg-white/8 text-bone hover:border-auroraViolet/50 hover:bg-slateNordic/35',
    ghost: 'border-transparent bg-transparent text-arctic hover:border-auroraViolet/40 hover:bg-auroraViolet/12',
  }

  return (
    <Link className={`group inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition ${styles[variant]}`} to={to}>
      {children}
      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
    </Link>
  )
}
