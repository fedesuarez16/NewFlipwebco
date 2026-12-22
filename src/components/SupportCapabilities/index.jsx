'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Bubble, Check, FOCUS, ACCENT, INK, BODY, MUTED, LINE, CREAM, PAPER } from '@/components/SupportUI'

/* Alturas fijas: la onda es decorativa y tiene que ser igual en server y cliente. */
const WAVE = [6, 11, 17, 9, 20, 14, 8, 18, 22, 12, 7, 15, 19, 10, 16, 8, 13, 6]

function Card({ title, children, cta }) {
  return (
    <div className="max-w-[88%] rounded-xl border overflow-hidden" style={{ borderColor: LINE, background: '#FFFFFF' }}>
      <div className="px-3.5 pt-3 text-[13px] font-semibold" style={{ color: INK }}>{title}</div>
      <div className="px-3.5 py-2.5 text-xs leading-relaxed" style={{ color: BODY }}>{children}</div>
      {cta && (
        <div className="border-t py-2.5 text-center text-[13px] font-semibold" style={{ borderColor: LINE, color: ACCENT }}>{cta}</div>
      )}
    </div>
  )
}

function Line({ label, value }) {
  return (
    <div className="flex justify-between gap-4 py-0.5">
      <span>{label}</span>
      <span className="font-semibold tabular-nums" style={{ color: INK }}>{value}</span>
    </div>
  )
}

const Client = ({ children }) => <Bubble clientView>{children}</Bubble>
const Agent = ({ children }) => <Bubble clientView fromAgent>{children}</Bubble>

const SCENARIOS = [
  {
    id: 'audio', title: 'Escucha audios',
    desc: 'Transcribe la nota de voz, entiende qué pide y contesta por escrito. Nadie de tu equipo tiene que ponerse auriculares.',
    uses: 'WhatsApp e Instagram',
    chat: (
      <>
        <Client>
          <div className="flex items-center gap-2.5">
            <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" /></svg>
            <span className="flex items-center gap-[3px] h-6" aria-hidden="true">
              {WAVE.map((h, i) => <span key={i} className="w-[3px] rounded-full bg-current opacity-70" style={{ height: h }} />)}
            </span>
            <span className="text-[11px] tabular-nums">0:23</span>
          </div>
        </Client>
        <p className="text-[11px] leading-snug text-right pl-10" style={{ color: MUTED }}>
          Transcripción: “Hola, te consulto si el local de Belgrano abre el feriado, porque quería pasar a retirar…”
        </p>
        <Agent>El lunes feriado Belgrano abre de 10 a 14. Tu pedido ya está listo para retirar: llevá el DNI.</Agent>
        <Client>¿Puede ir mi hermano?</Client>
        <Agent>Sí. Pasame su nombre y DNI y lo autorizo ahora.</Agent>
        <Client>Tomás Ríos, 38.114.902</Client>
        <Agent>Listo, Tomás ya figura como autorizado.</Agent>
      </>
    ),
  },
  {
    id: 'foto', title: 'Lee fotos y comprobantes',
    desc: 'Saca los datos de una transferencia, los cruza con el pedido y acredita el pago. Si algo no coincide, lo ve una persona.',
    uses: 'Medios de pago y ERP',
    chat: (
      <>
        <Client>
          <div className="rounded-lg bg-white px-3.5 py-3 w-[180px]" style={{ color: INK }}>
            <div className="text-[11px]" style={{ color: MUTED }}>Comprobante</div>
            <div className="text-lg font-bold tabular-nums mt-0.5">$ 48.500</div>
            <div className="text-[11px] mt-1.5" style={{ color: MUTED }}>Transferencia · 14:32</div>
          </div>
          <div className="mt-2">Ahí te pasé el pago</div>
        </Client>
        <Agent>Recibido. Coincide con tu pedido #5102, así que ya quedó pago.</Agent>
        <Card title="Pedido #5102">
          <Line label="Pago" value="Acreditado" />
          <Line label="Despacho" value="Hoy a las 18" />
        </Card>
      </>
    ),
  },
  {
    id: 'cambio', title: 'Gestiona cambios y devoluciones',
    desc: 'Controla el plazo y el stock, reserva el producto nuevo y genera la etiqueta. Siempre dentro de tu política comercial.',
    uses: 'Tienda online y logística',
    chat: (
      <>
        <Client>Las zapatillas me quedaron grandes, necesito un 38</Client>
        <Agent>Hay 38 en el mismo color y estás en plazo. Te lo reservé.</Agent>
        <Card title="Cambio confirmado" cta="Descargar etiqueta">
          <Line label="Devolvés" value="Talle 39" />
          <Line label="Recibís" value="Talle 38" />
          <Line label="Retiro" value="Jueves, 9 a 13" />
        </Card>
      </>
    ),
  },
  {
    id: 'turno', title: 'Agenda y reprograma turnos',
    desc: 'Mira la agenda real, ofrece horarios libres y confirma. El lugar que se libera vuelve a quedar disponible en el momento.',
    uses: 'Google Calendar o tu sistema de turnos',
    chat: (
      <>
        <Client>No llego al turno del jueves, ¿lo podemos pasar?</Client>
        <Agent>Sí. Con la misma profesional tengo estos horarios:</Agent>
        <div className="flex flex-wrap gap-2">
          {['Vie 10:30', 'Vie 16:00', 'Lun 9:15'].map((s, i) => (
            <span key={s} className="text-xs font-semibold px-3 py-2 rounded-lg border" style={{ borderColor: i === 1 ? ACCENT : LINE, color: i === 1 ? ACCENT : BODY, background: '#FFFFFF' }}>{s}</span>
          ))}
        </div>
        <Client>Viernes 16</Client>
        <Agent>Confirmado para el viernes a las 16. Te lo recuerdo el día anterior.</Agent>
      </>
    ),
  },
  {
    id: 'venta', title: 'Recomienda productos y cobra',
    desc: 'Cuando la consulta es una venta, muestra lo que hay en stock y manda el link de pago sin salir del chat.',
    uses: 'Catálogo, stock y Mercado Pago',
    chat: (
      <>
        <Client>Busco una cafetera para dos personas, que no sea de cápsulas</Client>
        <Agent>Para dos te conviene esta. Hay stock y llega mañana.</Agent>
        <Card title="Cafetera de filtro, 0,6 L" cta="Pagar $ 62.900">
          <Line label="Stock" value="Disponible" />
          <Line label="Envío a CABA" value="Sin cargo" />
        </Card>
      </>
    ),
  },
  {
    id: 'idioma', title: 'Atiende en otros idiomas',
    desc: 'Contesta en el idioma del cliente y le deja la conversación en español a tu equipo.',
    uses: 'Todos los canales',
    chat: (
      <>
        <Client>Oi! Vocês entregam em hotel? Fico em Buenos Aires até sábado</Client>
        <Agent>Oi! Entregamos sim. Se você comprar hoje, chega na quinta-feira. Qual é o endereço do hotel?</Agent>
        <div className="rounded-lg border px-3.5 py-3 text-xs leading-relaxed" style={{ borderColor: LINE, background: PAPER, color: BODY }}>
          <span className="font-semibold" style={{ color: INK }}>Tu equipo lee: </span>
          pregunta si entregamos en hoteles, está hasta el sábado. Se le ofreció entrega el jueves.
        </div>
      </>
    ),
  },
  {
    id: 'encuesta', title: 'Pregunta cómo salió',
    desc: 'Cierra cada caso con una encuesta de un toque. Una nota baja reabre la conversación y avisa a un responsable.',
    uses: 'Panel de satisfacción',
    chat: (
      <>
        <Agent>¿Cómo fue la atención de hoy? Del 1 al 5.</Agent>
        <Client>2</Client>
        <Agent>Gracias por decirlo. ¿Qué faltó?</Agent>
        <Client>Me resolvieron, pero tuve que escribir dos veces</Client>
        <Agent>Entiendo. Le pasé tu comentario a la responsable de atención y te va a escribir hoy.</Agent>
      </>
    ),
  },
]

