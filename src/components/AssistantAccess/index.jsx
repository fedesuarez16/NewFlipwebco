'use client'
import { useState } from 'react'
import { Panel, Bubble, Check, ACCENT, INK, BODY, MUTED, LINE, FOCUS } from '@/components/SupportUI'

const FOLDERS = ['Manual del empleado', 'Política comercial', 'Bandas salariales']
const PEOPLE = [
  { name: 'Carla', area: 'Recursos Humanos', sees: [0, 1, 2], answer: 'El nivel 4 va de 2,1 a 2,6 millones brutos. Lo dice Bandas salariales, hoja Operaciones.' },
  { name: 'Martín', area: 'Ventas', sees: [0, 1], answer: 'No lo encontré en los documentos que podés ver. Consultalo con Recursos Humanos.' },
]

export default function AssistantAccess() {
  const [who, setWho] = useState(0)
  const person = PEOPLE[who]
  return (
    <Panel>
      <div className="grid grid-cols-2 border-b" style={{ borderColor: LINE }}>
        {PEOPLE.map((p, i) => (
          <button
            key={p.name}
            type="button"
            aria-pressed={who === i}
            onClick={() => setWho(i)}
            className={`px-5 py-4 text-left border-b-2 transition-colors focus-visible:outline-offset-[-2px] ${FOCUS}`}
            style={{ borderColor: who === i ? ACCENT : 'transparent' }}
          >
            <span className="block text-[15px]" style={{ color: who === i ? INK : MUTED }}>{p.name}</span>
            <span className="block text-[12px] mt-0.5" style={{ color: MUTED }}>{p.area}</span>
          </button>
        ))}
      </div>
      <div className="p-5 space-y-3 min-h-[180px]" aria-live="polite">
        <Bubble clientView>¿Cuál es la banda salarial de un supervisor?</Bubble>
        <Bubble clientView fromAgent>{person.answer}</Bubble>
      </div>
      <ul className="border-t" style={{ borderColor: LINE }}>
        {FOLDERS.map((f, i) => {
          const ok = person.sees.includes(i)
          return (
            <li key={f} className="flex items-center justify-between px-5 py-3 text-[13px] border-b last:border-b-0" style={{ borderColor: LINE, color: ok ? BODY : MUTED }}>
              {f}
              {ok ? <span className="flex items-center gap-1.5"><Check />Puede ver</span> : <span>Sin acceso</span>}
            </li>
          )
        })}
      </ul>
    </Panel>
  )
}
