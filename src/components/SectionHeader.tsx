const brandName = 'ANNiA'

type SectionHeaderDensity = 'default' | 'compact'

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  density = 'default',
}: {
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
  density?: SectionHeaderDensity
}) {
  const eyebrowCaseClass = eyebrow.includes(brandName) ? 'normal-case' : 'uppercase'
  const isCompact = density === 'compact'

  return (
    <div className={`${isCompact ? 'max-w-2xl' : 'max-w-3xl'} ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <p
        className={`${isCompact ? 'mb-3' : 'mb-4'} text-xs font-semibold ${eyebrowCaseClass} tracking-[0.32em] text-auroraViolet`}
      >
        {eyebrow}
      </p>
      <h2
        className={`${
          isCompact ? 'text-3xl md:text-4xl lg:text-[2.7rem]' : 'text-3xl md:text-5xl'
        } font-semibold leading-[1.05] tracking-[-0.04em] text-bone`}
      >
        {title}
      </h2>
      {description ? (
        <p className={`${isCompact ? 'mt-4 max-w-xl text-base leading-7' : 'mt-5 text-base leading-8 md:text-lg'} text-steel`}>
          {description}
        </p>
      ) : null}
    </div>
  )
}
