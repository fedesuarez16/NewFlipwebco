'use client'
import { useState } from 'react'
import { Panel, PanelHeader, Bubble, FOCUS, ACCENT, ACCENT_BRIGHT, INK, BODY, MUTED, LINE, CREAM } from '@/components/SupportUI'

const EVENTS = [
  { id: 'demora', tab: 'Demora de envío', trigger: 'El correo informó una demora en zona norte', message: 'Hola Lucía, tu pedido se demora un día por un problema del correo. Llega el jueves. Si no te sirve, respondé y lo reprogramamos.', sent: 38, read: 34, replied: 5 },
  { id: 'turno', tab: 'Turno de mañana', trigger: 'Faltan 24 horas para el turno', message: 'Hola Pablo, te esperamos mañana a las 11. Respondé 1 para confirmar o 2 para cambiar el horario.', sent: 24, read: 23, replied: 20 },
  { id: 'stock', tab: 'Volvió el stock', trigger: 'Ingresó un producto con lista de espera', message: 'Hola Ana, volvió la campera que buscabas en talle M. ¿Querés que te la reserve hasta mañana?', sent: 52, read: 45, replied: 17 },
  { id: 'factura', tab: 'Factura por vencer', trigger: 'La factura vence en 3 días', message: 'Hola Marcos, el viernes vence tu factura de $ 31.200. Te dejo el link para pagarla desde acá.', sent: 60, read: 51, replied: 12 },
]

export default function SupportProactive() {
  const [active, setActive] = useState(0)
  const e = EVENTS[active]

  return (
    <Panel>
      <PanelHeader title="Avisos automáticos" subtitle="Se disparan con un evento de tus sistemas" />
      <div className="flex flex-wrap gap-2 px-5 pt-5">
        {EVENTS.map((ev, i) => (
          <button
            key={ev.id}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors hover:border-[#0E7490] ${FOCUS}`}
            style={{ borderColor: i === active ? ACCENT : LINE, color: i === active ? ACCENT : BODY }}
          >
            {ev.tab}
          </button>
        ))}
      </div>

      <div className="px-5 py-5 min-h-[190px]">
        <div className="text-xs" style={{ color: MUTED }}>Cuando pasa esto</div>
        <div className="text-[13px] font-semibold mt-1 mb-4" style={{ color: INK }}>{e.trigger}</div>
        <Bubble fromAgent>{e.message}</Bubble>
      </div>

      <div className="px-5 py-5 border-t space-y-3" style={{ borderColor: LINE }}>
        {[['Enviados', e.sent], ['Leídos', e.read], ['Respondieron', e.replied]].map(([label, n]) => (
          <div key={label} className="grid grid-cols-[88px_1fr_28px] items-center gap-3 text-xs" style={{ color: BODY }}>
            <span>{label}</span>
            <span className="h-2 rounded-full overflow-hidden" style={{ background: CREAM }}>
              <span className="block h-full rounded-full transition-[width] duration-500" style={{ width: `${(n / e.sent) * 100}%`, background: ACCENT_BRIGHT }} />
            </span>
            <span className="text-right font-semibold tabular-nums" style={{ color: INK }}>{n}</span>
          </div>
        ))}
      </div>
    </Panel>
  )
}
