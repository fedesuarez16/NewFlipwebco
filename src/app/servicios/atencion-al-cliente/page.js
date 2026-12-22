'use client'
import { useState } from 'react'
import { motion, MotionConfig } from 'framer-motion'
import { Hanken_Grotesk } from 'next/font/google'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import FooterSection from '@/components/FooterSection'
import SupportLiveCase from '@/components/SupportLiveCase'
import SupportStreams from '@/components/SupportStreams'
import SupportCapabilities from '@/components/SupportCapabilities'
import SupportAgentConsole from '@/components/SupportAgentConsole'
import SupportWorkspace from '@/components/SupportWorkspace'
import SupportHandoff from '@/components/SupportHandoff'
import SupportProactive from '@/components/SupportProactive'
import SupportKnowledge from '@/components/SupportKnowledge'
import SupportIndustries from '@/components/SupportIndustries'
import SupportRules from '@/components/SupportRules'
import SupportPulse from '@/components/SupportPulse'
import { ACCENT, INK, BODY, MUTED, LINE, FOCUS } from '@/components/SupportUI'

const hanken = Hanken_Grotesk({ subsets: ['latin'], display: 'swap' })

const WHATSAPP_URL = 'https://api.whatsapp.com/send?phone=5491133370937'
const WRAP = 'max-w-7xl mx-auto px-6 lg:px-8'
const SECTION = 'pt-28 lg:pt-44'
const H2 = 'text-4xl lg:text-[3.4rem] font-light leading-[1.06] tracking-[-0.03em]'

const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
}

/* La comparación es el corazón de la sección del problema: misma consulta,
   dos operaciones distintas. */
const comparison = [
  {
    moment: 'Entra una consulta un sábado a las 21:40',
    before: 'Queda sin leer hasta el lunes a la mañana.',
    after: 'Se responde en el momento, con el dato real del sistema.',
  },
  {
    moment: 'El cliente pregunta dónde está su pedido',
    before: 'Alguien abre el ERP, busca, copia y pega. Diez minutos.',
    after: 'El agente consulta el ERP y responde con la fecha de entrega.',
  },
  {
    moment: 'Pide cambiar la dirección de envío',
    before: 'Se abre un ticket y se resuelve al día siguiente, si se acuerdan.',
    after: 'Se verifica con el transportista y se ejecuta el cambio ahí mismo.',
  },
  {
    moment: 'Dos clientes hacen la misma pregunta',
    before: 'Reciben dos respuestas distintas según a quién le tocó.',
    after: 'Reciben la misma respuesta aprobada, en cualquier canal.',
  },
  {
    moment: 'Llega un reclamo por un producto roto',
    before: 'Se mezcla con las otras cuarenta consultas de la cola.',
    after: 'Se deriva a una persona en el acto, con el caso ya armado.',
  },
]

const timeline = [
  {
    duration: 'Semanas 1 y 2',
    title: 'Leemos tus conversaciones',
    desc: 'Agrupamos los tickets, chats y mails de los últimos meses por tipo. Arrancamos con lo que la gente pregunta de verdad.',
  },
  {
    duration: 'Semanas 2 y 3',
    title: 'Escribimos las respuestas',
    desc: 'Una respuesta aprobada por consulta y las reglas de derivación. Sin esa fuente única, la IA completa inventando.',
  },
  {
    duration: 'Semanas 3 a 6',
    title: 'Construimos y conectamos',
    desc: 'Enchufamos los agentes a tus canales y sistemas, y los probamos con casos reales antes de abrirlos al público.',
  },
  {
    duration: 'Todas las semanas',
    title: 'Medimos y ajustamos',
    desc: 'Revisamos qué se derivó de más, qué se respondió mal y qué consulta nueva apareció.',
  },
]

const ourWork = [
  'Analizar tus conversaciones y ordenarlas por tipo',
  'Redactar las respuestas con el tono de tu marca',
  'Diseñar las reglas de derivación con tu equipo',
  'Desarrollar los agentes y las integraciones',
  'Capacitar a las personas que van a usarlo',
  'Controlar la calidad y ajustar cada semana',
]

