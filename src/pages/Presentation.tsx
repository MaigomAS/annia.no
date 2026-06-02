import { useRef, useState, type TouchEvent } from 'react'
import { ArrowLeft, ArrowRight, Boxes, Building2, CheckCircle2, Factory, Fish, Gauge, Hammer, Handshake, Landmark, Map, Mountain, Network, PackageCheck, Route, ShieldCheck, Target, TimerReset, Users, Zap, type LucideIcon } from 'lucide-react'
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
    finish: { es: 'Empezar conversación', en: 'Start the conversation' },
    progress: { es: 'Diapositiva', en: 'Slide' },
    navigationHint: { es: 'Desliza horizontalmente o usa Siguiente / Anterior', en: 'Swipe horizontally or use Next / Previous' },
    readingCue: { es: 'Idea clave para leer primero', en: 'Key idea to read first' },
  },
  slides: [
    {
      eyebrow: { es: '01 / Por qué existe', en: '01 / Why it exists' },
      title: { es: 'El problema no es falta de actores. Es falta de ejecución coordinada.', en: 'The problem is not lack of actors. It is lack of coordinated execution.' },
      description: {
        es: 'Empresas, gobiernos, universidades, proveedores, talento y capital suelen trabajar separados. ANNiA existe para ordenar esa energía alrededor de retos reales y convertirla en pilotos con evidencia.',
        en: 'Companies, governments, universities, suppliers, talent and capital often work separately. ANNiA exists to organize that energy around real challenges and turn it into evidence-based pilots.',
      },
      insight: { es: 'No vendemos otra conversación: diseñamos la ruta para empezar a trabajar juntos.', en: 'We do not sell another conversation: we design the pathway to start working together.' },
    },
    {
      eyebrow: { es: '02 / Core de ANNiA', en: '02 / ANNiA core' },
      title: { es: 'ANNiA es una capa de activación entre demanda real y ecosistema.', en: 'ANNiA is an activation layer between real demand and ecosystem.' },
      description: {
        es: 'Tomamos una necesidad concreta, encontramos capacidades, armamos una colaboración mínima viable y la llevamos a decisión: compra, inversión, alianza, escalamiento o rediseño.',
        en: 'We take a concrete need, find capabilities, assemble a minimum viable collaboration and move it toward a decision: procurement, investment, partnership, scaling or redesign.',
      },
      insight: { es: 'El valor de ANNiA está en traducir fragmentación en una ruta operativa.', en: 'ANNiA’s value is translating fragmentation into an operating pathway.' },
    },
    {
      eyebrow: { es: '03 / Cómo empezar', en: '03 / How to start' },
      title: { es: 'No necesitas comprar una visión completa. Puedes iniciar con una entrada concreta.', en: 'You do not need to buy a full vision. You can start with one concrete entry point.' },
      description: {
        es: 'Un sprint, una validación, un mapa de capacidades o una sala de evidencia permiten probar si hay encaje antes de escalar una alianza grande.',
        en: 'A sprint, validation, capability map or evidence room lets you test fit before scaling into a larger partnership.',
      },
      insight: { es: 'La unidad mínima de trabajo es un reto claro con dueño, capacidades y decisión esperada.', en: 'The minimum unit of work is a clear challenge with an owner, capabilities and an expected decision.' },
    },
    {
      eyebrow: { es: '04 / Ejemplo en acción: automotriz', en: '04 / Example in action: automotive' },
      title: { es: 'De sostenibilidad declarativa a proveeduría sostenible.', en: 'From declarative sustainability to sustainable supply.' },
      description: {
        es: 'ANNiA puede ayudar a empresas ancla, OEMs, Tier 1 e instituciones a desarrollar proveedores, validar soluciones y activar pilotos que puedan convertirse en compras, inversión o capacidades industriales.',
        en: 'ANNiA can help anchor companies, OEMs, Tier 1 suppliers and institutions develop suppliers, validate solutions and activate pilots that can become procurement, investment or industrial capabilities.',
      },
      insight: { es: 'La pregunta no es “¿cómo hacemos otro clúster?”, sino “¿qué capacidad debe validarse para que la cadena compre, invierta o escale?”', en: 'The question is not “how do we create another cluster?”, but “what capability must be validated so the chain can procure, invest or scale?”' },
    },
    {
      eyebrow: { es: '05 / Productos replicables', en: '05 / Replicable products' },
      title: { es: 'Lo automotriz es el ejemplo; el producto de colaboración es replicable.', en: 'Automotive is the example; the collaboration product is replicable.' },
      description: {
        es: 'ANNiA puede empaquetar la misma lógica para otras industrias: demanda ancla, capacidades, validación, evidencia y una ruta de implementación.',
        en: 'ANNiA can package the same logic for other industries: anchor demand, capabilities, validation, evidence and an implementation pathway.',
      },
      insight: { es: 'El objetivo no es vender consultoría; es crear una forma práctica de empezar y aprender con el ecosistema.', en: 'The goal is not to sell consulting; it is to create a practical way to start and learn with the ecosystem.' },
    },
    {
      eyebrow: { es: '06 / Valor para industria y gobierno', en: '06 / Value for industry and government' },
      title: { es: 'ANNiA funciona donde la empresa privada y la agenda pública se necesitan.', en: 'ANNiA works where private industry and public agenda need each other.' },
      description: {
        es: 'Para industria reduce riesgo, acelera pilotos y aterriza sostenibilidad en operaciones. Para gobiernos híbridos convierte política industrial, talento y desarrollo territorial en evidencia y capacidades.',
        en: 'For industry, it reduces risk, accelerates pilots and lands sustainability in operations. For hybrid governments, it turns industrial policy, talent and territorial development into evidence and capabilities.',
      },
      insight: { es: 'Una misma ruta puede servir a compras, inversión, empleo técnico, legitimidad territorial y transición sostenible.', en: 'One pathway can serve procurement, investment, technical jobs, territorial legitimacy and sustainable transition.' },
    },
    {
      eyebrow: { es: '07 / Listos para empezar', en: '07 / Ready to start' },
      title: { es: 'Si tienes un reto serio, ANNiA puede estructurar el primer paso.', en: 'If you have a serious challenge, ANNiA can structure the first step.' },
      description: {
        es: 'Empezamos con una conversación de encaje: definimos el reto, el dueño, la industria, las capacidades necesarias y la mejor entrada para trabajar juntos.',
        en: 'We start with a fit conversation: define the challenge, owner, industry, needed capabilities and best entry point to work together.',
      },
      insight: { es: 'Salida esperada: decidir si hacemos un sprint, una validación, un mapa de capacidades o un piloto de co-desarrollo.', en: 'Expected output: decide whether to run a sprint, validation, capability map or co-development pilot.' },
    },
  ],
}

