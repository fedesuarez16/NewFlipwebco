'use client'
import { useState, useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Panel, PanelHeader, ChannelTag, Bubble, Check, FOCUS, ACCENT, INK, BODY, MUTED, LINE, CREAM, PAPER, WARN } from '@/components/SupportUI'

const CASES = [
  {
    id: 'martin', initials: 'MG', name: 'Martín G.', channel: 'whatsapp',
    preview: '¿Dónde está mi pedido?', status: 'Resuelto en 48 s',
    messages: [
      { text: 'Hola, ¿dónde está mi pedido? Lo compré el lunes' },
      { agent: true, text: 'Hola Martín. El #4821 salió ayer del depósito y llega mañana entre las 9 y las 14.' },
      { text: 'Mañana no estoy. ¿Lo puede recibir el encargado?' },
      { agent: true, text: 'Sí. Ya le dejé la indicación al correo: recibe el encargado del edificio.' },
    ],
    facts: [['Cliente desde', '2023'], ['Pedidos', '7'], ['Último', '#4821, en camino']],
    actions: ['Consultó el pedido en el ERP', 'Agregó la nota al envío'],
  },
  {
    id: 'sofia', initials: 'SL', name: 'Sofía L.', channel: 'web',
    preview: 'Quiero cambiar el talle', status: 'Resuelto en 1 min 20 s',
    messages: [
      { text: 'La remera me quedó chica, ¿la puedo cambiar?' },
      { agent: true, text: 'Claro, estás dentro de los 30 días. Tengo la L en negro y en blanco. ¿Cuál preferís?' },
      { text: 'Negra' },
      { agent: true, text: 'Reservada. Te mandé la etiqueta por mail: la pegás en la bolsa y la retiran el jueves.' },
    ],
    facts: [['Cliente desde', '2025'], ['Pedidos', '2'], ['Último', '#4790, entregado']],
    actions: ['Validó el plazo de cambio', 'Reservó el talle L', 'Generó la etiqueta de retiro'],
  },
  {
    id: 'diego', initials: 'DA', name: 'Diego A.', channel: 'whatsapp',
    preview: 'Llegó roto, quiero reclamar', status: 'Derivado a Valeria', human: true,
    messages: [
      { text: 'El producto llegó roto. Es la segunda vez que me pasa' },
      { agent: true, text: 'Lamento mucho esto, Diego. ¿Me mandás una foto? Así lo resuelve una persona del equipo sin que tengas que explicarlo de nuevo.' },
      { text: 'Ahí va la foto' },
      { agent: true, text: 'Gracias. Valeria ya tiene la foto y tu historial. Te escribe por acá.' },
    ],
    facts: [['Cliente desde', '2021'], ['Pedidos', '14'], ['Reclamos', '2 este año']],
    actions: ['Detectó un reclamo repetido', 'Armó el resumen del caso', 'Avisó a Valeria'],
  },
  {
    id: 'julian', initials: 'JR', name: 'Julián R.', channel: 'email',
    preview: 'Necesito la factura', status: 'Resuelto en 21 s',
    messages: [
      { text: 'Buenas tardes, necesito la factura de septiembre a nombre de la empresa. Gracias.' },
      { agent: true, text: 'Hola Julián. Te adjunto la factura A de septiembre. Si preferís, desde ahora la mandamos directo a tu área de administración.' },
    ],
    facts: [['Cliente desde', '2022'], ['Tipo', 'Empresa'], ['Cuenta', 'Al día']],
    actions: ['Verificó el CUIT', 'Buscó la factura', 'La envió adjunta'],
  },
]

const ROTATE_MS = 6500

export default function SupportWorkspace() {
  const [active, setActive] = useState(0)
  const [touched, setTouched] = useState(false)
  const reduced = useReducedMotion()

  /* Rota solo hasta que la persona elige un caso: después manda ella. */
  useEffect(() => {
    if (touched || reduced) return
    const timer = setInterval(() => setActive((a) => (a + 1) % CASES.length), ROTATE_MS)
    return () => clearInterval(timer)
  }, [touched, reduced])

  const current = CASES[active]

  return (
    <Panel>
      <PanelHeader title="Bandeja de atención" subtitle="Todos los canales en un solo lugar">
        <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white whitespace-nowrap" style={{ color: ACCENT }}>
          Agente activo
        </span>
      </PanelHeader>

      <div className="grid md:grid-cols-[240px_minmax(0,1fr)] lg:grid-cols-[250px_minmax(0,1fr)_230px]">
        {/* Lista de casos */}
        <div className="flex md:block overflow-x-auto border-b md:border-b-0 md:border-r" style={{ borderColor: LINE, background: PAPER }}>
          {CASES.map((c, i) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={i === active}
              onClick={() => { setTouched(true); setActive(i) }}
              className={`w-[210px] md:w-full flex-shrink-0 text-left px-4 py-3.5 border-r md:border-r-0 md:border-b transition-colors hover:bg-white ${FOCUS} focus-visible:-outline-offset-2`}
              style={{ borderColor: LINE, background: i === active ? '#FFFFFF' : undefined }}
            >
              <span className="flex items-center justify-between gap-2">
                <span className="text-[13px] font-semibold truncate" style={{ color: INK }}>{c.name}</span>
                <ChannelTag channel={c.channel} />
              </span>
              <span className="block text-xs truncate mt-1" style={{ color: BODY }}>{c.preview}</span>
              <span className="block text-[11px] font-semibold mt-1.5" style={{ color: c.human ? WARN : ACCENT }}>{c.status}</span>
            </button>
          ))}
        </div>

        {/* Conversación */}
        <div className="min-w-0 px-4 sm:px-6 py-5 h-[430px] sm:h-[360px] flex flex-col overflow-hidden">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-3"
          >
            {current.messages.map((m) => (
              <Bubble key={m.text} fromAgent={m.agent}>{m.text}</Bubble>
            ))}
          </motion.div>
          <div className="mt-auto rounded-lg border px-4 py-2.5 text-xs" style={{ borderColor: LINE, color: MUTED }}>
            {current.human ? 'Valeria está respondiendo' : 'Atiende el agente. Escribí para tomar la conversación'}
          </div>
        </div>

        {/* Ficha del cliente */}
        <div className="hidden lg:block border-l px-5 py-5" style={{ borderColor: LINE, background: PAPER }}>
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: CREAM, color: BODY }}>
              {current.initials}
            </span>
            <span className="text-[13px] font-semibold" style={{ color: INK }}>{current.name}</span>
          </div>
          <dl className="mt-5 space-y-2.5">
            {current.facts.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-3 text-xs">
                <dt style={{ color: MUTED }}>{k}</dt>
                <dd className="font-medium text-right" style={{ color: INK }}>{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 pt-5 border-t" style={{ borderColor: LINE }}>
            <div className="text-xs font-semibold mb-3" style={{ color: INK }}>Lo que hizo el agente</div>
            <ul className="space-y-2.5">
              {current.actions.map((a) => (
                <li key={a} className="flex gap-2 text-xs leading-snug" style={{ color: BODY }}>
                  <Check />{a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Panel>
  )
}