const yourWork = [
  'Una persona de referencia que conozca la operación',
  'Acceso a las conversaciones y a los sistemas a conectar',
  'Tu aprobación de las respuestas antes de publicarlas',
]

const integrations = [
  { group: 'Canales', items: 'WhatsApp Business, Instagram, Messenger, chat web, Gmail y Outlook' },
  { group: 'Mesa de ayuda y CRM', items: 'Zendesk, Freshdesk y HubSpot' },
  { group: 'Ventas y cobros', items: 'Shopify, Tiendanube y Mercado Pago' },
  { group: 'Todo lo demás', items: 'ERP, agenda o sistema propio, por API o webhooks' },
]

const deliverables = [
  'Mapa de consultas con volumen y prioridad por tipo',
  'Base de conocimiento única, escrita y aprobada',
  'Reglas de derivación y permisos del agente',
  'Agentes de IA funcionando en tus canales',
  'Integración con tus sistemas y tu mesa de ayuda',
  'Panel de resolución, tiempos y satisfacción',
]

const faqs = [
  {
    q: '¿Quién mantiene el sistema una vez que funciona?',
    a: 'Nosotros. Revisamos conversaciones reales todas las semanas, corregimos lo que se respondió mal y sumamos las consultas nuevas. Tu equipo no necesita saber de IA ni tener un área técnica.',
  },
  {
    q: '¿Qué pasa si el agente no sabe algo?',
    a: 'Deriva. Nunca inventa. Esa es la diferencia entre un sistema que se puede poner en producción y una demo que impresiona en una reunión. Si la consulta no está cubierta por la base de conocimiento o el agente no tiene certeza, el caso pasa a una persona con todo el contexto ya armado.',
  },
  {
    q: '¿Tengo que cambiar mi mesa de ayuda o mis canales?',
    a: 'No. El sistema se conecta a lo que ya usás: tu Zendesk, tu WhatsApp Business, tu casilla de mail. Pedirte que migres de herramientas al mismo tiempo que automatizás es sumar un riesgo que no hace falta correr.',
  },
  {
    q: '¿Cuánto tarda en estar funcionando?',
    a: 'Entre 4 y 6 semanas desde el arranque, según cuántos canales y sistemas haya que conectar. Las primeras dos son de análisis y no se escribe código: es la parte que define si el resto funciona.',
  },
  {
    q: 'Recibo pocas consultas por mes. ¿Me sirve igual?',
    a: 'Puede que no, y te lo vamos a decir en la primera llamada. Por debajo de cierto volumen el proyecto no se paga solo y te conviene ordenar el proceso antes de automatizarlo. Preferimos perder el proyecto antes que venderte algo que no te sirve.',
  },
  {
    q: '¿Puedo escribirles primero a mis clientes por WhatsApp?',
    a: 'Sí, con reglas. WhatsApp exige que la persona haya aceptado recibir mensajes y que los avisos usen plantillas aprobadas por Meta, que se cobran aparte. Nosotros armamos las plantillas, gestionamos la aprobación y dejamos resuelta la baja para quien no quiera recibir más.',
  },
]

/* Título a la izquierda, bajada a la derecha apoyada en la misma línea. */
function Heading({ title, children }) {
  return (
    <motion.div {...reveal} className="grid lg:grid-cols-[1.25fr_1fr] gap-6 lg:gap-20 items-end mb-12 lg:mb-20">
      <h2 className={H2} style={{ textWrap: 'balance' }}>{title}</h2>
      {children && <p className="text-lg font-light leading-relaxed" style={{ color: BODY }}>{children}</p>}
    </motion.div>
  )
}

function Lines({ items }) {
  return (
    <ul>
      {items.map((x) => (
        <li key={x} className="py-4 border-t text-base leading-snug" style={{ borderColor: LINE, color: BODY }}>{x}</li>
      ))}
    </ul>
  )
}