const problemCards: Card[] = [
  { title: { es: 'Fragmentación', en: 'Fragmentation' }, description: { es: 'Muchos actores, poca ruta compartida.', en: 'Many actors, little shared pathway.' }, icon: Users },
  { title: { es: 'Manualización', en: 'Manualization' }, description: { es: 'Sostenibilidad que no entra a operación.', en: 'Sustainability that does not enter operations.' }, icon: PackageCheck },
  { title: { es: 'Pilotos sueltos', en: 'Loose pilots' }, description: { es: 'Pruebas sin comprador ni decisión.', en: 'Trials without buyer or decision.' }, icon: Gauge },
]

const coreCards: Card[] = [
  { title: { es: 'Demanda real', en: 'Real demand' }, description: { es: 'Un reto con dueño y prioridad.', en: 'A challenge with owner and priority.' }, icon: Target },
  { title: { es: 'Capacidades', en: 'Capabilities' }, description: { es: 'Proveedores, talento, instituciones y capital.', en: 'Suppliers, talent, institutions and capital.' }, icon: Network },
  { title: { es: 'Decisión', en: 'Decision' }, description: { es: 'Compra, inversión, alianza o rediseño.', en: 'Procurement, investment, partnership or redesign.' }, icon: Route },
]

const entryCards: Card[] = [
  { title: { es: 'Sprint', en: 'Sprint' }, description: { es: '90 días para mapear, diagnosticar y activar.', en: '90 days to map, diagnose and activate.' }, icon: TimerReset },
  { title: { es: 'Validación', en: 'Validation' }, description: { es: 'Probar solución, servicio o componente.', en: 'Test solution, service or component.' }, icon: CheckCircle2 },
  { title: { es: 'Mapa', en: 'Map' }, description: { es: 'Identificar actores, brechas y oportunidades.', en: 'Identify actors, gaps and opportunities.' }, icon: Map },
  { title: { es: 'Evidence Room', en: 'Evidence Room' }, description: { es: 'Convertir avances en evidencia usable.', en: 'Turn progress into usable evidence.' }, icon: PackageCheck },
]

