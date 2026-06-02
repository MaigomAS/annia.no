import type { ComponentPropsWithoutRef, ReactNode } from 'react'

type GlassPanelProps = ComponentPropsWithoutRef<'div'> & {
  children: ReactNode
}

export function GlassPanel({ children, className = '', ...props }: GlassPanelProps) {
  return (
    <div
      className={`rounded-[2rem] border border-white/12 bg-white/[0.07] shadow-panel backdrop-blur-xl ring-1 ring-slateNordic/20 ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
