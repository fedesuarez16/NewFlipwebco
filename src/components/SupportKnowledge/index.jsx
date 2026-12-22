'use client'
import { useState } from 'react'
import { Panel, PanelHeader, Check, FOCUS, ACCENT, INK, BODY, MUTED, LINE } from '@/components/SupportUI'

const GAPS = [
  { q: '¿Hacen factura A a monotributistas?', times: 14, draft: 'Sí. Pasanos tu CUIT antes de pagar y la emitimos en el día.' },
  { q: '¿Se puede retirar un sábado?', times: 9, draft: 'Sí, en el local de Belgrano, los sábados de 10 a 14.' },
  { q: '¿La garantía cubre el envío?', times: 6, draft: 'Durante los primeros 6 meses, el envío por garantía corre por nuestra cuenta.' },
]

export default function SupportKnowledge() {
  const [approved, setApproved] = useState([])
  const pending = GAPS.length - approved.length

  return (
    <Panel>
      <PanelHeader title="Preguntas sin respuesta" subtitle="Detectadas esta semana">
        <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white whitespace-nowrap" style={{ color: ACCENT }} aria-live="polite">
          {pending === 0 ? 'Todo al día' : `${pending} por revisar`}
        </span>
      </PanelHeader>
      <ul>
        {GAPS.map((g, i) => {
          const done = approved.includes(i)
          return (
            <li key={g.q} className="px-5 py-5 border-b last:border-b-0" style={{ borderColor: LINE }}>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-[13px] font-semibold" style={{ color: INK }}>{g.q}</span>
                <span className="text-xs whitespace-nowrap" style={{ color: MUTED }}>{g.times} veces</span>
              </div>
              <p className="mt-1.5 text-[13px] leading-relaxed" style={{ color: BODY }}>{g.draft}</p>
              <div className="mt-3 h-8 flex items-center">
                {done ? (
                  <span className="flex items-center gap-2 text-xs font-semibold" style={{ color: ACCENT }}><Check />El agente ya la usa</span>
                ) : (
                  <button
                    type="button"
                    onClick={() => setApproved((a) => [...a, i])}
                    aria-label={`Aprobar respuesta: ${g.q}`}
                    className={`text-xs font-semibold px-3.5 py-2 rounded-lg border transition-colors hover:border-[#0A0A0A] ${FOCUS}`}
                    style={{ borderColor: LINE, color: INK }}
                  >
                    Aprobar respuesta
                  </button>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </Panel>
  )
}