const automotiveCards: Card[] = [
  { title: { es: 'Tier 2/Tier 3', en: 'Tier 2/Tier 3' }, description: { es: 'Desarrollar proveedores locales con calidad, costo y trazabilidad.', en: 'Develop local suppliers with quality, cost and traceability.' }, icon: Factory },
  { title: { es: 'Validar soluciones', en: 'Validate solutions' }, description: { es: 'Probar tecnología o servicio ante demanda real.', en: 'Test technology or service against real demand.' }, icon: ShieldCheck },
  { title: { es: 'Líneas sostenibles', en: 'Sustainable lines' }, description: { es: 'Co-crear materiales, componentes o servicios comprables.', en: 'Co-create purchasable materials, components or services.' }, icon: Boxes },
]

const productCards: Card[] = [
  { title: { es: 'Minería', en: 'Mining' }, description: { es: 'Agua, energía, restauración y proveeduría local.', en: 'Water, energy, restoration and local supply.' }, icon: Mountain },
  { title: { es: 'Acuicultura y alimentos', en: 'Aquaculture and food' }, description: { es: 'Trazabilidad, residuos, cadenas de frío y mercado.', en: 'Traceability, waste, cold chains and market.' }, icon: Fish },
  { title: { es: 'Energía', en: 'Energy' }, description: { es: 'Eficiencia, electrificación y descarbonización.', en: 'Efficiency, electrification and decarbonization.' }, icon: Zap },
  { title: { es: 'Construcción', en: 'Construction' }, description: { es: 'Materiales, circularidad y cadenas locales.', en: 'Materials, circularity and local chains.' }, icon: Hammer },
]

const valueCards: Card[] = [
  { title: { es: 'Industria', en: 'Industry' }, description: { es: 'Menos fricción, mejor pipeline y decisiones más rápidas.', en: 'Less friction, better pipeline and faster decisions.' }, icon: Building2 },
  { title: { es: 'Gobierno', en: 'Government' }, description: { es: 'Política industrial convertida en capacidades y evidencia.', en: 'Industrial policy turned into capabilities and evidence.' }, icon: Landmark },
  { title: { es: 'Ecosistemas híbridos', en: 'Hybrid ecosystems' }, description: { es: 'Empresas, instituciones y talento trabajando sin duplicar estructuras.', en: 'Companies, institutions and talent working without duplicating structures.' }, icon: Handshake },
]

const startCards: Card[] = [
  { title: { es: '1. Reto', en: '1. Challenge' }, description: { es: 'Qué duele, quién decide y por qué importa ahora.', en: 'What hurts, who decides and why it matters now.' }, icon: Target },
  { title: { es: '2. Encaje', en: '2. Fit' }, description: { es: 'Qué capacidades y aliados pueden activarse.', en: 'Which capabilities and partners can be activated.' }, icon: Network },
  { title: { es: '3. Entrada', en: '3. Entry point' }, description: { es: 'Sprint, validación, mapa o piloto.', en: 'Sprint, validation, map or pilot.' }, icon: ArrowRight },
]

function MiniCard({ card }: { card: Card }) {
  const { t } = useI18n()
  const Icon = card.icon

  return (
    <article className="group rounded-[1.25rem] border border-cyanMist/20 bg-white/[0.07] p-4 shadow-[0_18px_55px_rgba(3,9,20,0.22)] transition duration-300 hover:-translate-y-1 hover:border-cyanMist/70 hover:bg-slateNordic/55 hover:shadow-[0_22px_70px_rgba(91,168,245,0.2)]">
      <Icon className="h-6 w-6 text-auroraSky transition group-hover:text-cyanMist" />
      <h3 className="mt-4 text-base font-semibold text-bone transition group-hover:text-white">{t(card.title)}</h3>
      <p className="mt-2 text-sm font-medium leading-6 text-arctic/85 transition group-hover:text-arctic">{t(card.description)}</p>
    </article>
  )
}

