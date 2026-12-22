'use client'
import { useState } from 'react'
import { Panel, PanelHeader, Bubble, ACCENT, INK, MUTED, LINE, PAPER, FOCUS } from '@/components/SupportUI'

const DOCS = [
  {
    name: 'Contrato marco', place: 'Cláusula 8, página 6',
    before: 'El presente acuerdo tendrá una vigencia de veinticuatro meses a partir de su firma.',
    quote: 'El cliente podrá rescindir en cualquier momento con aviso de 30 días, abonando dos cuotas mensuales.',
    after: 'La notificación deberá enviarse por escrito al domicilio constituido por las partes.',
  },
  {
    name: 'Adenda 2023', place: 'Artículo 2, página 1',
    before: 'La presente adenda alcanza a los contratos firmados antes del 1 de enero de 2024.',
    quote: 'Para estos contratos, el cargo por rescisión anticipada será de una cuota mensual.',
    after: 'Las demás condiciones del contrato marco se mantienen sin modificaciones.',
  },
]

export default function AssistantSource() {
  const [open, setOpen] = useState(0)
  const doc = DOCS[open]
  const cite = (i) => (
    <button
      type="button"
      onClick={() => setOpen(i)}
      aria-pressed={open === i}
      className={`mt-2.5 block rounded-full border px-3 py-1.5 text-[12px] transition-colors ${FOCUS}`}
      style={{ borderColor: open === i ? ACCENT : '#2B5561', color: open === i ? '#0A0A0A' : ACCENT, background: open === i ? ACCENT : 'transparent' }}
    >
      {DOCS[i].name}
    </button>
  )

  return (
    <Panel className="grid lg:grid-cols-2">
      <div className="border-b lg:border-b-0 lg:border-r" style={{ borderColor: LINE }}>
        <PanelHeader title="Asistente interno" subtitle="Conversación con Lucía, Administración" />
        <div className="p-5 lg:p-7 space-y-4">
          <Bubble clientView>Un cliente quiere cancelar antes de tiempo. ¿Qué le cobramos?</Bubble>
          <Bubble clientView fromAgent>
            Dos cuotas, si avisa con 30 días.
            {cite(0)}
          </Bubble>
          <Bubble clientView fromAgent>
            Si firmó antes de 2024, una sola.
            {cite(1)}
          </Bubble>
        </div>
      </div>
      <div style={{ background: PAPER }} aria-live="polite">
        <PanelHeader title={doc.name} subtitle={doc.place} />
        <div className="p-6 lg:p-9 space-y-5 text-base lg:text-lg font-light leading-relaxed min-h-[340px]" style={{ color: MUTED }}>
          <p>{doc.before}</p>
          <p className="pl-5 border-l-2" style={{ color: INK, borderColor: ACCENT }}>{doc.quote}</p>
          <p>{doc.after}</p>
        </div>
      </div>
    </Panel>
  )
}
