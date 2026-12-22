'use client'
import { useState } from 'react'
import { Panel, FOCUS, ACCENT, INK, BODY, MUTED, LINE, CREAM } from '@/components/SupportUI'

const INDUSTRIES = [
  {
    name: 'Comercio y e-commerce', systems: 'Tienda online, stock, medios de pago y correo',
    rows: [
      ['¿Dónde está mi pedido?', 'Consulta el envío y da la fecha', false],
      ['Quiero cambiar el talle', 'Reserva el nuevo y genera la etiqueta', false],
      ['Me llegó fallado', 'Va a posventa con foto e historial', true],
    ],
  },
  {
    name: 'Salud y turnos', systems: 'Agenda, padrón de pacientes y recordatorios',
    rows: [
      ['Necesito cambiar el turno', 'Ofrece horarios libres y confirma', false],
      ['¿Atienden mi obra social?', 'Responde según los convenios cargados', false],
      ['Tengo un síntoma, ¿qué hago?', 'No opina: pasa a una persona del equipo', true],
    ],
  },
  {
    name: 'Distribución y logística', systems: 'ERP, hojas de ruta y lista de precios',
    rows: [
      ['¿A qué hora llega el camión?', 'Consulta la hoja de ruta del día', false],
      ['Repetime el pedido del mes pasado', 'Lo arma y pide confirmación', false],
      ['Falta mercadería en la entrega', 'Va a operaciones con el remito', true],
    ],
  },
  {
    name: 'Servicios e inmobiliarias', systems: 'CRM, facturación y agenda del equipo',
    rows: [
      ['¿Cuánto debo este mes?', 'Consulta la cuenta y envía el link de pago', false],
      ['Quiero coordinar una visita', 'Agenda con la persona a cargo', false],
      ['Quiero dar de baja el servicio', 'Va a un responsable con el historial', true],
    ],
  },
]

export default function SupportIndustries() {
  const [active, setActive] = useState(0)
  const current = INDUSTRIES[active]

  return (
    <Panel>
      <div className="flex flex-wrap gap-2 px-5 py-4 border-b" style={{ background: CREAM, borderColor: LINE }}>
        {INDUSTRIES.map((x, i) => (
          <button
            key={x.name}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={`text-[13px] font-semibold px-4 py-2 rounded-full border transition-colors hover:border-[#0E7490] ${FOCUS}`}
            style={{ background: i === active ? '#FFFFFF' : 'transparent', borderColor: i === active ? ACCENT : '#DCCFBE', color: i === active ? ACCENT : BODY }}
          >
            {x.name}
          </button>
        ))}
      </div>
      <ul>
        {current.rows.map(([question, answer, human]) => (
          <li key={question} className="grid md:grid-cols-[1fr_1.2fr_130px] gap-1.5 md:gap-6 px-5 py-5 border-b" style={{ borderColor: LINE }}>
            <span className="text-[15px] font-semibold" style={{ color: INK }}>{question}</span>
            <span className="text-sm leading-relaxed" style={{ color: BODY }}>{answer}</span>
            <span className="text-xs font-semibold md:text-right md:pt-1" style={{ color: human ? MUTED : ACCENT }}>
              {human ? 'Tu equipo' : 'Agente'}
            </span>
          </li>
        ))}
      </ul>
      <p className="px-5 py-4 text-[13px]" style={{ color: BODY }}>
        <span className="font-semibold" style={{ color: INK }}>Lo conectamos con: </span>{current.systems}
      </p>
    </Panel>
  )
}
