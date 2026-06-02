import { ArrowRight, Boxes, Building2, CheckCircle2, Factory, Fish, GraduationCap, Hammer, Mountain, Network, PackageCheck, Recycle, ShieldCheck, TimerReset, Waves, Zap, type LucideIcon } from 'lucide-react'
import { CTAButton } from '../components/CTAButton'
import { GlassPanel } from '../components/GlassPanel'
import { SectionHeader } from '../components/SectionHeader'
import { useI18n } from '../i18n/I18nProvider'
import type { LocalizedString } from '../i18n/translations'

type ActionCard = {
  title: LocalizedString
  description: LocalizedString
  why: LocalizedString
  icon: LucideIcon
}

type Sector = {
  title: LocalizedString
  description: LocalizedString
  icon: LucideIcon
}

const pageCopy = {
  hero: {
    eyebrow: { es: 'ANNiA en Acción', en: 'ANNiA in Action' },
    title: { es: 'Dónde entramos. Qué vendemos. Cómo empezamos.', en: 'Where we enter. What we sell. How we start.' },
    description: {
      es: 'Una vista ejecutiva y directa de cómo ANNiA convierte retos industriales en productos de colaboración, pilotos, evidencia y decisiones.',
      en: 'A direct executive view of how ANNiA turns industrial challenges into collaboration products, pilots, evidence and decisions.',
    },
    primary: { es: 'Traer un reto estratégico', en: 'Bring a strategic challenge' },
    secondary: { es: 'Ver productos', en: 'View products' },
  },
  automotive: {
    eyebrow: { es: 'Caso ejecutivo / Industria automotriz', en: 'Executive case / Automotive industry' },
    title: { es: 'De sostenibilidad declarativa a proveeduría sostenible.', en: 'From declarative sustainability to sustainable supply.' },
    description: {
      es: 'ANNiA ayuda a empresas ancla, OEMs, Tier 1 e instituciones a desarrollar proveedores, validar soluciones y activar pilotos que puedan convertirse en compras, inversión o capacidades industriales.',
      en: 'ANNiA helps anchor companies, OEMs, Tier 1 suppliers and institutions develop suppliers, validate solutions and activate pilots that can become procurement, investment or industrial capabilities.',
    },
    primary: { es: 'Diseñar un sprint automotriz', en: 'Design an automotive sprint' },
    secondary: { es: 'Validar producto o servicio', en: 'Validate a product or service' },
  },
  products: {
    eyebrow: { es: 'Qué puede activar ANNiA', en: 'What ANNiA can activate' },
    title: { es: 'Productos ejecutivos para validar, desarrollar y decidir.', en: 'Executive products to validate, develop and decide.' },
    description: {
      es: 'Paquetes concretos para entrar sin fricción: una empresa trae la demanda, ANNiA estructura la ruta y el ecosistema ejecuta con evidencia.',
      en: 'Concrete packages for a low-friction start: a company brings the demand, ANNiA structures the pathway and the ecosystem executes with evidence.',
    },
  },
  flow: {
    title: { es: 'La lógica es simple: reto → validación → decisión.', en: 'The logic is simple: challenge → validation → decision.' },
    description: {
      es: 'Cada producto debe terminar en una salida clara: compra, inversión, escalamiento, alianza o rediseño informado.',
      en: 'Every product should end in a clear output: procurement, investment, scaling, partnership or informed redesign.',
    },
  },
  sectors: {
    eyebrow: { es: 'Otros encajes', en: 'Other fits' },
    title: { es: 'El mismo modelo cabe en industrias con presión de transformación.', en: 'The same model fits industries under transformation pressure.' },
  },
  final: {
    title: { es: '¿Tienes un reto, solución o industria donde ANNiA puede encajar?', en: 'Do you have a challenge, solution or industry where ANNiA could fit?' },
    description: {
      es: 'Empecemos con algo concreto: un sprint, una validación o un mapa de capacidades.',
      en: 'Start with something concrete: a sprint, a validation or a capability map.',
    },
    primary: { es: 'Contactar a ANNiA', en: 'Contact ANNiA' },
  },
}

