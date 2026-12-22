'use client'
import { useState } from 'react'
import { Panel, PanelHeader, Check, FOCUS, ACCENT, INK, BODY, MUTED, LINE, PAPER, WARN } from '@/components/SupportUI'

const DRAFTS = {
  Cercana: 'Diego, soy Valeria. Vi la foto y también lo que pasó en marzo: no puede ser que te toque dos veces. Hoy mismo te mando uno nuevo, revisado por mí, y no tenés que devolver el roto. ¿Va a la misma dirección?',
  Formal: 'Estimado Diego: le escribe Valeria, responsable de atención. Revisé la foto y su reclamo anterior de marzo. Hoy despachamos un reemplazo sin cargo y no es necesario que devuelva el producto dañado. ¿Mantenemos la misma dirección?',
  Corta: 'Diego, soy Valeria. Hoy te mando el reemplazo sin cargo, no hace falta que devuelvas el roto. ¿Misma dirección?',
}

export default function SupportHandoff() {
  const [tone, setTone] = useState('Cercana')
  const [sent, setSent] = useState(false)

  return (
    <Panel>
      <PanelHeader title="Reclamo de Diego A." subtitle="WhatsApp · asignado a Valeria">
        <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#1D1B1A] whitespace-nowrap" style={{ color: WARN }}>Prioridad alta</span>
      </PanelHeader>

      <div className="px-5 py-5">
        <div className="text-xs font-medium" style={{ color: INK }}>Resumen del caso</div>
        <p className="mt-2 text-[13px] leading-relaxed" style={{ color: BODY }}>
          El pedido #4766 llegó roto, hay foto. Es su segundo reclamo del año, el anterior fue en marzo. Está molesto y compra desde 2021.
        </p>
      </div>

      <div className="px-5 py-5 border-t" style={{ borderColor: LINE, background: PAPER }}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-medium" style={{ color: INK }}>Respuesta sugerida</span>
          <div className="flex gap-1.5">
            {Object.keys(DRAFTS).map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={t === tone}
                onClick={() => { setTone(t); setSent(false) }}
                className={`text-xs font-medium px-3 py-1.5 rounded-full border bg-[#1D1B1A] transition-colors hover:border-[#F2EFEA] ${FOCUS}`}
                style={{ borderColor: t === tone ? ACCENT : LINE, color: t === tone ? ACCENT : BODY }}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-3 rounded-xl border bg-[#0A0A0A] px-4 py-3.5 text-[13px] leading-relaxed min-h-[132px]" style={{ borderColor: LINE, color: INK }}>
          {DRAFTS[tone]}
        </p>
        <div className="mt-3 flex items-center justify-between gap-3 min-h-[36px]" aria-live="polite">
          {sent ? (
            <span className="flex items-center gap-2 text-[13px] font-medium" style={{ color: ACCENT }}><Check />Enviada por Valeria</span>
          ) : (
            <>
              <span className="text-xs" style={{ color: MUTED }}>Nada sale sin que ella lo apruebe</span>
              <button type="button" onClick={() => setSent(true)} className={`text-[13px] font-medium text-[#0A0A0A] px-4 py-2 rounded-full bg-[#F2EFEA] hover:bg-white transition-colors ${FOCUS}`}>
                Enviar
              </button>
            </>
          )}
        </div>
      </div>
    </Panel>
  )
}
