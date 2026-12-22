'use client'
import { useState } from 'react'
import { Panel, PanelHeader, Check, ACCENT, INK, MUTED, LINE, FOCUS } from '@/components/SupportUI'

const GAPS = [
  { q: '¿Quién autoriza un viaje al exterior?', times: 11, owner: 'Administración' },
  { q: '¿Cómo se da de baja a un proveedor?', times: 8, owner: 'Compras' },
  { q: '¿Qué hago si se corta la luz en el depósito?', times: 6, owner: 'Operaciones' },
]

export default function AssistantGaps() {
  const [asked, setAsked] = useState([])
  return (
    <Panel>
      <PanelHeader title="Lo que nadie dejó escrito" subtitle="Datos de ejemplo, último mes" />
      <ul>
        {GAPS.map((g, i) => (
          <li key={g.q} className="px-5 py-5 border-b last:border-b-0" style={{ borderColor: LINE }}>
            <div className="flex items-baseline justify-between gap-5">
              <p className="text-[15px] leading-snug" style={{ color: INK }}>{g.q}</p>
              <span className="text-[12px] whitespace-nowrap" style={{ color: MUTED }}>{g.times} veces</span>
            </div>
            <div className="mt-3 h-9 flex items-center" aria-live="polite">
              {asked.includes(i) ? (
                <span className="flex items-center gap-2 text-[13px]" style={{ color: ACCENT }}><Check />Pedido a {g.owner}</span>
              ) : (
                <button type="button" onClick={() => setAsked((a) => [...a, i])} className={`rounded-full border px-4 h-9 text-[13px] border-[#4A4642] hover:border-[#F2EFEA] transition-colors ${FOCUS}`} style={{ color: INK }}>
                  Pedir a {g.owner}
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Panel>
  )
}