const products: ActionCard[] = [
  {
    title: { es: 'Automotive Supplier Sprint', en: 'Automotive Supplier Sprint' },
    description: { es: 'Sprint de 90 días para mapear, diagnosticar y activar proveedores alrededor de una demanda real.', en: 'A 90-day sprint to map, diagnose and activate suppliers around real demand.' },
    why: { es: 'Importa porque reduce la conversación a pilotos y decisiones.', en: 'It matters because it reduces conversation into pilots and decisions.' },
    icon: TimerReset,
  },
  {
    title: { es: 'Validación de productos y servicios', en: 'Product and service validation' },
    description: { es: 'Prueba si una solución, tecnología, componente o servicio puede entrar a una cadena real.', en: 'Tests whether a solution, technology, component or service can enter a real chain.' },
    why: { es: 'Importa porque evita vender ideas sin comprador, requisitos ni ruta de piloto.', en: 'It matters because it avoids selling ideas without a buyer, requirements or pilot pathway.' },
    icon: CheckCircle2,
  },
  {
    title: { es: 'Mapeo Tier 2/Tier 3', en: 'Tier 2/Tier 3 mapping' },
    description: { es: 'Identifica capacidades locales, brechas y oportunidades de proveeduría sostenible.', en: 'Identifies local capabilities, gaps and sustainable supply opportunities.' },
    why: { es: 'Importa porque México necesita capacidades propias, no solo manuales de cumplimiento.', en: 'It matters because Mexico needs its own capabilities, not just compliance manuals.' },
    icon: Network,
  },
  {
    title: { es: 'Supplier Readiness Program', en: 'Supplier Readiness Program' },
    description: { es: 'Prepara proveedores para estándares técnicos, comerciales, ESG y de trazabilidad.', en: 'Prepares suppliers for technical, commercial, ESG and traceability standards.' },
    why: { es: 'Importa porque una pyme no escala si no entiende cómo compraría la industria.', en: 'It matters because an SME cannot scale if it does not understand how industry would buy.' },
    icon: ShieldCheck,
  },
  {
    title: { es: 'Evidence Room ESG', en: 'ESG Evidence Room' },
    description: { es: 'Convierte sostenibilidad en evidencia usable para clientes, licitaciones y financiamiento.', en: 'Turns sustainability into usable evidence for customers, tenders and financing.' },
    why: { es: 'Importa porque la evidencia vale más que otro reporte decorativo.', en: 'It matters because evidence is worth more than another decorative report.' },
    icon: PackageCheck,
  },
  {
    title: { es: 'Co-desarrollo de líneas sostenibles', en: 'Sustainable line co-development' },
    description: { es: 'Crea líneas de componentes, materiales o servicios con una empresa ancla y proveedores locales.', en: 'Creates component, material or service lines with an anchor company and local suppliers.' },
    why: { es: 'Importa porque convierte una visión industrial en capacidades comprables.', en: 'It matters because it turns an industrial vision into purchasable capabilities.' },
    icon: Boxes,
  },
]

const sectors: Sector[] = [
  { title: { es: 'Automotriz y electromovilidad', en: 'Automotive and electromobility' }, description: { es: 'Proveeduría, trazabilidad, circularidad y contenido local.', en: 'Supply, traceability, circularity and local content.' }, icon: Factory },
  { title: { es: 'Minería responsable', en: 'Responsible mining' }, description: { es: 'Agua, energía, restauración, proveeduría local y evidencia territorial.', en: 'Water, energy, restoration, local supply and territorial evidence.' }, icon: Mountain },
  { title: { es: 'Acuicultura y alimentos', en: 'Aquaculture and food' }, description: { es: 'Trazabilidad, residuos, cadenas de frío y acceso a mercado.', en: 'Traceability, waste, cold chains and market access.' }, icon: Fish },
  { title: { es: 'Energía', en: 'Energy' }, description: { es: 'Eficiencia, electrificación, almacenamiento y descarbonización.', en: 'Efficiency, electrification, storage and decarbonization.' }, icon: Zap },
  { title: { es: 'Construcción y materiales', en: 'Construction and materials' }, description: { es: 'Materiales circulares, eficiencia y cadenas locales.', en: 'Circular materials, efficiency and local chains.' }, icon: Hammer },
  { title: { es: 'Ciudades', en: 'Cities' }, description: { es: 'Movilidad, residuos, datos urbanos y resiliencia.', en: 'Mobility, waste, urban data and resilience.' }, icon: Building2 },
  { title: { es: 'Economía circular', en: 'Circular economy' }, description: { es: 'Residuos como insumos, simbiosis industrial y nuevos modelos.', en: 'Waste as inputs, industrial symbiosis and new models.' }, icon: Recycle },
  { title: { es: 'Educación y talento', en: 'Education and talent' }, description: { es: 'Retos aplicados para capacidades y empleabilidad.', en: 'Applied challenges for capabilities and employability.' }, icon: GraduationCap },
  { title: { es: 'Territorios productivos', en: 'Productive territories' }, description: { es: 'Empresas, instituciones, capital y comunidades en ejecución.', en: 'Companies, institutions, capital and communities in execution.' }, icon: Waves },
]

