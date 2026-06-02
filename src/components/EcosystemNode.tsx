import type { CSSProperties } from 'react'
import type { EcosystemNodeData } from '../data/ecosystem'

type NodePositionStyle = CSSProperties & {
  '--node-x': string
  '--node-y': string
}

export function EcosystemNode({ node }: { node: EcosystemNodeData }) {
  const Icon = node.icon
  const positionStyle: NodePositionStyle = {
    '--node-x': node.x,
    '--node-y': node.y,
  }

  return (
    <div
      className="relative z-20 w-full rounded-2xl border border-white/10 bg-midnight/70 p-4 backdrop-blur-xl lg:absolute lg:left-[var(--node-x)] lg:top-[var(--node-y)] lg:max-w-[13rem] lg:-translate-x-1/2 lg:-translate-y-1/2"
      style={positionStyle}
    >
      <div className="mb-3 flex items-center gap-2 text-auroraViolet">
        <Icon className="h-4 w-4 shrink-0" />
        <span className="font-semibold text-bone">{node.label}</span>
      </div>
      <p className="text-xs leading-5 text-steel">{node.description}</p>
    </div>
  )
}
