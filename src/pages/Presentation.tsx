import { useState } from 'react'
import { ArrowLeft, ArrowRight, Boxes, Building2, CheckCircle2, Factory, Fish, GraduationCap, Hammer, Handshake, Landmark, Mountain, Network, PackageCheck, Recycle, ShieldCheck, TimerReset, Users, Waves, Zap, type LucideIcon } from 'lucide-react'
import { CTAButton } from '../components/CTAButton'
import { GlassPanel } from '../components/GlassPanel'
import { useI18n } from '../i18n/I18nProvider'
import type { LocalizedString } from '../i18n/translations'

type Card = {
  title: LocalizedString
  description: LocalizedString
  icon: LucideIcon
}

const copy = {
  controls: {
    eyebrow: { es: 'Presentación ejecutiva', en: 'Executive presentation' },
    previous: { es: 'Anterior', en: 'Previous' },
    next: { es: 'Siguiente', en: 'Next' },
    finish: { es: 'Contactar', en: 'Contact' },
    progress: { es: 'Diapositiva', en: 'Slide' },
  },
  slides: [
    {
      eyebrow: { es: '01 / Qué es ANNiA', en: '01 / What ANNiA is' },
      title: { es: 'Una capa operativa para pasar de intención a ejecución.', en: 'An operating layer to move from intent to execution.' },
      description: {
        es: 'ANNiA conecta demanda real, capacidades, instituciones, talento y capital para convertir retos complejos en pilotos, evidencia y decisiones.',
        en: 'ANNiA connects real demand, capabilities, institutions, talent and capital to turn complex challenges into pilots, evidence and decisions.',
      },
      insight: { es: 'No otro comité. No otro clúster. No otro manual.', en: 'Not another committee. Not another cluster. Not another manual.' },
    },
    {
      eyebrow: { es: '02 / Cómo se usa', en: '02 / How to use it' },
      title: { es: 'Cuatro entradas concretas para activar ANNiA.', en: 'Four concrete entry points to activate ANNiA.' },
      description: {
        es: 'Un directivo no necesita comprar una visión abstracta: puede iniciar con un sprint, una validación, un mapa de capacidades o una sala de evidencia.',
        en: 'An executive does not need to buy an abstract vision: they can start with a sprint, validation, capability map or evidence room.',
      },
      insight: { es: 'Reto → capacidades → validación → evidencia → decisión.', en: 'Challenge → capabilities → validation → evidence → decision.' },
    },
    {
      eyebrow: { es: '03 / Ejemplo automotriz', en: '03 / Automotive example' },
      title: { es: 'De sostenibilidad declarativa a proveeduría sostenible.', en: 'From declarative sustainability to sustainable supply.' },
      description: {
        es: 'ANNiA ayuda a empresas ancla, OEMs, Tier 1 e instituciones a desarrollar proveedores, validar soluciones y activar pilotos que puedan convertirse en compras, inversión o capacidades industriales.',
        en: 'ANNiA helps anchor companies, OEMs, Tier 1 suppliers and institutions develop suppliers, validate solutions and activate pilots that can become procurement, investment or industrial capabilities.',
      },
      insight: { es: 'La pregunta clave: ¿qué capacidad debe validarse para que la cadena compre, invierta o escale?', en: 'The key question: what capability must be validated so the chain can procure, invest or scale?' },
    },
    {
      eyebrow: { es: '04 / Valor público-privado', en: '04 / Public-private value' },
      title: { es: 'ANNiA sirve a industria y a gobiernos híbridos.', en: 'ANNiA serves industry and hybrid governments.' },
      description: {
        es: 'Para empresas reduce fricción, riesgo y tiempo de validación. Para gobiernos e instituciones convierte política industrial y sostenibilidad en pilotos, proveedores y evidencia territorial.',
        en: 'For companies, it reduces friction, risk and validation time. For governments and institutions, it turns industrial policy and sustainability into pilots, suppliers and territorial evidence.',
      },
      insight: { es: 'Una misma ruta puede servir a compras, inversión, desarrollo económico y legitimidad territorial.', en: 'One pathway can serve procurement, investment, economic development and territorial legitimacy.' },
    },
    {
      eyebrow: { es: '05 / Invitación', en: '05 / Invitation' },
      title: { es: 'Si tu industria trabaja fragmentada, ANNiA puede encajar.', en: 'If your industry works in fragments, ANNiA can fit.' },
      description: {
        es: 'Automotriz es solo el ejemplo. El modelo también aplica a minería, acuicultura, alimentos, energía, construcción, ciudades, circularidad, talento y territorios productivos.',
        en: 'Automotive is only the example. The model also applies to mining, aquaculture, food, energy, construction, cities, circularity, talent and productive territories.',
      },
      insight: { es: 'Empecemos con una conversación: sprint, validación, mapa de capacidades o piloto de co-desarrollo.', en: 'Start with one conversation: sprint, validation, capability map or co-development pilot.' },
    },
  ],
}