function Feature({ title, text, points, children }) {
  return (
    <motion.div {...reveal} className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-20 items-start py-14 lg:py-20 border-t" style={{ borderColor: LINE }}>
      <div>
        <h3 className="text-2xl lg:text-[2rem] font-light leading-[1.15] tracking-[-0.02em]" style={{ textWrap: 'balance' }}>{title}</h3>
        <p className="mt-5 mb-8 text-base lg:text-lg font-light leading-relaxed" style={{ color: BODY }}>{text}</p>
        <Lines items={points} />
      </div>
      <div className="min-w-0">{children}</div>
    </motion.div>
  )
}

function Faq({ item }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-t" style={{ borderColor: LINE }}>
      <h3>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className={`w-full flex items-start justify-between gap-6 text-left py-6 text-lg lg:text-xl font-light leading-snug ${FOCUS}`}
        >
          {item.q}
          <svg className={`w-5 h-5 mt-1 flex-shrink-0 transition-transform duration-300 ${open ? 'rotate-45' : ''}`} fill="none" stroke={open ? ACCENT : MUTED} strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" d="M12 5v14M5 12h14" />
          </svg>
        </button>
      </h3>
      {open && <p className="pb-8 pr-10 text-base leading-relaxed max-w-2xl" style={{ color: BODY }}>{item.a}</p>}
    </div>
  )
}

function Cta({ children }) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      className={`inline-block rounded-full px-7 py-3.5 text-base font-medium bg-[#F2EFEA] text-[#0A0A0A] hover:bg-white transition-colors ${FOCUS}`}
    >
      {children}
    </a>
  )
}

const LINK = `text-base underline underline-offset-8 decoration-[#4A4642] hover:decoration-[#F2EFEA] transition-colors ${FOCUS}`

