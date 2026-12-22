'use client'
import { useState } from 'react'
import { motion, AnimatePresence, MotionConfig } from 'framer-motion'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import FooterSection from '@/components/FooterSection'
import SupportWorkspace from '@/components/SupportWorkspace'
import SupportCapabilities from '@/components/SupportCapabilities'
import SupportAgentConsole from '@/components/SupportAgentConsole'
import SupportHandoff from '@/components/SupportHandoff'
import SupportProactive from '@/components/SupportProactive'
import SupportKnowledge from '@/components/SupportKnowledge'
import SupportRules from '@/components/SupportRules'
import SupportIndustries from '@/components/SupportIndustries'
import SupportPulse from '@/components/SupportPulse'
import { Check, ACCENT, INK, BODY, MUTED as SOFT, LINE, CREAM } from '@/components/SupportUI'

const WHATSAPP_URL = 'https://api.whatsapp.com/send?phone=5491133370937'

const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
}

/* La comparación es el corazón de la sección del problema: misma consulta,
   dos operaciones distintas. */
const comparison = [
  {
    moment: 'Entra una consulta un sábado a las 21:40',
    before: 'Queda sin leer hasta el lunes a la mañana.',
    after: 'Se responde a los 40 segundos, con el dato real del sistema.',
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

function Faq({ item, index }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="border-b"
      style={{ borderColor: LINE }}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full flex items-start justify-between gap-6 text-left py-6 group"
      >
        <span
          className="text-base lg:text-lg font-semibold leading-snug transition-colors"
          style={{ color: open ? ACCENT : INK }}
        >
          {item.q}
        </span>
        <span
          className="w-6 h-6 rounded-full border flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors"
          style={{ borderColor: open ? 'rgba(6,182,212,0.5)' : LINE }}
        >
          <motion.svg
            className="w-3 h-3"
            fill="none"
            stroke={open ? ACCENT : SOFT}
            strokeWidth={2.5}
            viewBox="0 0 24 24"
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.25 }}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </motion.svg>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-6 pr-12 text-sm lg:text-base leading-relaxed" style={{ color: BODY }}>
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function Heading({ title, accent, children, className = '' }) {
  return (
    <motion.div {...reveal} className={`max-w-2xl ${className}`}>
      <h2 className="text-3xl lg:text-4xl font-bold leading-tight tracking-tight" style={{ color: INK, textWrap: 'balance' }}>
        {title}
        {accent && (
          <>
            {' '}
            <span className="font-display font-normal italic" style={{ color: SOFT }}>{accent}</span>
          </>
        )}
      </h2>
      {children && <p className="mt-4 text-base leading-relaxed" style={{ color: BODY }}>{children}</p>}
    </motion.div>
  )
}

/* Texto + mockup. `flip` pone el mockup a la izquierda en desktop. */
function Feature({ title, text, points, flip = false, children }) {
  return (
    <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
      <motion.div {...reveal} className={flip ? 'lg:order-2' : ''}>
        <h3 className="text-2xl lg:text-3xl font-bold leading-tight tracking-tight" style={{ color: INK, textWrap: 'balance' }}>{title}</h3>
        <p className="mt-4 text-base leading-relaxed" style={{ color: BODY }}>{text}</p>
        <ul className="mt-6 space-y-3">
          {points.map((p) => (
            <li key={p} className="flex gap-3 text-sm leading-relaxed" style={{ color: BODY }}>
              <Check className="w-4 h-4 mt-1" />{p}
            </li>
          ))}
        </ul>
      </motion.div>
      <motion.div {...reveal} className="min-w-0">{children}</motion.div>
    </div>
  )
}

export default function AtencionAlClientePage() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar theme="light" />

      <main style={{ background: '#FFFFFF', minHeight: '100vh' }}>

        {/* ── HERO ── */}
        <section className="pt-32 pb-20 px-6" style={{ background: `linear-gradient(180deg, #FFFFFF 45%, ${CREAM} 100%)` }}>
          <div className="max-w-6xl mx-auto">
            <nav aria-label="Ruta" className="flex items-center gap-2 text-xs mb-10" style={{ color: SOFT }}>
              <Link href="/" className="transition-colors hover:text-[#0A0A0A]">Flipwebco</Link>
              <span>/</span>
              <Link href="/#servicios" className="transition-colors hover:text-[#0A0A0A]">Servicios</Link>
              <span>/</span>
              <span style={{ color: BODY }}>Atención al cliente</span>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="max-w-4xl"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight" style={{ color: INK, textWrap: 'balance' }}>
                Automatizamos la atención al cliente de tu empresa.{' '}
                <span className="font-display font-normal italic" style={{ color: SOFT }}>
                  Nos ocupamos de punta a punta.
                </span>
              </h1>
              <p className="mt-6 text-base lg:text-lg leading-relaxed max-w-2xl" style={{ color: BODY }}>
                Relevamos qué te consultan, construimos los agentes de IA, los conectamos a tus sistemas y los ajustamos todas las semanas. Tu equipo se dedica a los casos que necesitan una persona.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#contacto" className="text-white font-semibold px-6 py-3 rounded-lg transition-colors text-sm bg-[#0A0A0A] hover:bg-[#2A2A2A]">
                  Agendar diagnóstico gratuito
                </a>
                <a
                  href="#como-funciona"
                  className="border font-semibold px-6 py-3 rounded-lg transition-colors text-sm hover:border-[#0A0A0A] hover:text-[#0A0A0A]"
                  style={{ borderColor: LINE, color: BODY }}
                >
                  Ver cómo trabajamos
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mt-14"
            >
              <SupportWorkspace />
              <p className="mt-4 text-xs" style={{ color: SOFT }}>
                Así se ve la atención de una empresa con el servicio funcionando. Elegí una conversación. Las pantallas de esta página son demostraciones con datos de ejemplo.
              </p>
            </motion.div>
          </div>
        </section>

        {/* ── EL PROBLEMA ── */}
        <section className="py-24 px-6">
          <div className="max-w-5xl mx-auto">
            <Heading title="No es que tu equipo atienda mal." accent="Es que atiende de a uno." className="mb-12">
              Sumar gente para contestar lo mismo sale caro y no mejora la respuesta. Esta es la misma situación, antes y después de trabajar juntos.
            </Heading>

            <div className="hidden md:grid md:grid-cols-3 gap-8 pb-4 text-sm font-semibold">
              <span />
              <span style={{ color: SOFT }}>Hoy</span>
              <span style={{ color: ACCENT }}>Con el servicio</span>
            </div>
            {comparison.map((row) => (
              <motion.div key={row.moment} {...reveal} className="grid md:grid-cols-3 gap-3 md:gap-8 py-6 border-t" style={{ borderColor: LINE }}>
                <h3 className="text-base font-semibold leading-snug" style={{ color: INK }}>{row.moment}</h3>
                <p className="text-sm leading-relaxed" style={{ color: SOFT }}>
                  <span className="md:hidden font-semibold">Hoy: </span>{row.before}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: INK }}>
                  <span className="md:hidden font-semibold" style={{ color: ACCENT }}>Con el servicio: </span>{row.after}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── CÓMO TRABAJAMOS ── */}
        <section id="como-funciona" className="py-24 px-6 scroll-mt-16 border-t" style={{ borderColor: LINE }}>
          <div className="max-w-5xl mx-auto">
            <Heading title="Contratás un equipo que lo resuelve." accent="No otro software para configurar." className="mb-14">
              Funcionando en 4 a 6 semanas. Las dos primeras no se escribe código: ordenamos qué contesta tu empresa y con qué criterio.
            </Heading>
            <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
              {timeline.map((item) => (
                <motion.li key={item.title} {...reveal} className="border-t-2 pt-5" style={{ borderColor: ACCENT }}>
                  <div className="text-sm font-medium" style={{ color: ACCENT }}>{item.duration}</div>
                  <h3 className="mt-2 text-lg font-bold leading-snug" style={{ color: INK }}>{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed" style={{ color: BODY }}>{item.desc}</p>
                </motion.li>
              ))}
            </ol>
            <motion.div {...reveal} className="mt-16 grid md:grid-cols-[1.5fr_1fr] rounded-2xl border overflow-hidden" style={{ borderColor: LINE }}>
              <div className="p-7 lg:p-9">
                <h3 className="text-xl font-bold" style={{ color: INK }}>De esto nos ocupamos nosotros</h3>
                <ul className="mt-5 grid sm:grid-cols-2 gap-x-8 gap-y-3.5">
                  {ourWork.map((w) => (
                    <li key={w} className="flex gap-3 text-sm leading-relaxed" style={{ color: BODY }}><Check className="w-4 h-4 mt-1" />{w}</li>
                  ))}
                </ul>
              </div>
              <div className="p-7 lg:p-9" style={{ background: CREAM }}>
                <h3 className="text-xl font-bold" style={{ color: INK }}>Esto necesitamos de tu empresa</h3>
                <ul className="mt-5 space-y-3.5">
                  {yourWork.map((w) => (
                    <li key={w} className="text-sm leading-relaxed" style={{ color: BODY }}>{w}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── QUÉ PUEDE HACER — explorador interactivo ── */}
        <section id="que-puede-hacer" className="py-24 px-6 scroll-mt-16" style={{ background: CREAM }}>
          <div className="max-w-5xl mx-auto">
            <Heading title="Lo que podemos construir para tu empresa" className="mb-12">
              Elegimos con vos qué funciones tienen sentido para tu operación. Tocá cada una para ver cómo la vive tu cliente.
            </Heading>
            <SupportCapabilities />
          </div>
        </section>

        {/* ── EL AGENTE EN ACCIÓN ── */}
        <section className="py-24 px-6">
          <div className="max-w-5xl mx-auto">
            <Heading title="Un bot responde." accent="Un agente resuelve." className="mb-12">
              La diferencia está en la integración, y es la parte que desarrollamos a medida: a la derecha ves lo que el agente consulta y ejecuta en los sistemas de tu empresa.
            </Heading>
            <motion.div {...reveal}>
              <SupportAgentConsole />
            </motion.div>
          </div>
        </section>

        {/* ── PARA TU EQUIPO ── */}
        <section className="pb-24 px-6">
          <div className="max-w-5xl mx-auto space-y-24 lg:space-y-32">
            <Feature
              title="Tu equipo recibe el caso armado y una respuesta lista"
              text="Cuando algo necesita criterio humano, la persona no empieza de cero. Lee un resumen, elige el tono y envía."
              points={[
                'Detecta enojo, urgencia y reclamos repetidos para ordenar la cola',
                'Asigna a la persona correcta según el tema',
                'El cliente no tiene que contar todo otra vez',
              ]}
            >
              <SupportHandoff />
            </Feature>

            <Feature
              flip
              title="Avisa antes de que te pregunten"
              text="Buena parte de las consultas son gente que quiere saber algo que tu sistema ya sabe. El agente lo cuenta primero y atiende a quien responde."
              points={[
                'Demoras, turnos, vencimientos y reposición de stock',
                'Cada respuesta sigue en la misma conversación',
                'Solo a clientes que aceptaron recibir avisos',
              ]}
            >
              <SupportProactive />
            </Feature>

            <Feature
              title="Te muestra lo que todavía no sabe"
              text="Cuando una pregunta se repite y no tiene respuesta aprobada, el agente la junta, propone un texto y espera tu visto bueno."
              points={[
                'Nada nuevo se publica sin aprobación',
                'Una corrección vale para todos los canales a la vez',
                'Ves qué le falta explicar a tu web o a tu local',
              ]}
            >
              <SupportKnowledge />
            </Feature>
          </div>
        </section>

        {/* ── POR RUBRO ── */}
        <section className="pb-24 px-6">
          <div className="max-w-5xl mx-auto">
            <Heading title="Cada empresa recibe consultas distintas" className="mb-12">
              Por eso no instalamos un bot genérico. Estos son ejemplos de lo que se resuelve en cada rubro.
            </Heading>
            <motion.div {...reveal}>
              <SupportIndustries />
            </motion.div>
          </div>
        </section>

        {/* ── LOS LÍMITES ── */}
        <section className="py-24 px-6" style={{ background: CREAM }}>
          <div className="max-w-5xl mx-auto">
            <Heading title="Nadie automatiza el 100%." accent="Vos decidís hasta dónde llega." className="mb-12">
              Definimos con vos qué resuelve solo, qué necesita tu permiso y qué va directo a una persona. Queda escrito antes de salir a producción.
            </Heading>
            <motion.div {...reveal}>
              <SupportRules />
            </motion.div>
          </div>
        </section>

        {/* ── MÉTRICAS ── */}
        <section className="py-24 px-6">
          <div className="max-w-5xl mx-auto">
            <Feature
              title="Resultados que podés mostrar en una reunión de dirección"
              text="Medimos cómo atiende hoy tu empresa antes de tocar nada, y comparamos todo contra ese punto de partida."
              points={[
                'Tiempo de respuesta y de resolución por canal',
                'Qué se resuelve solo y qué se deriva más',
                'Satisfacción por tipo de consulta',
              ]}
            >
              <SupportPulse />
            </Feature>
          </div>
        </section>

        {/* ── QUÉ RECIBÍS + INTEGRACIONES ── */}
        <section className="py-24 px-6 border-t" style={{ borderColor: LINE }}>
          <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-16">
            <motion.div {...reveal}>
              <h2 className="text-2xl lg:text-3xl font-bold leading-tight mb-7" style={{ color: INK }}>Qué te queda</h2>
              <ul className="space-y-3.5">
                {deliverables.map((d) => (
                  <li key={d} className="flex gap-3 text-sm leading-relaxed" style={{ color: BODY }}>
                    <Check className="w-4 h-4 mt-1" />{d}
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div {...reveal}>
              <h2 className="text-2xl lg:text-3xl font-bold leading-tight mb-7" style={{ color: INK }}>Se conecta a lo que ya usás</h2>
              <dl className="space-y-5">
                {integrations.map((x) => (
                  <div key={x.group}>
                    <dt className="text-sm font-semibold" style={{ color: INK }}>{x.group}</dt>
                    <dd className="mt-1 text-sm leading-relaxed" style={{ color: BODY }}>{x.items}</dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </div>
        </section>

        {/* ── PREGUNTAS FRECUENTES ── */}
        <section className="py-24 px-6 border-t" style={{ borderColor: LINE }}>
          <div className="max-w-3xl mx-auto">
            <Heading title="Las dudas razonables" accent="antes de firmar" className="mb-10" />
            <div style={{ borderTop: `1px solid ${LINE}` }}>
              {faqs.map((item, i) => (
                <Faq key={item.q} item={item} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA FINAL ── */}
        <section id="contacto" className="py-28 px-6" style={{ background: CREAM }}>
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="mt-4 text-4xl lg:text-5xl font-bold leading-tight tracking-tight" style={{ color: INK }}>
                Contanos cómo atiende tu empresa{' '}
                <span className="font-display font-normal italic" style={{ color: SOFT }}>
                  hoy.
                </span>
              </h2>
              <p className="mt-5 text-base lg:text-lg leading-relaxed" style={{ color: BODY }}>
                En una llamada de 30 minutos revisamos el volumen y los tipos de consulta que recibe tu equipo, y te decimos qué porcentaje se puede resolver solo. Sin costo y sin compromiso: si no vemos una oportunidad clara, te lo decimos.
              </p>
              <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white font-semibold px-8 py-4 rounded-xl transition-colors text-sm hover:bg-[#2A2A2A]"
                  style={{ background: INK }}
                >
                  Agendar diagnóstico gratuito
                </a>
                <Link
                  href="/#servicios"
                  className="border font-semibold px-8 py-4 rounded-xl transition-colors text-sm hover:border-[#0A0A0A] hover:text-[#0A0A0A]"
                  style={{ borderColor: '#DCCFBE', color: BODY, background: '#FFFFFF' }}
                >
                  Ver todos los servicios
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

      </main>

      <FooterSection theme="light" />
    </MotionConfig>
  )
}
