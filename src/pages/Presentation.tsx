import { ArrowRight, Boxes, Building2, CheckCircle2, Factory, Fish, GraduationCap, Hammer, Mountain, Network, PackageCheck, Recycle, ShieldCheck, TimerReset, Waves, Zap, type LucideIcon } from 'lucide-react'
import { CTAButton } from '../components/CTAButton'
import { GlassPanel } from '../components/GlassPanel'
import { SectionHeader } from '../components/SectionHeader'
import { useI18n } from '../i18n/I18nProvider'
import type { LocalizedString } from '../i18n/translations'

type Activation = {
  title: LocalizedString
  description: LocalizedString
  deliverable: LocalizedString
  icon: LucideIcon
}

type Sector = {
  title: LocalizedString
  description: LocalizedString
  icon: LucideIcon
}

const presentationCopy = {
  hero: {
    eyebrow: { es: 'Presentación ejecutiva', en: 'Executive presentation' },
    title: { es: 'ANNiA convierte retos complejos en pilotos, evidencia y decisiones.', en: 'ANNiA turns complex challenges into pilots, evidence and decisions.' },
    description: {
      es: 'Una infraestructura estratégica de colaboración para empresas, instituciones y territorios que necesitan pasar de intención a ejecución sin crear otro comité, clúster o manual.',
      en: 'A strategic collaboration infrastructure for companies, institutions and territories that need to move from intent to execution without creating another committee, cluster or manual.',
    },
    primary: { es: 'Agendar conversación', en: 'Schedule a conversation' },
    secondary: { es: 'Ver ejemplo automotriz', en: 'View automotive example' },
  },
  definition: {
    eyebrow: { es: 'Qué somos', en: 'What we are' },
    title: { es: 'ANNiA es la capa operativa entre demanda real y ecosistema.', en: 'ANNiA is the operating layer between real demand and ecosystem.' },
    description: {
      es: 'Tomamos una necesidad concreta, encontramos capacidades, estructuramos un producto de activación y lo llevamos a piloto con métricas, responsables y una decisión clara: compra, inversión, alianza, escalamiento o rediseño.',
      en: 'We take a concrete need, find capabilities, structure an activation product and move it into a pilot with metrics, owners and a clear decision: procurement, investment, partnership, scaling or redesign.',
    },
  },
  automotive: {
    eyebrow: { es: 'Ejemplo / Industria automotriz', en: 'Example / Automotive industry' },
    title: { es: 'De sostenibilidad declarativa a proveeduría sostenible.', en: 'From declarative sustainability to sustainable supply.' },
    description: {
      es: 'ANNiA ayuda a empresas ancla, OEMs, Tier 1 e instituciones a desarrollar proveedores, validar soluciones y activar pilotos que puedan convertirse en compras, inversión o capacidades industriales.',
      en: 'ANNiA helps anchor companies, OEMs, Tier 1 suppliers and institutions develop suppliers, validate solutions and activate pilots that can become procurement, investment or industrial capabilities.',
    },
    hook: { es: 'La pregunta no es “¿cómo hacemos otro clúster?”, sino “¿qué capacidad necesitamos validar para que la cadena compre, invierta o escale?”', en: 'The question is not “how do we create another cluster?”, but “what capability must we validate so the chain can procure, invest or scale?”' },
  },
  activations: {
    eyebrow: { es: 'Cómo usar ANNiA', en: 'How to use ANNiA' },
    title: { es: 'Cuatro formas concretas de empezar.', en: 'Four concrete ways to start.' },
    description: {
      es: 'Cada entrada está diseñada para ser accionable, medible y útil para una conversación ejecutiva.',
      en: 'Each entry point is designed to be actionable, measurable and useful for an executive conversation.',
    },
  },
  path: {
    title: { es: 'La ruta de trabajo es corta.', en: 'The working path is short.' },
    description: { es: 'Reto → capacidades → validación → evidencia → decisión.', en: 'Challenge → capabilities → validation → evidence → decision.' },
  },
  sectors: {
    eyebrow: { es: 'Si eres de otra industria', en: 'If you are in another industry' },
    title: { es: 'El modelo aplica donde hay actores separados y necesidad de ejecución.', en: 'The model applies where actors are separated and execution is needed.' },
    description: {
      es: 'Automotriz es solo el ejemplo. ANNiA puede estructurar pilotos y capacidades en minería, acuicultura, energía, construcción, ciudades, circularidad, talento y territorios productivos.',
      en: 'Automotive is only the example. ANNiA can structure pilots and capabilities in mining, aquaculture, energy, construction, cities, circularity, talent and productive territories.',
    },
  },
  final: {
    title: { es: 'Si tienes una industria, reto o solución, usemos ANNiA como capa de activación.', en: 'If you have an industry, challenge or solution, use ANNiA as the activation layer.' },
    description: { es: 'En una primera conversación podemos definir si conviene un sprint, una validación, un mapa de capacidades o un piloto de co-desarrollo.', en: 'In a first conversation we can define whether a sprint, validation, capability map or co-development pilot makes sense.' },
    primary: { es: 'Contactar a ANNiA', en: 'Contact ANNiA' },
  },
}