function ProductCard({ product }: { product: ActionCard }) {
  const { t } = useI18n()
  const Icon = product.icon

  return (
    <article className="group flex min-h-full flex-col rounded-[1.45rem] border border-white/10 bg-white/[0.045] p-5 transition duration-300 hover:-translate-y-1 hover:border-auroraViolet/55 hover:bg-auroraViolet/10">
      <div className="flex items-center justify-between gap-4">
        <div className="rounded-2xl border border-cyanMist/25 bg-cyanMist/10 p-3 text-cyanMist transition group-hover:border-auroraViolet/50 group-hover:text-auroraViolet">
          <Icon className="h-6 w-6" />
        </div>
        <ArrowRight className="h-5 w-5 text-steel transition group-hover:translate-x-1 group-hover:text-auroraViolet" />
      </div>
      <h3 className="mt-5 text-xl font-semibold tracking-[-0.03em] text-bone">{t(product.title)}</h3>
      <p className="mt-3 text-sm leading-7 text-steel">{t(product.description)}</p>
      <p className="mt-4 rounded-2xl border border-white/8 bg-midnight/35 p-3 text-sm leading-6 text-arctic">{t(product.why)}</p>
    </article>
  )
}

function CompactFlow() {
  const { locale, t } = useI18n()
  const steps = locale === 'es' ? ['Reto', 'Mapa', 'Validación', 'Evidencia', 'Decisión'] : ['Challenge', 'Map', 'Validation', 'Evidence', 'Decision']

  return (
    <GlassPanel className="p-6 md:p-8">
      <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
        <div>
          <h3 className="text-2xl font-semibold tracking-[-0.04em] text-bone">{t(pageCopy.flow.title)}</h3>
          <p className="mt-3 leading-7 text-steel">{t(pageCopy.flow.description)}</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-5">
          {steps.map((step, index) => (
            <div key={step} className="relative rounded-2xl border border-white/10 bg-midnight/45 px-4 py-4 text-center text-sm font-semibold text-bone">
              <span className="mb-2 block text-xs font-bold tracking-[0.24em] text-auroraViolet">0{index + 1}</span>
              {step}
              {index < steps.length - 1 ? <span className="absolute -right-2 top-1/2 hidden h-px w-4 bg-cyanMist/60 sm:block" /> : null}
            </div>
          ))}
        </div>
      </div>
    </GlassPanel>
  )
}

function SectorGrid() {
  const { t } = useI18n()

  return (
    <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <div className="grid gap-8">
        <SectionHeader eyebrow={t(pageCopy.sectors.eyebrow)} title={t(pageCopy.sectors.title)} />
        <div className="grid gap-4 md:grid-cols-3">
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

export function Action() {
  const { t } = useI18n()

  return (
    <>
      <section className="relative overflow-hidden px-5 pb-10 pt-20 lg:px-8 lg:pt-28">
        <div className="absolute inset-0 bg-grid bg-[length:34px_34px] opacity-20" />
        <div className="absolute left-1/2 top-20 h-80 w-80 -translate-x-1/2 rounded-full bg-auroraViolet/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl">
          <div className="flex flex-col gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-4xl">
              <p className="text-xs font-bold uppercase tracking-[0.42em] text-auroraViolet">{t(pageCopy.hero.eyebrow)}</p>
              <h1 className="mt-4 text-4xl font-semibold tracking-[-0.05em] text-bone md:text-6xl">{t(pageCopy.hero.title)}</h1>
              <p className="mt-5 max-w-3xl text-base leading-8 text-steel md:text-lg">{t(pageCopy.hero.description)}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:pb-1">
              <CTAButton to="/contact">{t(pageCopy.hero.primary)}</CTAButton>
              <CTAButton to="#products" variant="secondary">{t(pageCopy.hero.secondary)}</CTAButton>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <GlassPanel className="p-6 md:p-8">
          <div className="grid gap-6 lg:grid-cols-[1.05fr_.75fr] lg:items-center">
            <SectionHeader eyebrow={t(pageCopy.automotive.eyebrow)} title={t(pageCopy.automotive.title)} description={t(pageCopy.automotive.description)} />
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <CTAButton to="/contact">{t(pageCopy.automotive.primary)}</CTAButton>
              <CTAButton to="/contact" variant="secondary">{t(pageCopy.automotive.secondary)}</CTAButton>
            </div>
          </div>
        </GlassPanel>
      </section>

      <section id="products" className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <div className="grid gap-8">
          <SectionHeader eyebrow={t(pageCopy.products.eyebrow)} title={t(pageCopy.products.title)} description={t(pageCopy.products.description)} />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => <ProductCard key={t(product.title)} product={product} />)}
          </div>
          <CompactFlow />
        </div>
      </section>

      <SectorGrid />

      <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <GlassPanel className="p-7 md:p-10">
          <div className="grid gap-6 lg:grid-cols-[1fr_.45fr] lg:items-center">
            <div>
              <h2 className="text-3xl font-semibold tracking-[-0.04em] text-bone md:text-4xl">{t(pageCopy.final.title)}</h2>
              <p className="mt-4 leading-8 text-steel">{t(pageCopy.final.description)}</p>
            </div>
            <CTAButton to="/contact">{t(pageCopy.final.primary)}</CTAButton>
          </div>
        </GlassPanel>
      </section>
    </>
  )
}
