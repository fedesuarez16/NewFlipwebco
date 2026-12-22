'use client'
import { useState } from 'react'
import { Panel, PanelHeader, FOCUS, ACCENT, INK, BODY, MUTED, LINE, CREAM, PAPER } from '@/components/SupportUI'

const MODES = ['Resuelve solo', 'Pide permiso', 'Va a una persona']

/* `locked`: reglas que no se negocian, sostienen la promesa de la sección. */
const RULES = [
  { label: 'Informar el estado de un pedido', mode: 0 },
  { label: 'Reenviar facturas y comprobantes', mode: 0 },
  { label: 'Cambiar una dirección de envío', mode: 0 },
  { label: 'Hacer un cambio dentro del plazo', mode: 0 },
  { label: 'Aceptar una devolución fuera de plazo', mode: 1 },
  { label: 'Dar un descuento o una bonificación', mode: 1 },
  { label: 'Atender un reclamo por daño o fraude', mode: 2 },
  { label: 'El cliente pide hablar con alguien', mode: 2, locked: true },
  { label: 'El agente no está seguro de la respuesta', mode: 2, locked: true },
]

export default function SupportRules() {
  const [modes, setModes] = useState(RULES.map((r) => r.mode))
  const count = (m) => modes.filter((x) => x === m).length

  return (
    <Panel>
      <PanelHeader title="Permisos del agente" subtitle="Probá cambiarlos" />
      <ul>
        {RULES.map((r, i) => (
          <li key={r.label} className="grid md:grid-cols-[1fr_auto] items-center gap-3 px-5 py-3.5 border-b" style={{ borderColor: LINE }}>
            <span className="text-sm font-medium" style={{ color: INK }}>{r.label}</span>
            {r.locked ? (
              <span className="text-xs font-medium md:text-right" style={{ color: MUTED }}>Siempre va a una persona</span>
            ) : (
              <div role="group" aria-label={r.label} className="grid grid-cols-3 rounded-lg p-1 md:w-[372px]" style={{ background: CREAM }}>
                {MODES.map((m, mi) => {
                  const on = modes[i] === mi
                  return (
                    <button
                      key={m}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setModes((prev) => prev.map((x, xi) => (xi === i ? mi : x)))}
                      className={`text-xs font-medium px-1.5 py-2 rounded-md transition-colors hover:text-[#0A0A0A] ${FOCUS}`}
                      style={{ background: on ? '#FFFFFF' : 'transparent', color: on ? ACCENT : BODY, boxShadow: on ? '0 1px 3px rgba(10,10,10,0.12)' : 'none' }}
                    >
                      {m}
                    </button>
                  )
                })}
              </div>
            )}
          </li>
        ))}
      </ul>
      <p className="px-5 py-4 text-[13px]" style={{ background: PAPER, color: BODY }} aria-live="polite">
        Con estas reglas, de {RULES.length} situaciones el agente resuelve {count(0)} solo, pide permiso en {count(1)} y deriva {count(2)}.
      </p>
    </Panel>
  )
}