const activations: Activation[] = [
  {
    title: { es: 'Sprint de proveeduría', en: 'Supplier sprint' },
    description: { es: 'Para una empresa ancla que necesita mapear y activar proveedores alrededor de una demanda concreta.', en: 'For an anchor company that needs to map and activate suppliers around a concrete demand.' },
    deliverable: { es: 'Entrega: shortlist, brechas, pilotos priorizados y ruta de decisión.', en: 'Deliverable: shortlist, gaps, prioritized pilots and decision pathway.' },
    icon: TimerReset,
  },
  {
    title: { es: 'Validación de producto o servicio', en: 'Product or service validation' },
    description: { es: 'Para startups, proveedores o instituciones que necesitan saber si una solución encaja en una cadena real.', en: 'For startups, suppliers or institutions that need to know whether a solution fits a real chain.' },
    deliverable: { es: 'Entrega: diagnóstico de encaje, requisitos y ruta de piloto.', en: 'Deliverable: fit diagnosis, requirements and pilot pathway.' },
    icon: CheckCircle2,
  },
  {
    title: { es: 'Mapa de capacidades', en: 'Capability map' },
    description: { es: 'Para identificar actores, brechas, capacidades locales y oportunidades de colaboración.', en: 'To identify actors, gaps, local capabilities and collaboration opportunities.' },
    deliverable: { es: 'Entrega: mapa accionable para compras, inversión o desarrollo.', en: 'Deliverable: actionable map for procurement, investment or development.' },
    icon: Network,
  },
  {
    title: { es: 'Evidence Room + Readiness', en: 'Evidence Room + Readiness' },
    description: { es: 'Para convertir sostenibilidad, calidad o trazabilidad en evidencia usable ante clientes y financiadores.', en: 'To turn sustainability, quality or traceability into usable evidence for customers and funders.' },
    deliverable: { es: 'Entrega: evidencias, gaps y plan de preparación del proveedor.', en: 'Deliverable: evidence, gaps and supplier readiness plan.' },
    icon: PackageCheck,
  },
]

const automotiveUses: Activation[] = [
  {
    title: { es: 'Desarrollar Tier 2/Tier 3', en: 'Develop Tier 2/Tier 3' },
    description: { es: 'Detectar capacidades mexicanas para componentes, procesos, materiales, logística o trazabilidad.', en: 'Detect Mexican capabilities for components, processes, materials, logistics or traceability.' },
    deliverable: { es: 'Útil para OEMs, Tier 1, empresas ancla y gobiernos industriales.', en: 'Useful for OEMs, Tier 1s, anchor companies and industrial governments.' },
    icon: Factory,
  },
  {
    title: { es: 'Validar una solución', en: 'Validate a solution' },
    description: { es: 'Probar si una tecnología, servicio o componente puede entrar en la cadena automotriz.', en: 'Test whether a technology, service or component can enter the automotive chain.' },
    deliverable: { es: 'Útil para proveedores, startups, universidades y fondos.', en: 'Useful for suppliers, startups, universities and funds.' },
    icon: ShieldCheck,
  },
  {
    title: { es: 'Crear una línea sostenible', en: 'Create a sustainable line' },
    description: { es: 'Co-desarrollar componentes, materiales o servicios con criterios de costo, calidad y sostenibilidad.', en: 'Co-develop components, materials or services with cost, quality and sustainability criteria.' },
    deliverable: { es: 'Útil para electromovilidad, movilidad urbana y cadenas locales.', en: 'Useful for electromobility, urban mobility and local chains.' },
    icon: Boxes,
  },
]

