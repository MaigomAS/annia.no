import { ArrowRight, BatteryCharging, Boxes, Building2, CheckCircle2, Factory, Fish, Gauge, GraduationCap, Hammer, Leaf, Map, Milestone, Mountain, Network, PackageCheck, Recycle, Route, ShieldCheck, Sparkles, Target, TimerReset, Truck, Waves, Zap, type LucideIcon } from 'lucide-react'
import { CTAButton } from '../components/CTAButton'
import { GlassPanel } from '../components/GlassPanel'
import { SectionHeader } from '../components/SectionHeader'
import { useI18n } from '../i18n/I18nProvider'
import type { LocalizedString } from '../i18n/translations'

type Sector = {
  title: LocalizedString
  description: LocalizedString
  icon: LucideIcon
}

type Service = {
  title: LocalizedString
  description: LocalizedString
  audience: LocalizedString
  outcome: LocalizedString
  cta: LocalizedString
  icon: LucideIcon
}

type FlowStep = {
  title: LocalizedString
  description: LocalizedString
  icon: LucideIcon
}

const actionCopy = {
  hero: {
    eyebrow: { es: 'ANNiA en Acción', en: 'ANNiA in Action' },
    title: { es: 'Dónde encaja ANNiA.', en: 'Where ANNiA fits.' },
    description: {
      es: 'Ejemplos ejecutivos de cómo ANNiA convierte retos sistémicos en pilotos, capacidades, alianzas y rutas reales de implementación.',
      en: 'Executive examples of how ANNiA turns systemic challenges into pilots, capabilities, alliances and real implementation pathways.',
    },
    primary: { es: 'Traer un reto estratégico', en: 'Bring a strategic challenge' },
    secondary: { es: 'Explorar caso automotriz', en: 'Explore automotive case' },
    signalOne: { es: 'No otro clúster', en: 'Not another cluster' },
    signalTwo: { es: 'No otro manual', en: 'Not another manual' },
    signalThree: { es: 'Una capa de ejecución', en: 'An execution layer' },
  },
  thesis: {
    eyebrow: { es: 'La tesis operativa', en: 'The operating thesis' },
    title: { es: 'ANNiA no reemplaza ecosistemas; los activa.', en: 'ANNiA does not replace ecosystems; it activates them.' },
    description: {
      es: 'En industrias fragmentadas, empresas, proveedores, instituciones, universidades, territorios y capital suelen trabajar por separado. ANNiA crea la capa neutral que traduce esa fragmentación en retos concretos, pilotos medibles y decisiones de implementación.',
      en: 'In fragmented industries, companies, suppliers, institutions, universities, territories and capital often work separately. ANNiA creates the neutral layer that translates fragmentation into concrete challenges, measurable pilots and implementation decisions.',
    },
  },
  model: {
    eyebrow: { es: 'Modelo de encaje', en: 'Fit model' },
    title: { es: 'De demanda real a decisión ejecutiva.', en: 'From real demand to executive decision.' },
    description: {
      es: 'El método es reutilizable: encontrar una demanda ancla, mapear capacidades, detectar brechas, activar pilotos y convertir la evidencia en una ruta de compra, inversión, escalamiento o rediseño.',
      en: 'The method is reusable: find anchor demand, map capabilities, identify gaps, activate pilots and turn evidence into a pathway for procurement, investment, scaling or redesign.',
    },
  },
  automotive: {
    eyebrow: { es: 'Caso ejecutivo / Industria automotriz', en: 'Executive case / Automotive industry' },
    title: { es: 'De sostenibilidad declarativa a proveeduría sostenible.', en: 'From declarative sustainability to sustainable supply.' },
    description: {
      es: 'ANNiA ayuda a empresas ancla, OEMs, Tier 1 e instituciones a desarrollar proveedores, validar soluciones y activar pilotos que puedan convertirse en compras, inversión o capacidades industriales.',
      en: 'ANNiA helps anchor companies, OEMs, Tier 1 suppliers and institutions develop suppliers, validate solutions and activate pilots that can become procurement, investment or industrial capabilities.',
    },
    primary: { es: 'Diseñar un sprint automotriz', en: 'Design an automotive sprint' },
    secondary: { es: 'Validar un producto o servicio', en: 'Validate a product or service' },
    pyramidTitle: { es: 'La pirámide necesita una capa transversal.', en: 'The pyramid needs a transversal layer.' },
    pyramidDescription: {
      es: 'La cadena automotriz no necesita otro actor más dentro de la pirámide. Necesita una capa que conecte demanda, capacidades, brechas, pilotos, evidencia y decisión.',
      en: 'The automotive chain does not need one more actor inside the pyramid. It needs a layer that connects demand, capabilities, gaps, pilots, evidence and decision.',
    },
    bottleneckTitle: { es: 'El cuello de botella no es la falta de actores. Es la falta de ejecución coordinada.', en: 'The bottleneck is not the lack of actors. It is the lack of coordinated execution.' },
    bottleneckPoints: [
      { es: 'Clústeres y cámaras existen, pero muchas veces no aterrizan en pilotos con decisión.', en: 'Clusters and chambers exist, but they often do not land in pilots with a decision.' },
      { es: 'Manuales ESG existen, pero no siempre cambian compras, materiales, energía o proveedores.', en: 'ESG manuals exist, but they do not always change procurement, materials, energy or suppliers.' },
      { es: 'OEMs y Tier 1 operan con estándares distintos; los proveedores locales necesitan cerrar brechas.', en: 'OEMs and Tier 1s operate with different standards; local suppliers need to close gaps.' },
      { es: 'La electromovilidad exige nuevas capacidades Tier 2/Tier 3, trazabilidad y contenido local progresivo.', en: 'Electromobility requires new Tier 2/Tier 3 capabilities, traceability and progressive local content.' },
    ],
    servicesEyebrow: { es: 'Qué puede activar ANNiA', en: 'What ANNiA can activate' },
    servicesTitle: { es: 'Productos ejecutivos para validar, desarrollar y decidir.', en: 'Executive products to validate, develop and decide.' },
    mobilityTitle: { es: 'Ejemplo de oportunidad: electromovilidad mexicana.', en: 'Opportunity example: Mexican electromobility.' },
    mobilityDescription: {
      es: 'Una empresa de electromovilidad no solo necesita fabricar vehículos; necesita construir progresivamente proveedores, materiales, servicios, talento, evidencia y capacidades industriales. ANNiA puede operar la capa que conecta esa demanda con proveedores, instituciones, universidades, capital y pilotos concretos.',
      en: 'An electromobility company does not only need to manufacture vehicles; it needs to progressively build suppliers, materials, services, talent, evidence and industrial capabilities. ANNiA can operate the layer that connects that demand with suppliers, institutions, universities, capital and concrete pilots.',
    },
    mobilityQuote: { es: 'El vehículo puede ser el producto visible; la cadena sostenible puede ser el verdadero legado industrial.', en: 'The vehicle can be the visible product; the sustainable chain can be the real industrial legacy.' },
    finalTitle: { es: '¿Tu reto, proveedor o solución puede encajar en la cadena automotriz?', en: 'Could your challenge, supplier or solution fit into the automotive chain?' },
    finalDescription: {
      es: 'ANNiA puede ayudarte a convertir una oportunidad industrial en un sprint de validación, un piloto de proveeduría o una ruta de desarrollo con actores reales.',
      en: 'ANNiA can help turn an industrial opportunity into a validation sprint, a supply pilot or a development pathway with real actors.',
    },
  },
  sectors: {
    eyebrow: { es: 'Nueve ejemplos de encaje', en: 'Nine fit examples' },
    title: { es: 'El mismo modelo puede aplicarse a otros sistemas productivos.', en: 'The same model can apply to other productive systems.' },
    description: {
      es: 'Automotriz es el caso más desarrollado, pero ANNiA encaja en cualquier industria donde exista presión de transformación, actores fragmentados y necesidad de ejecución medible.',
      en: 'Automotive is the most developed case, but ANNiA fits any industry where transformation pressure, fragmented actors and the need for measurable execution coexist.',
    },
  },
  finalCta: {
    eyebrow: { es: 'Iniciar una colaboración', en: 'Start a collaboration' },
    title: { es: 'Trae un reto serio al entorno operativo de ANNiA.', en: 'Bring a serious challenge into the ANNiA operating environment.' },
    description: {
      es: 'Podemos estructurarlo, mapear capacidades, validar soluciones y convertirlo en una ruta de implementación con aliados reales.',
      en: 'We can structure it, map capabilities, validate solutions and turn it into an implementation pathway with real partners.',
    },
    primary: { es: 'Traer un reto estratégico', en: 'Bring a strategic challenge' },
    secondary: { es: 'Hablar con ANNiA', en: 'Talk to ANNiA' },
  },
}

