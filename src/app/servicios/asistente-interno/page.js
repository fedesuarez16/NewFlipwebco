'use client'
import { motion, MotionConfig } from 'framer-motion'
import { Hanken_Grotesk } from 'next/font/google'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import FooterSection from '@/components/FooterSection'
import AssistantMap from '@/components/AssistantMap'
import AssistantSource from '@/components/AssistantSource'
import AssistantAccess from '@/components/AssistantAccess'
import AssistantGaps from '@/components/AssistantGaps'
import { INK, BODY, MUTED, LINE, FOCUS } from '@/components/SupportUI'

const hanken = Hanken_Grotesk({ subsets: ['latin'], display: 'swap' })

const WHATSAPP_URL = 'https://api.whatsapp.com/send?phone=5491133370937'
const WRAP = 'max-w-7xl mx-auto px-6 lg:px-8'
const SECTION = 'pt-28 lg:pt-44'
const H2 = 'text-4xl lg:text-[3.4rem] font-light leading-[1.06] tracking-[-0.03em]'
const LINK = `text-base underline underline-offset-8 decoration-[#4A4642] hover:decoration-[#F2EFEA] transition-colors ${FOCUS}`

const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
}

const steps = [
  { title: 'Elegimos un área', desc: 'Arrancamos por la que más preguntas repetidas recibe y juntamos sus documentos.' },
  { title: 'Ordenamos las fuentes', desc: 'Separamos lo vigente de lo viejo y definimos quién puede ver cada cosa.' },
  { title: 'Lo conectamos y lo probamos', desc: 'Tu equipo lo usa con preguntas reales. Corregimos antes de abrirlo al resto.' },
  { title: 'Lo mantenemos', desc: 'Sumamos documentos, revisamos respuestas y pasamos a la siguiente área.' },
]

const connections = [
  { group: 'Dónde preguntan', items: 'Slack, Microsoft Teams, WhatsApp o una web interna' },
  { group: 'Dónde busca', items: 'Google Drive, SharePoint, Notion, PDF y planillas' },
  { group: 'Qué más consulta', items: 'Mesa de ayuda, CRM o sistema propio, por API' },
]

const faqs = [
  { q: '¿Y si los documentos están desordenados?', a: 'Es lo habitual. Ordenarlos es parte del trabajo: detectamos versiones repetidas y contradicciones, y tu equipo decide cuál vale.' },
  { q: '¿Qué pasa si no encuentra la respuesta?', a: 'Lo dice y deriva a la persona responsable del tema. La pregunta queda registrada para que alguien la deje escrita.' },
  { q: '¿Dónde quedan nuestros datos?', a: 'Lo definimos con vos antes de conectar nada: dónde se guardan, qué proveedor los procesa y por cuánto tiempo. Queda por escrito.' },
]

function Cta({ children }) {
  return (
    <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className={`inline-block rounded-full px-7 py-3.5 text-base font-medium bg-[#F2EFEA] text-[#0A0A0A] hover:bg-white transition-colors ${FOCUS}`}>
      {children}
    </a>
  )
}

function Feature({ title, text, children }) {
  return (
    <motion.div {...reveal} className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-20 items-center">
      <div>
        <h2 className="text-3xl lg:text-[2.75rem] font-light leading-[1.1] tracking-[-0.025em]" style={{ textWrap: 'balance' }}>{title}</h2>
        <p className="mt-6 text-lg font-light leading-relaxed" style={{ color: BODY }}>{text}</p>
      </div>
      <div className="min-w-0">{children}</div>
    </motion.div>
  )
}