const sectors: Sector[] = [
  { title: { es: 'Minería', en: 'Mining' }, description: { es: 'Agua, energía, restauración y proveeduría local.', en: 'Water, energy, restoration and local supply.' }, icon: Mountain },
  { title: { es: 'Acuicultura y alimentos', en: 'Aquaculture and food' }, description: { es: 'Trazabilidad, residuos, cadenas de frío y mercado.', en: 'Traceability, waste, cold chains and market.' }, icon: Fish },
  { title: { es: 'Energía', en: 'Energy' }, description: { es: 'Eficiencia, electrificación y descarbonización.', en: 'Efficiency, electrification and decarbonization.' }, icon: Zap },
  { title: { es: 'Construcción', en: 'Construction' }, description: { es: 'Materiales, circularidad y eficiencia.', en: 'Materials, circularity and efficiency.' }, icon: Hammer },
  { title: { es: 'Ciudades', en: 'Cities' }, description: { es: 'Movilidad, residuos, datos y resiliencia.', en: 'Mobility, waste, data and resilience.' }, icon: Building2 },
  { title: { es: 'Circularidad', en: 'Circularity' }, description: { es: 'Residuos como insumos y simbiosis industrial.', en: 'Waste as inputs and industrial symbiosis.' }, icon: Recycle },
  { title: { es: 'Talento', en: 'Talent' }, description: { es: 'Retos aplicados y empleabilidad.', en: 'Applied challenges and employability.' }, icon: GraduationCap },
  { title: { es: 'Territorios', en: 'Territories' }, description: { es: 'Empresas, instituciones, capital y comunidades.', en: 'Companies, institutions, capital and communities.' }, icon: Waves },
]

function ActivationCard({ item }: { item: Activation }) {
  const { t } = useI18n()
  const Icon = item.icon

  return (
    <article className="group flex min-h-full flex-col rounded-[1.4rem] border border-white/10 bg-white/[0.045] p-5 transition duration-300 hover:-translate-y-1 hover:border-auroraViolet/55 hover:bg-auroraViolet/10">
      <div className="flex items-center justify-between gap-4">
        <div className="rounded-2xl border border-cyanMist/25 bg-cyanMist/10 p-3 text-cyanMist transition group-hover:border-auroraViolet/45 group-hover:text-auroraViolet">
          <Icon className="h-6 w-6" />
        </div>
        <ArrowRight className="h-5 w-5 text-steel transition group-hover:translate-x-1 group-hover:text-auroraViolet" />
      </div>
      <h3 className="mt-5 text-xl font-semibold tracking-[-0.03em] text-bone">{t(item.title)}</h3>
      <p className="mt-3 text-sm leading-7 text-steel">{t(item.description)}</p>
      <p className="mt-4 rounded-2xl border border-white/8 bg-midnight/35 p-3 text-sm leading-6 text-arctic">{t(item.deliverable)}</p>
    </article>
  )
}

function PathLine() {
  const { locale, t } = useI18n()
  const steps = locale === 'es' ? ['Reto', 'Capacidades', 'Validación', 'Evidencia', 'Decisión'] : ['Challenge', 'Capabilities', 'Validation', 'Evidence', 'Decision']

  return (
    <GlassPanel className="p-6 md:p-8">
      <div className="grid gap-6 lg:grid-cols-[.65fr_1.35fr] lg:items-center">
        <div>
          <h3 className="text-2xl font-semibold tracking-[-0.04em] text-bone">{t(presentationCopy.path.title)}</h3>
          <p className="mt-3 leading-7 text-steel">{t(presentationCopy.path.description)}</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-5">
          {steps.map((step, index) => (
            <div key={step} className="rounded-2xl border border-white/10 bg-midnight/45 px-4 py-4 text-center text-sm font-semibold text-bone">
              <span className="mb-2 block text-xs font-bold tracking-[0.24em] text-auroraViolet">0{index + 1}</span>
              {step}
            </div>
          ))}
        </div>
      </div>
    </GlassPanel>
  )
}

