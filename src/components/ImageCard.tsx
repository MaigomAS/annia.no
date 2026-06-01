type ImageCardDensity = 'default' | 'compact'

export function ImageCard({
  image,
  title,
  eyebrow,
  density = 'default',
}: {
  image: string
  title: string
  eyebrow: string
  density?: ImageCardDensity
}) {
  const isCompact = density === 'compact'

  return (
    <figure className="overflow-hidden rounded-[2rem] border border-white/10 bg-slateNordic/20 shadow-panel">
      <img src={image} alt="" className={`${isCompact ? 'h-44 md:h-48' : 'h-72'} w-full object-cover opacity-85`} />
      <figcaption className={`border-t border-white/10 ${isCompact ? 'p-4' : 'p-5'}`}>
        <p className="text-xs uppercase tracking-[0.24em] text-auroraViolet">{eyebrow}</p>
        <p className={`${isCompact ? 'mt-1 text-sm leading-6 md:text-base' : 'mt-2'} font-semibold text-bone`}>
          {title}
        </p>
      </figcaption>
    </figure>
  )
}