function OperatingLayerVisual() {
  const { locale } = useI18n()
  const nodes = (locale === 'es'
    ? [
        { label: 'Reto', x: 16, y: 22 },
        { label: 'Capacidades', x: 82, y: 24 },
        { label: 'Talento', x: 18, y: 78 },
        { label: 'Capital', x: 82, y: 76 },
        { label: 'Piloto', x: 50, y: 13 },
        { label: 'Decisión', x: 50, y: 88 },
      ]
    : [
        { label: 'Challenge', x: 16, y: 22 },
        { label: 'Capabilities', x: 82, y: 24 },
        { label: 'Talent', x: 18, y: 78 },
        { label: 'Capital', x: 82, y: 76 },
        { label: 'Pilot', x: 50, y: 13 },
        { label: 'Decision', x: 50, y: 88 },
      ])

  return (
    <div className="relative min-h-[24rem] overflow-hidden rounded-[2rem] border border-white/10 bg-midnight/45 p-6">
      <div className="absolute inset-0 bg-grid bg-[length:26px_26px] opacity-20" />
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <linearGradient id="annia-presentation-line" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#6FD6FF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#B26CFF" stopOpacity="0.6" />
          </linearGradient>
        </defs>
        {nodes.map((node) => <line key={node.label} x1="50" y1="50" x2={node.x} y2={node.y} stroke="url(#annia-presentation-line)" strokeWidth="0.35" />)}
      </svg>
      <div className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-auroraViolet/45 bg-auroraViolet/15 shadow-aurora" />
      <div className="absolute left-1/2 top-1/2 z-10 w-[min(72%,19rem)] -translate-x-1/2 -translate-y-1/2 rounded-[1.4rem] border border-cyanMist/35 bg-fjord/90 px-7 py-5 text-center shadow-aurora backdrop-blur-xl">
        <Network className="mx-auto h-8 w-8 text-cyanMist" />
        <p className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-bone">ANNiA</p>
        <p className="mt-2 text-xs font-bold uppercase tracking-[0.24em] text-auroraViolet">Operating layer</p>
      </div>
      {nodes.map((node) => (
        <div
          key={node.label}
          className="absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/12 bg-white/[0.08] px-4 py-2 text-xs font-semibold text-arctic backdrop-blur-md"
          style={{ left: `${node.x}%`, top: `${node.y}%` }}
        >
          {node.label}
        </div>
      ))}
    </div>
  )
}

function SlideVisual({ index }: { index: number }) {
  const { locale } = useI18n()
  if (index === 1) return <OperatingLayerVisual />

  const datasets = [problemCards, coreCards, entryCards, automotiveCards, productCards, valueCards, startCards]
  const cards = datasets[index]
  const grid = index === 2 || index === 4 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-3'

  return <div className={`grid gap-4 ${grid}`}>{cards.map((card) => <MiniCard key={locale === 'es' ? card.title.es : card.title.en} card={card} />)}</div>
}

export function Presentation() {
  const { t } = useI18n()
  const [active, setActive] = useState(0)
  const touchStartX = useRef<number | null>(null)
  const slide = copy.slides[active]
  const isLast = active === copy.slides.length - 1
  const progress = `${active + 1}/${copy.slides.length}`

  const goNext = () => setActive((current) => Math.min(current + 1, copy.slides.length - 1))
  const goPrevious = () => setActive((current) => Math.max(current - 1, 0))
  const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null
  }
  const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return

    const deltaX = touchStartX.current - (event.changedTouches[0]?.clientX ?? touchStartX.current)
    touchStartX.current = null

    if (Math.abs(deltaX) < 48) return
    if (deltaX > 0) goNext()
    else goPrevious()
  }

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

        <GlassPanel className="relative overflow-hidden p-6 md:p-8 lg:p-10" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
          <div className="absolute inset-0 bg-grid bg-[length:28px_28px] opacity-15" />
          <div className="relative grid min-h-[34rem] gap-8 lg:grid-cols-[.92fr_1.08fr] lg:items-center">
            <div className="flex h-full flex-col justify-between gap-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.34em] text-cyanMist">{t(slide.eyebrow)}</p>
                <h1 className="mt-5 text-4xl font-semibold tracking-[-0.05em] text-bone md:text-6xl">{t(slide.title)}</h1>
                <div className="mt-6 max-w-3xl rounded-[1.5rem] border border-cyanMist/25 bg-midnight/30 p-5 shadow-[0_18px_60px_rgba(91,168,245,0.08)]">
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.28em] text-auroraSky">{t(copy.controls.readingCue)}</p>
                  <p className="mt-3 text-base font-medium leading-8 text-arctic md:text-lg">{t(slide.description)}</p>
                </div>
                <div className="mt-5 rounded-[1.35rem] border border-auroraViolet/50 bg-auroraViolet/15 p-5 text-base font-bold leading-8 text-bone shadow-aurora">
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

        <div className="flex flex-col items-center justify-center gap-3 rounded-[1.25rem] border border-white/10 bg-white/[0.035] px-4 py-3 text-center sm:flex-row sm:justify-between">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-arctic/85">{t(copy.controls.navigationHint)}</p>
          <div className="flex items-center gap-2" aria-hidden="true">
            {copy.slides.map((item, index) => (
              <span key={t(item.eyebrow)} className={`h-1.5 rounded-full transition-all ${active === index ? 'w-8 bg-auroraSky shadow-[0_0_18px_rgba(111,214,255,0.7)]' : 'w-1.5 bg-white/25'}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