const modelSteps: FlowStep[] = [
  { title: { es: 'Demanda real', en: 'Real demand' }, description: { es: 'Una empresa, institución o territorio trae una necesidad concreta.', en: 'A company, institution or territory brings a concrete need.' }, icon: Target },
  { title: { es: 'Mapa de capacidades', en: 'Capability map' }, description: { es: 'Detectamos proveedores, talento, activos, capital e instituciones.', en: 'We identify suppliers, talent, assets, capital and institutions.' }, icon: Map },
  { title: { es: 'Brechas operativas', en: 'Operating gaps' }, description: { es: 'Traducimos el reto en gaps técnicos, ESG, comerciales y financieros.', en: 'We translate the challenge into technical, ESG, commercial and financial gaps.' }, icon: Gauge },
  { title: { es: 'Pilotos aplicados', en: 'Applied pilots' }, description: { es: 'Activamos pruebas con métricas, responsables y evidencia.', en: 'We activate trials with metrics, owners and evidence.' }, icon: Sparkles },
  { title: { es: 'Ruta de decisión', en: 'Decision pathway' }, description: { es: 'El piloto termina en compra, inversión, escalamiento o rediseño.', en: 'The pilot ends in procurement, investment, scaling or redesign.' }, icon: Route },
]

const services: Service[] = [
  {
    title: { es: 'Automotive Supplier Sprint', en: 'Automotive Supplier Sprint' },
    description: { es: 'Sprint de 90 días para identificar, diagnosticar y activar proveedores o soluciones alrededor de retos concretos de la cadena.', en: 'A 90-day sprint to identify, diagnose and activate suppliers or solutions around concrete chain challenges.' },
    audience: { es: 'Para OEMs, Tier 1, empresas ancla e instituciones.', en: 'For OEMs, Tier 1s, anchor companies and institutions.' },
    outcome: { es: 'Resultado: shortlist, brechas, pilotos priorizados y ruta de decisión.', en: 'Outcome: shortlist, gaps, prioritized pilots and decision pathway.' },
    cta: { es: 'Diseñar sprint', en: 'Design sprint' },
    icon: TimerReset,
  },
  {
    title: { es: 'Validación de productos y servicios', en: 'Product and service validation' },
    description: { es: 'Proceso para validar si una solución, tecnología, componente o servicio encaja en una cadena automotriz real.', en: 'A process to validate whether a solution, technology, component or service fits a real automotive chain.' },
    audience: { es: 'Para startups, proveedores, universidades y fabricantes locales.', en: 'For startups, suppliers, universities and local manufacturers.' },
    outcome: { es: 'Resultado: diagnóstico de encaje industrial y ruta de piloto.', en: 'Outcome: industrial-fit diagnosis and pilot pathway.' },
    cta: { es: 'Validar solución', en: 'Validate solution' },
    icon: CheckCircle2,
  },
  {
    title: { es: 'Mapeo Tier 2/Tier 3', en: 'Tier 2/Tier 3 mapping' },
    description: { es: 'Identificación de capacidades mexicanas y brechas en componentes, materiales, procesos, logística, circularidad o trazabilidad.', en: 'Identification of Mexican capabilities and gaps in components, materials, processes, logistics, circularity or traceability.' },
    audience: { es: 'Para empresas ancla, gobiernos, cámaras, OEMs y Tier 1.', en: 'For anchor companies, governments, chambers, OEMs and Tier 1s.' },
    outcome: { es: 'Resultado: mapa de capacidades y oportunidades de localización.', en: 'Outcome: capability map and localization opportunities.' },
    cta: { es: 'Mapear capacidades', en: 'Map capabilities' },
    icon: Network,
  },
  {
    title: { es: 'Supplier Readiness Program', en: 'Supplier Readiness Program' },
    description: { es: 'Preparación de proveedores para cumplir requisitos técnicos, comerciales, de calidad, sostenibilidad y trazabilidad.', en: 'Supplier preparation to meet technical, commercial, quality, sustainability and traceability requirements.' },
    audience: { es: 'Para Tier 2, Tier 3, pymes industriales y programas públicos.', en: 'For Tier 2s, Tier 3s, industrial SMEs and public programs.' },
    outcome: { es: 'Resultado: proveedores más listos para clientes, licitaciones, pilotos o inversión.', en: 'Outcome: suppliers better prepared for customers, tenders, pilots or investment.' },
    cta: { es: 'Preparar proveedores', en: 'Prepare suppliers' },
    icon: ShieldCheck,
  },
  {
    title: { es: 'Evidence Room ESG', en: 'ESG Evidence Room' },
    description: { es: 'Espacio estructurado de evidencia para demostrar avances reales en sostenibilidad, no solo declaraciones.', en: 'A structured evidence space to demonstrate real sustainability progress, not just statements.' },
    audience: { es: 'Para proveedores, empresas ancla, instituciones y aliados financieros.', en: 'For suppliers, anchor companies, institutions and financial partners.' },
    outcome: { es: 'Resultado: evidencia utilizable para clientes, licitaciones, reportes y financiamiento.', en: 'Outcome: evidence usable for customers, tenders, reporting and financing.' },
    cta: { es: 'Crear evidencia', en: 'Create evidence' },
    icon: PackageCheck,
  },
  {
    title: { es: 'Co-desarrollo de líneas sostenibles', en: 'Sustainable line co-development' },
    description: { es: 'Trabajo con una empresa ancla para desarrollar líneas de componentes, materiales, servicios o capacidades mexicanas desde criterios de sostenibilidad.', en: 'Work with an anchor company to develop Mexican component, material, service or capability lines from sustainability criteria.' },
    audience: { es: 'Para electromovilidad, OEMs, Tier 1, instituciones industriales o fondos.', en: 'For electromobility, OEMs, Tier 1s, industrial institutions or funds.' },
    outcome: { es: 'Resultado: líneas de oportunidad con proveedores, pilotos y ruta de escalamiento.', en: 'Outcome: opportunity lines with suppliers, pilots and scaling pathway.' },
    cta: { es: 'Co-crear línea', en: 'Co-create line' },
    icon: Boxes,
  },
]