export default function AsistenteInternoPage() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main className={`${hanken.className} min-h-screen overflow-x-clip pb-28 lg:pb-44`} style={{ background: '#0A0A0A', color: INK }}>

        <section className="pt-28 lg:pt-36">
          <div className={WRAP}>
            <div className="grid lg:grid-cols-[1.4fr_1fr] gap-8 lg:gap-20 items-end mb-12 lg:mb-16">
              <h1 className="text-[2.75rem] sm:text-6xl lg:text-[5.5rem] font-light leading-[1.0] tracking-[-0.04em]" style={{ textWrap: 'balance' }}>
                Preguntale a tu empresa
              </h1>
              <div>
                <p className="text-lg lg:text-xl font-light leading-relaxed" style={{ color: BODY }}>
                  Un asistente interno que responde con tus documentos y muestra de dónde sacó cada dato.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
                  <Cta>Agendar diagnóstico gratuito</Cta>
                  <a href="#como-trabajamos" className={LINK}>Cómo trabajamos</a>
                </div>
              </div>
            </div>
            <AssistantMap />
          </div>
        </section>

        <section id="servicios" className={SECTION}>
          <div className={WRAP}>
            <motion.div {...reveal}>
              <h2 className={`${H2} mb-10 lg:mb-14 max-w-3xl`} style={{ textWrap: 'balance' }}>Tocá la fuente y leé el párrafo original</h2>
              <AssistantSource />
            </motion.div>
          </div>
        </section>

        <section className={SECTION}>
          <div className={`${WRAP} space-y-28 lg:space-y-44`}>
            <Feature title="Cada persona ve lo que le corresponde" text="El asistente respeta los permisos de tus carpetas. Cambiá de persona y mirá cómo cambia la respuesta.">
              <AssistantAccess />
            </Feature>
            <Feature title="Descubrís lo que falta escribir" text="Cuando una pregunta no tiene respuesta en ningún documento, se la pide a quien la sabe.">
              <AssistantGaps />
            </Feature>
          </div>
        </section>

        <section id="como-trabajamos" className={SECTION}>
          <div className={WRAP}>
            <motion.h2 {...reveal} className={`${H2} mb-12 lg:mb-20 max-w-3xl`} style={{ textWrap: 'balance' }}>Empezamos por un área y crecemos desde ahí</motion.h2>
            <ol>
              {steps.map((s) => (
                <motion.li key={s.title} {...reveal} className="grid md:grid-cols-[1.4fr_1fr] gap-3 md:gap-20 py-8 lg:py-10 border-t items-baseline" style={{ borderColor: LINE }}>
                  <h3 className="text-2xl lg:text-4xl font-light leading-tight tracking-[-0.025em]">{s.title}</h3>
                  <p className="text-base leading-relaxed" style={{ color: BODY }}>{s.desc}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>

        <section className={SECTION}>
          <div className={`${WRAP} grid lg:grid-cols-2 gap-16 lg:gap-20`}>
            <div>
              <h2 className="text-3xl lg:text-4xl font-light tracking-[-0.025em] mb-9">Se conecta a lo que ya usás</h2>
              <dl>
                {connections.map((x) => (
                  <div key={x.group} className="py-5 border-t" style={{ borderColor: LINE }}>
                    <dt className="text-sm" style={{ color: MUTED }}>{x.group}</dt>
                    <dd className="mt-1.5 text-lg font-light leading-snug">{x.items}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h2 className="text-3xl lg:text-4xl font-light tracking-[-0.025em] mb-9">Antes de empezar</h2>
              {faqs.map((f) => (
                <details key={f.q} className="group border-t" style={{ borderColor: LINE }}>
                  <summary className={`flex justify-between gap-6 py-5 text-lg font-light cursor-pointer list-none [&::-webkit-details-marker]:hidden ${FOCUS}`}>
                    {f.q}
                    <svg className="w-5 h-5 mt-1 flex-shrink-0 transition-transform group-open:rotate-45" fill="none" stroke={MUTED} strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" d="M12 5v14M5 12h14" /></svg>
                  </summary>
                  <p className="pb-7 pr-10 text-base leading-relaxed" style={{ color: BODY }}>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contacto" className={SECTION}>
          <div className={WRAP}>
            <h2 className="text-[2.75rem] sm:text-6xl lg:text-[6rem] font-light leading-[1.02] tracking-[-0.04em] max-w-5xl" style={{ textWrap: 'balance' }}>
              ¿Qué te preguntan todos los días?
            </h2>
            <div className="mt-10 lg:mt-14 grid lg:grid-cols-[1.25fr_1fr] gap-10 lg:gap-20 items-end">
              <p className="text-lg lg:text-xl font-light leading-relaxed max-w-2xl" style={{ color: BODY }}>
                Contanos en una llamada de 30 minutos y te decimos por qué área conviene empezar. Sin costo.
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