export default function AtencionAlClientePage() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />

      <main className={`${hanken.className} min-h-screen overflow-x-clip pb-28 lg:pb-44`} style={{ background: '#0A0A0A', color: INK }}>

        {/* ── HERO ── */}
        <section className="pt-28 lg:pt-36">
          <div className={`${WRAP} grid lg:grid-cols-[minmax(0,1fr)_420px] gap-14 lg:gap-20 items-center`}>
            <div>
              <h1 className="text-[2.75rem] sm:text-6xl lg:text-[4.75rem] font-light leading-[1.03] tracking-[-0.035em]" style={{ textWrap: 'balance' }}>
                Automatizá la atención al cliente de tu empresa
              </h1>
              <p className="mt-8 text-lg lg:text-xl font-light leading-relaxed max-w-xl" style={{ color: BODY }}>
                Agentes de IA conectados a tus sistemas. Los construimos y los mantenemos nosotros.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
                <Cta>Agendar diagnóstico gratuito</Cta>
                <a href="#como-trabajamos" className={LINK}>Cómo trabajamos</a>
              </div>
            </div>
            <SupportLiveCase />
          </div>
          <div className="mt-14 lg:mt-20"><SupportStreams /></div>
        </section>

        {/* ── BANDEJA: primer mockup grande, apenas termina el hero ── */}
        <section className="pt-16 lg:pt-24">
          <div className={WRAP}>
            <motion.div {...reveal}>
              <h2 className={`${H2} mb-10 lg:mb-14`} style={{ textWrap: 'balance' }}>Todos tus canales en una sola bandeja</h2>
              <SupportWorkspace />
            </motion.div>
          </div>
        </section>

        {/* ── QUÉ CONSTRUIMOS (destino de "Servicios" en el menú) ── */}
        <section id="servicios" className={SECTION}>
          <div className={WRAP}>
            <Heading title="Lo que podemos construir para tu empresa">
              Tocá una función y mirá la conversación. Las pantallas usan datos de ejemplo.
            </Heading>
            <SupportCapabilities />
          </div>
        </section>

        {/* ── EN ACCIÓN ── */}
        <section className={SECTION}>
          <div className={WRAP}>
            <Heading title="Un bot responde. Un agente resuelve.">
              A la derecha, lo que hace en tus sistemas mientras conversa.
            </Heading>
            <motion.div {...reveal}><SupportAgentConsole /></motion.div>
          </div>
        </section>

        {/* ── EL PROBLEMA ── */}
        <section className={SECTION}>
          <div className={WRAP}>
            <Heading title="No es que tu equipo atienda mal. Es que atiende de a uno.">
              Sumar gente para contestar lo mismo sale caro y no mejora la respuesta. Esta es la misma situación, antes y después de trabajar juntos.
            </Heading>
            <div className="hidden md:grid md:grid-cols-[1.1fr_1fr_1fr] gap-10 pb-4 text-sm" style={{ color: MUTED }}>
              <span>Situación</span>
              <span>Hoy</span>
              <span style={{ color: ACCENT }}>Con el servicio</span>
            </div>
            {comparison.map((row) => (
              <motion.div key={row.moment} {...reveal} className="grid md:grid-cols-[1.1fr_1fr_1fr] gap-3 md:gap-10 py-7 border-t" style={{ borderColor: LINE }}>
                <h3 className="text-xl font-light leading-snug">{row.moment}</h3>
                <p className="text-base leading-relaxed" style={{ color: MUTED }}><span className="md:hidden">Hoy: </span>{row.before}</p>
                <p className="text-base leading-relaxed"><span className="md:hidden" style={{ color: ACCENT }}>Con el servicio: </span>{row.after}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── CÓMO TRABAJAMOS (destino de "Proceso" en el menú) ── */}
        <section id="como-trabajamos" className={SECTION}>
          <div className={WRAP}>
            <Heading title="Contratás un equipo que lo resuelve, no otro software para configurar.">
              Funcionando en 4 a 6 semanas. Las dos primeras no se escribe código: ordenamos qué contesta tu empresa y con qué criterio.
            </Heading>
            <ol>
              {timeline.map((t) => (
                <motion.li key={t.title} {...reveal} className="grid md:grid-cols-[180px_1.2fr_1fr] gap-3 md:gap-10 py-8 lg:py-10 border-t items-baseline" style={{ borderColor: LINE }}>
                  <span className="text-base" style={{ color: MUTED }}>{t.duration}</span>
                  <h3 className="text-2xl lg:text-4xl font-light leading-tight tracking-[-0.025em]">{t.title}</h3>
                  <p className="text-base leading-relaxed" style={{ color: BODY }}>{t.desc}</p>
                </motion.li>
              ))}
            </ol>
            <motion.div {...reveal} className="mt-16 lg:mt-24 grid lg:grid-cols-[2fr_1fr] gap-14 lg:gap-20">
              <div>
                <h3 className="text-2xl font-light tracking-tight mb-7">De esto nos ocupamos nosotros</h3>
                <div className="grid sm:grid-cols-2 sm:gap-x-10">
                  <Lines items={ourWork.slice(0, 3)} />
                  <Lines items={ourWork.slice(3)} />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-light tracking-tight mb-7">Esto necesitamos de tu empresa</h3>
                <Lines items={yourWork} />
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── PUERTAS ADENTRO ── */}
        <section className={SECTION}>
          <div className={WRAP}>
            <Heading title="Lo que cambia para tu equipo" />
            <Feature
              title="Los casos difíciles llegan armados"
              text="Cuando algo necesita criterio humano, la persona no empieza de cero. Lee un resumen, elige el tono y envía."
              points={['Detecta enojo, urgencia y reclamos repetidos', 'Asigna a la persona correcta según el tema', 'El cliente no tiene que contar todo otra vez']}
            >
              <SupportHandoff />
            </Feature>
            <Feature
              title="Tus clientes se enteran antes de preguntar"
              text="Buena parte de las consultas son gente que quiere saber algo que tu sistema ya sabe. El agente lo cuenta primero y atiende a quien responde."
              points={['Demoras, turnos, vencimientos y reposición de stock', 'Cada respuesta sigue en la misma conversación', 'Solo a clientes que aceptaron recibir avisos']}
            >
              <SupportProactive />
            </Feature>
            <Feature
              title="Nada nuevo se publica sin tu visto bueno"
              text="Cuando una pregunta se repite y no tiene respuesta aprobada, el agente la junta, propone un texto y espera."
              points={['Una corrección vale para todos los canales a la vez', 'Ves qué le falta explicar a tu web o a tu local']}
            >
              <SupportKnowledge />
            </Feature>
            <Feature
              title="Resultados que podés mostrar en una reunión de dirección"
              text="Medimos cómo atiende hoy tu empresa antes de tocar nada, y comparamos todo contra ese punto de partida."
              points={['Tiempo de respuesta y de resolución por canal', 'Qué se resuelve solo y qué se deriva más', 'Satisfacción por tipo de consulta']}
            >
              <SupportPulse />
            </Feature>
          </div>
        </section>

        {/* ── POR RUBRO ── */}
        <section className={SECTION}>
          <div className={WRAP}>
            <Heading title="Cada empresa recibe consultas distintas">
              Por eso no instalamos un bot genérico. Estos son ejemplos de lo que se resuelve en cada rubro.
            </Heading>
            <motion.div {...reveal}><SupportIndustries /></motion.div>
          </div>
        </section>

        {/* ── LÍMITES ── */}
        <section className={SECTION}>
          <div className={WRAP}>
            <Heading title="Nadie automatiza el 100%. Vos decidís hasta dónde llega.">
              Definimos con vos qué resuelve solo, qué necesita tu permiso y qué va directo a una persona. Queda escrito antes de salir a producción.
            </Heading>
            <motion.div {...reveal}><SupportRules /></motion.div>
          </div>
        </section>

        {/* ── ENTREGABLES E INTEGRACIONES ── */}
        <section className={SECTION}>
          <div className={`${WRAP} grid lg:grid-cols-2 gap-16 lg:gap-20`}>
            <div>
              <h2 className="text-3xl lg:text-4xl font-light tracking-[-0.025em] mb-9">Qué le queda a tu empresa</h2>
              <Lines items={deliverables} />
            </div>
            <div>
              <h2 className="text-3xl lg:text-4xl font-light tracking-[-0.025em] mb-9">Se conecta a lo que ya usás</h2>
              <dl>
                {integrations.map((x) => (
                  <div key={x.group} className="grid sm:grid-cols-[180px_1fr] gap-1 sm:gap-6 py-4 border-t" style={{ borderColor: LINE }}>
                    <dt>{x.group}</dt>
                    <dd className="leading-relaxed" style={{ color: BODY }}>{x.items}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* ── PREGUNTAS ── */}
        <section className={SECTION}>
          <div className={`${WRAP} grid lg:grid-cols-[1fr_1.6fr] gap-10 lg:gap-20 items-start`}>
            <h2 className={`${H2} lg:sticky lg:top-32`} style={{ textWrap: 'balance' }}>Las dudas razonables antes de firmar</h2>
            <div className="border-b" style={{ borderColor: LINE }}>
              {faqs.map((item) => <Faq key={item.q} item={item} />)}
            </div>
          </div>
        </section>

        {/* ── CONTACTO ── */}
        <section id="contacto" className={SECTION}>
          <div className={WRAP}>
            <h2 className="text-[2.75rem] sm:text-6xl lg:text-[6rem] font-light leading-[1.02] tracking-[-0.04em] max-w-5xl" style={{ textWrap: 'balance' }}>
              Contanos cómo atiende tu empresa hoy
            </h2>
            <div className="mt-10 lg:mt-14 grid lg:grid-cols-[1.25fr_1fr] gap-10 lg:gap-20 items-end">
              <p className="text-lg lg:text-xl font-light leading-relaxed max-w-2xl" style={{ color: BODY }}>
                En una llamada de 30 minutos revisamos el volumen y los tipos de consulta que recibe tu equipo, y te decimos qué se puede resolver solo. Sin costo: si no vemos una oportunidad clara, te lo decimos.
              </p>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
                <Cta>Agendar por WhatsApp</Cta>
                <Link href="/#servicios" className={LINK}>Ver todos los servicios</Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <FooterSection />
    </MotionConfig>
  )
}