const entryPoints: Card[] = [
  { title: { es: 'Sprint', en: 'Sprint' }, description: { es: '90 días para mapear, diagnosticar y activar proveedores.', en: '90 days to map, diagnose and activate suppliers.' }, icon: TimerReset },
  { title: { es: 'Validación', en: 'Validation' }, description: { es: 'Probar si una solución encaja en una cadena real.', en: 'Test whether a solution fits a real chain.' }, icon: CheckCircle2 },
  { title: { es: 'Mapa', en: 'Map' }, description: { es: 'Identificar capacidades, brechas y aliados.', en: 'Identify capabilities, gaps and partners.' }, icon: Network },
  { title: { es: 'Evidencia', en: 'Evidence' }, description: { es: 'Convertir sostenibilidad en datos útiles para decidir.', en: 'Turn sustainability into useful decision evidence.' }, icon: PackageCheck },
]

const automotiveCards: Card[] = [
  { title: { es: 'Tier 2/Tier 3', en: 'Tier 2/Tier 3' }, description: { es: 'Desarrollar proveedores locales con calidad, costo y trazabilidad.', en: 'Develop local suppliers with quality, cost and traceability.' }, icon: Factory },
  { title: { es: 'Soluciones', en: 'Solutions' }, description: { es: 'Validar tecnología, componente o servicio ante una demanda real.', en: 'Validate technology, component or service against real demand.' }, icon: ShieldCheck },
  { title: { es: 'Líneas sostenibles', en: 'Sustainable lines' }, description: { es: 'Co-crear materiales, componentes o servicios comprables.', en: 'Co-create purchasable materials, components or services.' }, icon: Boxes },
]

const valueCards: Card[] = [
  { title: { es: 'Para industria', en: 'For industry' }, description: { es: 'Reduce riesgo de proveedores, acelera pilotos y aterriza sostenibilidad en compras.', en: 'Reduces supplier risk, accelerates pilots and lands sustainability in procurement.' }, icon: Building2 },
  { title: { es: 'Para gobierno', en: 'For government' }, description: { es: 'Convierte agenda pública en capacidades, evidencia, inversión y desarrollo territorial.', en: 'Turns public agenda into capabilities, evidence, investment and territorial development.' }, icon: Landmark },
  { title: { es: 'Para ecosistemas híbridos', en: 'For hybrid ecosystems' }, description: { es: 'Alinea empresas, instituciones, talento y capital sin forzar un clúster nuevo.', en: 'Aligns companies, institutions, talent and capital without forcing a new cluster.' }, icon: Handshake },
]