function SectorInvite() {
  const { t } = useI18n()

  return (
    <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <div className="grid gap-8">
        <SectionHeader eyebrow={t(presentationCopy.sectors.eyebrow)} title={t(presentationCopy.sectors.title)} description={t(presentationCopy.sectors.description)} />
        <div className="grid gap-4 md:grid-cols-4">
          {sectors.map((sector) => {
            const Icon = sector.icon
            return (
              <article key={t(sector.title)} className="rounded-[1.25rem] border border-white/10 bg-white/[0.04] p-4 transition hover:border-cyanMist/45 hover:bg-cyanMist/10">
                <Icon className="h-6 w-6 text-cyanMist" />
                <h3 className="mt-4 text-base font-semibold text-bone">{t(sector.title)}</h3>
                <p className="mt-2 text-sm leading-6 text-steel">{t(sector.description)}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function Presentation() {
  const { t } = useI18n()

  return (
    <>
      <section className="relative overflow-hidden px-5 pb-10 pt-20 lg:px-8 lg:pt-28">
        <div className="absolute inset-0 bg-grid bg-[length:34px_34px] opacity-20" />
        <div className="absolute left-1/2 top-16 h-80 w-80 -translate-x-1/2 rounded-full bg-auroraViolet/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-8 border-b border-white/10 pb-8 lg:grid-cols-[1fr_.72fr] lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.42em] text-auroraViolet">{t(presentationCopy.hero.eyebrow)}</p>
              <h1 className="mt-4 text-4xl font-semibold tracking-[-0.05em] text-bone md:text-6xl">{t(presentationCopy.hero.title)}</h1>
              <p className="mt-5 max-w-3xl text-base leading-8 text-steel md:text-lg">{t(presentationCopy.hero.description)}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <CTAButton to="/contact">{t(presentationCopy.hero.primary)}</CTAButton>
              <CTAButton to="#automotive" variant="secondary">{t(presentationCopy.hero.secondary)}</CTAButton>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <GlassPanel className="p-6 md:p-8">
          <SectionHeader eyebrow={t(presentationCopy.definition.eyebrow)} title={t(presentationCopy.definition.title)} description={t(presentationCopy.definition.description)} />
        </GlassPanel>
      </section>

      <section id="automotive" className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <div className="grid gap-8">
          <GlassPanel className="p-6 md:p-8">
            <div className="grid gap-7 lg:grid-cols-[1fr_.72fr] lg:items-center">
              <SectionHeader eyebrow={t(presentationCopy.automotive.eyebrow)} title={t(presentationCopy.automotive.title)} description={t(presentationCopy.automotive.description)} />
              <div className="rounded-[1.35rem] border border-auroraViolet/35 bg-auroraViolet/10 p-5 text-base font-semibold leading-8 text-arctic">
                {t(presentationCopy.automotive.hook)}
              </div>
            </div>
          </GlassPanel>
          <div className="grid gap-4 md:grid-cols-3">
            {automotiveUses.map((item) => <ActivationCard key={t(item.title)} item={item} />)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <div className="grid gap-8">
          <SectionHeader eyebrow={t(presentationCopy.activations.eyebrow)} title={t(presentationCopy.activations.title)} description={t(presentationCopy.activations.description)} />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {activations.map((item) => <ActivationCard key={t(item.title)} item={item} />)}
          </div>
          <PathLine />
        </div>
      </section>

      <SectorInvite />

      <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <GlassPanel className="p-7 md:p-10">
          <div className="grid gap-6 lg:grid-cols-[1fr_.45fr] lg:items-center">
            <div>
              <h2 className="text-3xl font-semibold tracking-[-0.04em] text-bone md:text-4xl">{t(presentationCopy.final.title)}</h2>
              <p className="mt-4 leading-8 text-steel">{t(presentationCopy.final.description)}</p>
            </div>
            <CTAButton to="/contact">{t(presentationCopy.final.primary)}</CTAButton>
          </div>
        </GlassPanel>
      </section>
    </>
  )
}