const sectors: Sector[] = [
  { title: { es: 'Automotriz y electromovilidad', en: 'Automotive and electromobility' }, description: { es: 'Desarrollo de proveedores Tier 2/Tier 3, trazabilidad, circularidad, contenido local y pilotos de movilidad eléctrica.', en: 'Tier 2/Tier 3 supplier development, traceability, circularity, local content and electric mobility pilots.' }, icon: Factory },
  { title: { es: 'Minería responsable', en: 'Responsible mining' }, description: { es: 'Pilotos verificables de agua, energía, restauración, proveeduría local y licencia social operativa.', en: 'Verifiable pilots for water, energy, restoration, local supply and operating social license.' }, icon: Mountain },
  { title: { es: 'Acuicultura y alimentos', en: 'Aquaculture and food' }, description: { es: 'Trazabilidad, producción sostenible, cadenas de frío, valorización de residuos y acceso a mercado.', en: 'Traceability, sustainable production, cold chains, waste valorization and market access.' }, icon: Fish },
  { title: { es: 'Energía y transición industrial', en: 'Energy and industrial transition' }, description: { es: 'Retos de eficiencia, electrificación, almacenamiento, comunidades energéticas y descarbonización operativa.', en: 'Efficiency, electrification, storage, energy communities and operational decarbonization challenges.' }, icon: Zap },
  { title: { es: 'Construcción y materiales', en: 'Construction and materials' }, description: { es: 'Materiales circulares, eficiencia energética, vivienda sostenible, residuos de obra y cadenas locales.', en: 'Circular materials, energy efficiency, sustainable housing, construction waste and local chains.' }, icon: Hammer },
  { title: { es: 'Ciudades y movilidad urbana', en: 'Cities and urban mobility' }, description: { es: 'Pilotos de movilidad, residuos, datos urbanos, seguridad, logística limpia y resiliencia.', en: 'Pilots for mobility, waste, urban data, safety, clean logistics and resilience.' }, icon: Building2 },
  { title: { es: 'Economía circular', en: 'Circular economy' }, description: { es: 'Conversión de residuos en insumos, simbiosis industrial, trazabilidad y nuevos modelos de negocio.', en: 'Turning waste into inputs, industrial symbiosis, traceability and new business models.' }, icon: Recycle },
  { title: { es: 'Educación, talento y empleabilidad', en: 'Education, talent and employability' }, description: { es: 'Retos aplicados que conectan universidades, estudiantes, empresas y capacidades para empleos de transición.', en: 'Applied challenges connecting universities, students, companies and capabilities for transition jobs.' }, icon: GraduationCap },
  { title: { es: 'Territorios productivos y resiliencia', en: 'Productive territories and resilience' }, description: { es: 'Coordinación entre instituciones, capital, empresas y comunidades para activar oportunidades territoriales.', en: 'Coordination between institutions, capital, companies and communities to activate territorial opportunities.' }, icon: Waves },
]