const sectorCards: Card[] = [
  { title: { es: 'Minería', en: 'Mining' }, description: { es: 'Agua, energía y proveeduría local.', en: 'Water, energy and local supply.' }, icon: Mountain },
  { title: { es: 'Acuicultura', en: 'Aquaculture' }, description: { es: 'Trazabilidad, residuos y mercado.', en: 'Traceability, waste and market.' }, icon: Fish },
  { title: { es: 'Energía', en: 'Energy' }, description: { es: 'Eficiencia y descarbonización.', en: 'Efficiency and decarbonization.' }, icon: Zap },
  { title: { es: 'Construcción', en: 'Construction' }, description: { es: 'Materiales y circularidad.', en: 'Materials and circularity.' }, icon: Hammer },
  { title: { es: 'Ciudades', en: 'Cities' }, description: { es: 'Movilidad, residuos y datos.', en: 'Mobility, waste and data.' }, icon: Waves },
  { title: { es: 'Talento', en: 'Talent' }, description: { es: 'Retos aplicados y empleabilidad.', en: 'Applied challenges and employability.' }, icon: GraduationCap },
  { title: { es: 'Circularidad', en: 'Circularity' }, description: { es: 'Residuos como insumos.', en: 'Waste as inputs.' }, icon: Recycle },
  { title: { es: 'Territorios', en: 'Territories' }, description: { es: 'Capital, empresas y comunidades.', en: 'Capital, companies and communities.' }, icon: Users },
]

function MiniCard({ card }: { card: Card }) {
  const { t } = useI18n()
  const Icon = card.icon

  return (
    <article className="group rounded-[1.25rem] border border-white/10 bg-white/[0.045] p-4 transition duration-300 hover:-translate-y-1 hover:border-auroraViolet/50 hover:bg-auroraViolet/10">
      <Icon className="h-6 w-6 text-cyanMist transition group-hover:text-auroraViolet" />
      <h3 className="mt-4 text-base font-semibold text-bone">{t(card.title)}</h3>
      <p className="mt-2 text-sm leading-6 text-steel">{t(card.description)}</p>
    </article>
  )
}

function SlideVisual({ index }: { index: number }) {
  const { locale } = useI18n()

  if (index === 0) {
    const nodes = locale === 'es' ? ['Demanda real', 'Capacidades', 'Talento', 'Capital', 'Pilotos'] : ['Real demand', 'Capabilities', 'Talent', 'Capital', 'Pilots']
    return (
      <div className="relative min-h-[24rem] overflow-hidden rounded-[2rem] border border-white/10 bg-midnight/45 p-6">
        <div className="absolute inset-0 bg-grid bg-[length:26px_26px] opacity-20" />
        <div className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-auroraViolet/45 bg-auroraViolet/15 shadow-aurora" />
        <div className="relative z-10 grid h-full place-items-center">
          <div className="rounded-[1.4rem] border border-cyanMist/35 bg-fjord/80 px-7 py-5 text-center shadow-aurora">
            <Network className="mx-auto h-8 w-8 text-cyanMist" />
            <p className="mt-3 text-2xl font-semibold text-bone">ANNiA</p>
            <p className="mt-1 text-xs font-bold uppercase tracking-[0.24em] text-auroraViolet">Operating layer</p>
          </div>
        </div>
        {nodes.map((node, nodeIndex) => (
          <div key={node} className={`absolute rounded-full border border-white/10 bg-white/[0.07] px-4 py-2 text-xs font-semibold text-arctic ${['left-6 top-8', 'right-6 top-12', 'left-10 bottom-12', 'right-8 bottom-14', 'left-1/2 top-8 -translate-x-1/2'][nodeIndex]}`}>
            {node}
          </div>
        ))}
      </div>
    )
  }

  const datasets = [entryPoints, automotiveCards, valueCards, sectorCards]
  const grid = index === 4 ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'
  return <div className={`grid gap-4 ${grid}`}>{datasets[index - 1].map((card) => <MiniCard key={locale === 'es' ? card.title.es : card.title.en} card={card} />)}</div>
}

