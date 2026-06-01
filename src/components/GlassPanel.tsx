import type { ReactNode } from 'react'

export function GlassPanel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-[2rem] border border-white/12 bg-white/[0.07] shadow-panel backdrop-blur-xl ring-1 ring-slateNordic/20 ${className}`}>{children}</div>
}