const pyramidLevels = [
  { label: 'OEM', es: 'Empresa ancla, estrategia, estándares y compras', en: 'Anchor company, strategy, standards and procurement', width: 'w-[42%]' },
  { label: 'Tier 1', es: 'Integradores, sistemas, calidad y delivery', en: 'Integrators, systems, quality and delivery', width: 'w-[58%]' },
  { label: 'Tier 2', es: 'Componentes, módulos, electrónica y procesos', en: 'Components, modules, electronics and processes', width: 'w-[76%]' },
  { label: 'Tier 3', es: 'Materiales, manufactura base, servicios y talento técnico', en: 'Materials, base manufacturing, services and technical talent', width: 'w-full' },
]

function OperatingModel() {
  const { t } = useI18n()

  return (
    <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
        <SectionHeader eyebrow={t(actionCopy.model.eyebrow)} title={t(actionCopy.model.title)} description={t(actionCopy.model.description)} />
        <div className="grid gap-4 md:grid-cols-5">
          {modelSteps.map((step, index) => {
            const Icon = step.icon
            return (
              <article key={t(step.title)} className="group relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-white/[0.045] p-4 transition duration-300 hover:-translate-y-1 hover:border-auroraViolet/50 hover:bg-auroraViolet/10">
                <div className="absolute inset-0 bg-grid bg-[length:22px_22px] opacity-10" />
                <div className="relative">
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <span className="text-xs font-bold uppercase tracking-[0.3em] text-steel">0{index + 1}</span>
                    <Icon className="h-5 w-5 text-cyanMist transition group-hover:text-auroraViolet" />
                  </div>
                  <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-bone">{t(step.title)}</h3>
                  <p className="mt-3 text-sm leading-6 text-steel">{t(step.description)}</p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function AutomotivePyramid() {
  const { locale, t } = useI18n()

  return (
    <GlassPanel className="relative overflow-hidden p-6 md:p-8">
      <div className="absolute inset-0 bg-grid bg-[length:28px_28px] opacity-30" />
      <div className="absolute -right-20 top-20 h-64 w-64 rounded-full bg-auroraViolet/20 blur-3xl" />
      <div className="relative grid gap-8 lg:grid-cols-[1fr_.75fr] lg:items-center">
        <div>
          <h3 className="text-2xl font-semibold tracking-[-0.04em] text-bone md:text-3xl">{t(actionCopy.automotive.pyramidTitle)}</h3>
          <p className="mt-4 leading-8 text-steel">{t(actionCopy.automotive.pyramidDescription)}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {['Demanda', 'Capacidades', 'Pilotos', 'Decisión'].map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-midnight/45 px-4 py-3 text-sm font-semibold text-arctic">
                {item === 'Demanda' && (locale === 'es' ? 'Demanda' : 'Demand')}
                {item === 'Capacidades' && (locale === 'es' ? 'Capacidades' : 'Capabilities')}
                {item === 'Pilotos' && (locale === 'es' ? 'Pilotos' : 'Pilots')}
                {item === 'Decisión' && (locale === 'es' ? 'Decisión' : 'Decision')}
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="space-y-3">
            {pyramidLevels.map((level, index) => (
              <div key={level.label} className={`${level.width} mx-auto rounded-2xl border border-cyanMist/20 bg-gradient-to-r from-fjord/95 via-inkBlue/95 to-midnight/90 p-4 text-center shadow-[0_0_24px_rgba(111,214,255,0.08)] transition duration-500 hover:border-auroraViolet/60`}>
                <p className="text-lg font-extrabold uppercase tracking-[0.24em] text-bone">{level.label}</p>
                <p className="mt-2 text-xs leading-5 text-steel">{locale === 'es' ? level.es : level.en}</p>
                {index < pyramidLevels.length - 1 ? <div className="mx-auto mt-3 h-3 w-px bg-auroraViolet/50" /> : null}
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-[1.4rem] border border-auroraViolet/45 bg-auroraViolet/12 p-4 text-center shadow-aurora lg:absolute lg:-right-7 lg:top-1/2 lg:mt-0 lg:w-44 lg:-translate-y-1/2">
            <Network className="mx-auto h-6 w-6 text-cyanMist" />
            <p className="mt-2 text-xs font-bold uppercase tracking-[0.2em] text-bone">ANNiA</p>
            <p className="mt-2 text-xs leading-5 text-steel">{locale === 'es' ? 'Capa transversal de ejecución' : 'Transversal execution layer'}</p>
          </div>
        </div>
      </div>
    </GlassPanel>
  )
}

function AutomotiveServices() {
  const { t } = useI18n()

  return (
    <div>
      <SectionHeader eyebrow={t(actionCopy.automotive.servicesEyebrow)} title={t(actionCopy.automotive.servicesTitle)} />
      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service) => {
          const Icon = service.icon
          return (
            <article key={t(service.title)} className="group flex min-h-full flex-col rounded-[1.7rem] border border-white/10 bg-white/[0.045] p-5 transition duration-300 hover:-translate-y-1 hover:border-auroraViolet/55 hover:bg-auroraViolet/10">
              <div className="flex items-start justify-between gap-4">
                <div className="rounded-2xl border border-cyanMist/25 bg-cyanMist/10 p-3 text-cyanMist transition group-hover:border-auroraViolet/45 group-hover:text-auroraViolet">
                  <Icon className="h-6 w-6" />
                </div>
                <ArrowRight className="h-5 w-5 text-steel transition group-hover:translate-x-1 group-hover:text-auroraViolet" />
              </div>
              <h3 className="mt-5 text-xl font-semibold tracking-[-0.03em] text-bone">{t(service.title)}</h3>
              <p className="mt-3 text-sm leading-7 text-steel">{t(service.description)}</p>
              <div className="mt-5 grid gap-3 text-sm leading-6">
                <p className="rounded-2xl border border-white/8 bg-midnight/35 p-3 text-arctic">{t(service.audience)}</p>
                <p className="rounded-2xl border border-white/8 bg-midnight/35 p-3 text-steel">{t(service.outcome)}</p>
              </div>
              <div className="mt-auto pt-5">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-cyanMist">{t(service.cta)} <ArrowRight className="h-4 w-4" /></span>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}

function DecisionFlow() {
  const { locale } = useI18n()
  const items = locale === 'es'
    ? ['Reto ancla', 'Mapa de capacidades', 'Brechas', 'Pilotos', 'Evidencia', 'Decisión']
    : ['Anchor challenge', 'Capability map', 'Gaps', 'Pilots', 'Evidence', 'Decision']
  const outcomes = locale === 'es' ? ['Compra', 'Inversión', 'Escalamiento', 'Rediseño'] : ['Procurement', 'Investment', 'Scaling', 'Redesign']

  return (
    <GlassPanel className="overflow-hidden p-6 md:p-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.32em] text-auroraViolet">{locale === 'es' ? 'De reto a decisión' : 'From challenge to decision'}</p>
          <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-bone md:text-3xl">{locale === 'es' ? 'Un piloto no debe terminar en una presentación.' : 'A pilot should not end in a presentation.'}</h3>
          <p className="mt-3 max-w-2xl leading-8 text-steel">{locale === 'es' ? 'Debe terminar en una decisión clara: comprar, invertir, escalar o rediseñar con evidencia.' : 'It should end in a clear decision: procure, invest, scale or redesign with evidence.'}</p>
        </div>
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-cyanMist/30 bg-cyanMist/10 px-4 py-2 text-sm font-bold text-cyanMist">
          <Milestone className="h-4 w-4" />
          {locale === 'es' ? 'Ruta de 90 días' : '90-day pathway'}
        </div>
      </div>
      <div className="mt-8 grid gap-3 md:grid-cols-6">
        {items.map((item, index) => (
          <div key={item} className="relative rounded-2xl border border-white/10 bg-midnight/45 p-4">
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-steel">0{index + 1}</span>
            <p className="mt-3 text-sm font-semibold text-bone">{item}</p>
            {index < items.length - 1 ? <div className="absolute -right-3 top-1/2 hidden h-px w-6 bg-auroraViolet/60 md:block" /> : null}
          </div>
        ))}
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-4">
        {outcomes.map((outcome) => <div key={outcome} className="rounded-full border border-auroraViolet/30 bg-auroraViolet/10 px-4 py-3 text-center text-sm font-semibold text-arctic">{outcome}</div>)}
      </div>
    </GlassPanel>
  )
}

function AutomotiveCase() {
  const { t } = useI18n()

  return (
    <section id="automotive" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <div className="grid gap-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_.65fr] lg:items-end">
          <SectionHeader eyebrow={t(actionCopy.automotive.eyebrow)} title={t(actionCopy.automotive.title)} description={t(actionCopy.automotive.description)} />
          <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
            <CTAButton to="/contact">{t(actionCopy.automotive.primary)}</CTAButton>
            <CTAButton to="/contact" variant="secondary">{t(actionCopy.automotive.secondary)}</CTAButton>
          </div>
        </div>

        <AutomotivePyramid />

        <div className="grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
          <GlassPanel className="p-6 md:p-8">
            <h3 className="text-2xl font-semibold tracking-[-0.04em] text-bone">{t(actionCopy.automotive.bottleneckTitle)}</h3>
          </GlassPanel>
          <div className="grid gap-3">
            {actionCopy.automotive.bottleneckPoints.map((point) => (
              <div key={t(point)} className="flex gap-3 rounded-[1.4rem] border border-white/10 bg-white/[0.045] p-4 text-sm leading-7 text-steel">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-cyanMist" />
                <span>{t(point)}</span>
              </div>
            ))}
          </div>
        </div>

        <DecisionFlow />
        <AutomotiveServices />

        <GlassPanel className="relative overflow-hidden p-6 md:p-8">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyanMist/10 blur-3xl" />
          <div className="relative grid gap-8 lg:grid-cols-[.95fr_1.05fr] lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.32em] text-cyanMist">{t(actionCopy.automotive.mobilityTitle)}</p>
              <h3 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-bone">{t(actionCopy.automotive.mobilityQuote)}</h3>
              <p className="mt-5 leading-8 text-steel">{t(actionCopy.automotive.mobilityDescription)}</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[BatteryCharging, Recycle, Truck, Leaf].map((Icon, index) => (
                <div key={index} className="rounded-[1.4rem] border border-white/10 bg-midnight/45 p-5">
                  <Icon className="h-7 w-7 text-auroraViolet" />
                  <p className="mt-4 text-sm font-semibold leading-6 text-bone">
                    {index === 0 && (t({ es: 'Componentes, carga y segunda vida de baterías.', en: 'Components, charging and battery second life.' }))}
                    {index === 1 && (t({ es: 'Materiales circulares e interiores sostenibles.', en: 'Circular materials and sustainable interiors.' }))}
                    {index === 2 && (t({ es: 'Logística limpia, mantenimiento y servicios urbanos.', en: 'Clean logistics, maintenance and urban services.' }))}
                    {index === 3 && (t({ es: 'Trazabilidad, evidencia y contenido local progresivo.', en: 'Traceability, evidence and progressive local content.' }))}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </GlassPanel>

        <GlassPanel className="p-8 md:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_.75fr] lg:items-center">
            <div>
              <h3 className="text-3xl font-semibold tracking-[-0.04em] text-bone">{t(actionCopy.automotive.finalTitle)}</h3>
              <p className="mt-4 leading-8 text-steel">{t(actionCopy.automotive.finalDescription)}</p>
            </div>
            <div className="flex flex-col gap-4">
              <CTAButton to="/contact">{t(actionCopy.automotive.primary)}</CTAButton>
              <CTAButton to="/contact" variant="secondary">{t(actionCopy.automotive.secondary)}</CTAButton>
              <CTAButton to="/contact" variant="ghost">{t({ es: 'Mapear proveedores Tier 2/Tier 3', en: 'Map Tier 2/Tier 3 suppliers' })}</CTAButton>
            </div>
          </div>
        </GlassPanel>
      </div>
    </section>
  )
}

function SectorGrid() {
  const { t } = useI18n()

  return (
    <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <div className="grid gap-10">
        <SectionHeader eyebrow={t(actionCopy.sectors.eyebrow)} title={t(actionCopy.sectors.title)} description={t(actionCopy.sectors.description)} />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {sectors.map((sector) => {
            const Icon = sector.icon
            return (
              <article key={t(sector.title)} className="group relative overflow-hidden rounded-[1.7rem] border border-white/10 bg-white/[0.045] p-5 transition duration-300 hover:-translate-y-1 hover:border-cyanMist/45 hover:bg-cyanMist/10">
                <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-auroraViolet/10 blur-2xl transition group-hover:bg-cyanMist/15" />
                <div className="relative">
                  <Icon className="h-7 w-7 text-cyanMist" />
                  <h3 className="mt-5 text-xl font-semibold tracking-[-0.03em] text-bone">{t(sector.title)}</h3>
                  <p className="mt-3 text-sm leading-7 text-steel">{t(sector.description)}</p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function Action() {
  const { t } = useI18n()

  return (
    <>
      <section className="relative overflow-hidden px-5 pb-16 pt-24 lg:px-8 lg:pb-24 lg:pt-32">
        <div className="absolute inset-0 bg-grid bg-[length:34px_34px] opacity-25" />
        <div className="absolute left-1/2 top-20 h-96 w-96 -translate-x-1/2 rounded-full bg-auroraViolet/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.42em] text-auroraViolet">{t(actionCopy.hero.eyebrow)}</p>
            <h1 className="mt-5 max-w-5xl text-5xl font-semibold tracking-[-0.06em] text-bone md:text-7xl">{t(actionCopy.hero.title)}</h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-steel md:text-xl">{t(actionCopy.hero.description)}</p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <CTAButton to="/contact">{t(actionCopy.hero.primary)}</CTAButton>
              <CTAButton to="#automotive" variant="secondary">{t(actionCopy.hero.secondary)}</CTAButton>
            </div>
          </div>
          <GlassPanel className="relative overflow-hidden p-6 md:p-8">
            <div className="absolute inset-0 bg-grid bg-[length:24px_24px] opacity-20" />
            <div className="relative grid gap-4">
              {[actionCopy.hero.signalOne, actionCopy.hero.signalTwo, actionCopy.hero.signalThree].map((signal, index) => (
                <div key={t(signal)} className={`flex items-center gap-4 rounded-[1.4rem] border p-4 ${index === 2 ? 'border-auroraViolet/50 bg-auroraViolet/14 shadow-aurora' : 'border-white/10 bg-white/[0.045]'}`}>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-cyanMist/30 bg-cyanMist/10 text-cyanMist">0{index + 1}</div>
                  <p className="text-lg font-semibold text-bone">{t(signal)}</p>
                </div>
              ))}
            </div>
          </GlassPanel>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <GlassPanel className="p-8 md:p-10">
          <SectionHeader eyebrow={t(actionCopy.thesis.eyebrow)} title={t(actionCopy.thesis.title)} description={t(actionCopy.thesis.description)} />
        </GlassPanel>
      </section>

      <OperatingModel />
      <AutomotiveCase />
      <SectorGrid />

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <GlassPanel className="p-8 md:p-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_.7fr] lg:items-center">
            <SectionHeader eyebrow={t(actionCopy.finalCta.eyebrow)} title={t(actionCopy.finalCta.title)} description={t(actionCopy.finalCta.description)} />
            <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
              <CTAButton to="/contact">{t(actionCopy.finalCta.primary)}</CTAButton>
              <CTAButton to="/contact" variant="secondary">{t(actionCopy.finalCta.secondary)}</CTAButton>
            </div>
          </div>
        </GlassPanel>
      </section>
    </>
  )
}