export function Presentation() {
  const { locale, t } = useI18n()
  const [active, setActive] = useState(0)
  const slide = copy.slides[active]
  const isLast = active === copy.slides.length - 1
  const progress = `${active + 1}/${copy.slides.length}`

  const goNext = () => setActive((current) => Math.min(current + 1, copy.slides.length - 1))
  const goPrevious = () => setActive((current) => Math.max(current - 1, 0))

  return (
    <section className="relative min-h-[calc(100vh-5rem)] overflow-hidden px-5 py-8 lg:px-8 lg:py-12">
      <div className="absolute inset-0 bg-grid bg-[length:34px_34px] opacity-20" />
      <div className="absolute left-1/2 top-20 h-96 w-96 -translate-x-1/2 rounded-full bg-auroraViolet/20 blur-3xl" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-6">
        <div className="flex flex-col gap-4 border-b border-white/10 pb-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.42em] text-auroraViolet">{t(copy.controls.eyebrow)}</p>
            <p className="mt-2 text-sm font-semibold text-steel">{t(copy.controls.progress)} {progress}</p>
          </div>
          <div className="flex gap-2">
            {copy.slides.map((item, index) => (
              <button
                key={t(item.eyebrow)}
                type="button"
                aria-label={`${t(copy.controls.progress)} ${index + 1}`}
                onClick={() => setActive(index)}
                className={`h-2.5 rounded-full transition-all ${active === index ? 'w-10 bg-auroraViolet shadow-aurora' : 'w-2.5 bg-white/20 hover:bg-cyanMist/70'}`}
              />
            ))}
          </div>
        </div>

        <GlassPanel className="relative overflow-hidden p-6 md:p-8 lg:p-10">
          <div className="absolute inset-0 bg-grid bg-[length:28px_28px] opacity-15" />
          <div className="relative grid min-h-[34rem] gap-8 lg:grid-cols-[.92fr_1.08fr] lg:items-center">
            <div className="flex h-full flex-col justify-between gap-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.34em] text-cyanMist">{t(slide.eyebrow)}</p>
                <h1 className="mt-5 text-4xl font-semibold tracking-[-0.05em] text-bone md:text-6xl">{t(slide.title)}</h1>
                <p className="mt-6 max-w-3xl text-base leading-8 text-steel md:text-lg">{t(slide.description)}</p>
                <div className="mt-7 rounded-[1.35rem] border border-auroraViolet/35 bg-auroraViolet/10 p-5 text-base font-semibold leading-8 text-arctic">
                  {t(slide.insight)}
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={goPrevious}
                  disabled={active === 0}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/8 px-5 py-3 text-sm font-semibold text-bone transition hover:border-auroraViolet/50 hover:bg-slateNordic/35 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ArrowLeft className="h-4 w-4" />
                  {t(copy.controls.previous)}
                </button>
                {isLast ? (
                  <CTAButton to="/contact">{t(copy.controls.finish)}</CTAButton>
                ) : (
                  <button
                    type="button"
                    onClick={goNext}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-auroraViolet/70 bg-aurora-action bg-[length:140%_140%] px-5 py-3 text-sm font-semibold text-midnight shadow-aurora transition hover:border-arctic hover:bg-[position:100%_50%]"
                  >
                    {t(copy.controls.next)}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            <SlideVisual index={active} />
          </div>
        </GlassPanel>

        <div className="flex flex-wrap justify-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-steel">
          {(locale === 'es'
            ? ['Qué somos', 'Cómo usarlo', 'Automotriz', 'Industria + gobierno', 'Otras industrias']
            : ['What we are', 'How to use it', 'Automotive', 'Industry + government', 'Other industries']
          ).map((label, index) => (
            <button key={label} type="button" onClick={() => setActive(index)} className={`rounded-full border px-3 py-2 transition ${active === index ? 'border-cyanMist/45 bg-cyanMist/10 text-cyanMist' : 'border-white/10 bg-white/[0.03] hover:border-auroraViolet/40 hover:text-bone'}`}>
              {label}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