export default function SupportCapabilities() {
  const [active, setActive] = useState(0)
  const current = SCENARIOS[active]

  return (
    <div className="grid lg:grid-cols-[minmax(0,1fr)_360px] gap-8 lg:gap-20 items-center">
      <div className="min-w-0">
        <div className="flex lg:block gap-2 overflow-x-auto p-1 -m-1">
          {SCENARIOS.map((s, i) => {
            const on = i === active
            return (
              <button
                key={s.id}
                type="button"
                aria-pressed={on}
                onClick={() => setActive(i)}
                className={`flex-shrink-0 lg:w-full text-left rounded-full lg:rounded-xl border px-4 lg:px-5 py-2.5 lg:py-3.5 transition-colors ${FOCUS} ${on ? 'bg-white border-[#0E7490] lg:border-[#E2D9CC]' : 'border-[#DCCFBE] lg:border-transparent hover:bg-white/60'}`}
              >
                <span className="block text-sm lg:text-lg font-semibold whitespace-nowrap lg:whitespace-normal" style={{ color: on ? INK : BODY }}>{s.title}</span>
                {on && (
                  <span className="hidden lg:block mt-1.5">
                    <span className="block text-sm leading-relaxed" style={{ color: BODY }}>{s.desc}</span>
                    <span className="flex items-center gap-2 text-xs font-medium mt-2.5" style={{ color: ACCENT }}><Check />{s.uses}</span>
                  </span>
                )}
              </button>
            )
          })}
        </div>
        <div className="lg:hidden mt-5">
          <p className="text-sm leading-relaxed" style={{ color: BODY }}>{current.desc}</p>
          <p className="flex items-center gap-2 text-xs font-medium mt-2.5" style={{ color: ACCENT }}><Check />{current.uses}</p>
        </div>
      </div>

      {/* Teléfono del cliente */}
      <div className="mx-auto w-full max-w-[360px] rounded-[2.75rem] p-2.5" style={{ background: INK, boxShadow: '0 30px 60px -30px rgba(10,10,10,0.45)' }}>
        <div className="rounded-[2.2rem] overflow-hidden bg-white flex flex-col h-[600px]">
          <div className="flex items-center gap-3 px-5 pt-6 pb-3.5 border-b" style={{ background: CREAM, borderColor: LINE }}>
            <span className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white" style={{ background: ACCENT }}>T</span>
            <span>
              <span className="block text-sm font-semibold leading-tight" style={{ color: INK }}>Tu empresa</span>
              <span className="block text-[11px] mt-0.5" style={{ color: MUTED }}>en línea</span>
            </span>
          </div>
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="flex-1 px-4 py-5 space-y-3 overflow-hidden"
          >
            {current.chat}
          </motion.div>
          <div className="px-4 pb-5">
            <div className="rounded-full border px-4 py-2.5 text-[13px]" style={{ borderColor: LINE, color: MUTED }}>Mensaje</div>
          </div>
        </div>
      </div>
    </div>
  )
}
