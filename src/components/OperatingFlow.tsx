import { motion } from 'framer-motion'
import { GlassPanel } from './GlassPanel'

type OperatingFlowProps = {
  steps: string[]
}

export function OperatingFlow({ steps }: OperatingFlowProps) {
  return (
    <GlassPanel className="relative mt-8 overflow-hidden p-5 md:p-6">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_8%,rgba(91,168,245,0.13),transparent_28%),radial-gradient(circle_at_86%_18%,rgba(178,108,255,0.12),transparent_26%)]" aria-hidden="true" />
      <motion.div
        className="relative"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="relative py-2 md:py-8">
          <div className="absolute left-6 top-6 h-[calc(100%-3rem)] w-px bg-gradient-to-b from-cyanMist/20 via-auroraViolet/30 to-cyanMist/20 md:left-10 md:right-10 md:top-1/2 md:h-px md:w-auto md:-translate-y-1/2 md:bg-gradient-to-r" aria-hidden="true">
            <div className="annia-flow-pulse-y absolute left-1/2 top-0 h-16 w-16 -translate-x-1/2 rounded-full bg-cyanMist/15 blur-xl md:hidden" />
            <div className="annia-flow-pulse-x absolute left-0 top-1/2 hidden h-20 w-20 -translate-y-1/2 rounded-full bg-cyanMist/15 blur-xl md:block" />
            <div className="annia-flow-signal-y absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-auroraSky shadow-[0_0_28px_rgba(111,214,255,0.65)] md:hidden" />
            <div className="annia-flow-signal-x absolute left-0 top-1/2 hidden h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-auroraSky shadow-[0_0_28px_rgba(111,214,255,0.65)] md:block" />
          </div>

          <ol className="relative grid gap-4 md:grid-cols-5 md:gap-3 lg:gap-4">
            {steps.map((step, index) => (
              <motion.li
                key={step}
                className="group relative flex items-center gap-4 rounded-2xl border border-white/10 bg-midnight/45 p-4 shadow-panel backdrop-blur-xl transition duration-300 hover:border-auroraViolet/35 hover:bg-white/[0.08] md:min-h-36 md:flex-col md:items-start md:justify-between"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-cyanMist/35 to-transparent opacity-0 transition group-hover:opacity-100" aria-hidden="true" />
                <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cyanMist/25 bg-fjord/80 text-sm font-semibold text-arctic shadow-[0_0_36px_rgba(91,168,245,0.13)] md:h-12 md:w-12">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="relative z-10 text-sm font-semibold leading-6 text-bone md:text-base">{step}</span>
              </motion.li>
            ))}
          </ol>
        </div>
      </motion.div>
    </GlassPanel>
  )
}
