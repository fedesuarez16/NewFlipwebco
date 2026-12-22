'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ACCENT, INK, BODY, MUTED, LINE, CREAM, SURFACE, FOCUS } from '@/components/SupportUI'

const CHANNELS = ['Slack', 'Teams', 'WhatsApp']
const SOURCES = ['Manuales', 'Contratos', 'Tickets', 'Planillas']

const SCENES = [
  { area: 'Operaciones', channel: 2, dot: 3, source: 2, q: '¿Cómo se resolvió el corte del martes?', a: 'Se reinició el enlace de respaldo y volvió a las 11:20. Quedó pendiente cambiar el equipo.', cite: 'Ticket 8812, cierre técnico' },
  { area: 'Recursos Humanos', channel: 0, dot: 1, source: 0, q: '¿Cuántos días tengo por mudanza?', a: 'Uno, con aviso de 48 horas. Se pide a tu responsable y no descuenta vacaciones.', cite: 'Manual del empleado, página 14' },
  { area: 'Legales', channel: 1, dot: 4, source: 1, q: '¿Cuándo vence el contrato con el proveedor de limpieza?', a: 'El 30 de abril. Se renueva solo si nadie avisa 60 días antes.', cite: 'Contrato de limpieza, cláusula 4' },
  { area: 'Ventas', channel: 0, dot: 5, source: 3, q: '¿Hasta cuánto puedo bonificar sin pedir permiso?', a: 'Hasta 10%. Entre 10 y 15% lo aprueba tu gerente.', cite: 'Política comercial, hoja 2' },
]

/* Lienzo de 700 x 460. En mobile los textos crecen en unidades del SVG
   para seguir siendo legibles cuando el dibujo se achica. */
const HUB = { x: 350, y: 230 }
const DOC = { x: 552, w: 124, h: 66 }
const LABEL = 'text-[25px] md:text-[14px]'
const dotAt = (c, d) => ({ x: 30 + (d % 2) * 24, y: 62 + c * 142 + Math.floor(d / 2) * 24 })
const docY = (s) => 12 + s * 112
const inPath = (c, d) => {
  const p = dotAt(c, d)
  return `M${p.x} ${p.y} C ${p.x + 150} ${p.y}, ${HUB.x - 110} ${HUB.y}, ${HUB.x} ${HUB.y}`
}
const outPath = (s) => {
  const y = docY(s) + DOC.h / 2
  return `M${HUB.x} ${HUB.y} C ${HUB.x + 100} ${HUB.y}, ${DOC.x - 90} ${y}, ${DOC.x} ${y}`
}
const DOTS = CHANNELS.flatMap((_, c) => [0, 1, 2, 3, 4, 5].map((d) => [c, d]))

export default function AssistantMap() {
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const scene = SCENES[active]

  useEffect(() => {
    if (!auto || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setActive((i) => (i + 1) % SCENES.length), 6000)
    return () => clearInterval(id)
  }, [auto])

  return (
    <div className="rounded-[20px] border overflow-hidden grid lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]" style={{ background: SURFACE, borderColor: LINE }}>
      <div className="order-2 lg:order-1 flex flex-col p-6 lg:p-9 border-t lg:border-t-0 lg:border-r" style={{ borderColor: LINE }}>
        <div className="flex flex-wrap gap-2">
          {SCENES.map((s, i) => (
            <button
              key={s.area}
              type="button"
              aria-pressed={i === active}
              onClick={() => { setActive(i); setAuto(false) }}
              className={`rounded-full border px-3.5 py-2 text-[13px] transition-colors ${FOCUS}`}
              style={{ borderColor: i === active ? ACCENT : LINE, color: i === active ? ACCENT : BODY }}
            >
              {s.area}
            </button>
          ))}
        </div>
        <motion.div key={active} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} className="mt-9 lg:mt-auto min-h-[285px] lg:min-h-[310px] flex flex-col">
          <p className="text-sm" style={{ color: MUTED }}>Preguntan por {CHANNELS[scene.channel]}</p>
          <p className="mt-3 text-2xl lg:text-[1.75rem] font-light leading-[1.2] tracking-[-0.02em]" style={{ textWrap: 'balance' }}>{scene.q}</p>
          <div className="mt-auto pt-6">
            <p className="text-base leading-relaxed" style={{ color: BODY }}>{scene.a}</p>
            <p className="mt-4 text-sm" style={{ color: ACCENT }}>{scene.cite}</p>
          </div>
        </motion.div>
      </div>

      <div className="order-1 lg:order-2 p-4 lg:p-8 flex items-center">
        <svg viewBox="0 0 700 460" className="block w-full h-auto" role="img" aria-label={`El asistente busca en ${SOURCES[scene.source]} para responder una pregunta de ${scene.area}`}>
          <defs>
            <linearGradient id="hub-a" gradientUnits="userSpaceOnUse" x1="235" y1="440" x2="500" y2="590">
              <stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#6B6B6B" />
            </linearGradient>
            <linearGradient id="hub-b" gradientUnits="userSpaceOnUse" x1="430" y1="130" x2="680" y2="20">
              <stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#6B6B6B" />
            </linearGradient>
          </defs>

          {DOTS.map(([c, d]) => <path key={`${c}-${d}`} d={inPath(c, d)} fill="none" stroke={LINE} strokeWidth="1" />)}
          {SOURCES.map((s, i) => <path key={s} d={outPath(i)} fill="none" stroke="#3A3734" strokeWidth="1" />)}

          <g key={active}>
            <motion.path d={inPath(scene.channel, scene.dot)} fill="none" stroke={INK} strokeWidth="1.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, ease: 'easeInOut' }} />
            <motion.path d={outPath(scene.source)} fill="none" stroke={ACCENT} strokeWidth="2" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 0.8, delay: 0.9, ease: 'easeInOut', opacity: { duration: 0.01, delay: 0.9 } }} />
          </g>

          {CHANNELS.map((name, c) => <text key={name} x="24" y={40 + c * 142} className={LABEL} fill={c === scene.channel ? INK : MUTED}>{name}</text>)}
          {DOTS.map(([c, d]) => {
            const on = c === scene.channel && d === scene.dot
            const p = dotAt(c, d)
            return <circle key={`${c}-${d}`} cx={p.x} cy={p.y} r={on ? 6 : 4} fill={on ? INK : '#5A5550'} />
          })}

          <g transform={`translate(${HUB.x - 46} ${HUB.y - 42}) scale(0.14)`}>
            <rect x="-90" y="-90" width="840" height="780" fill={SURFACE} />
            <path d="M0 0 L156 156 V410 H410 L566 566 H0 Z" fill="url(#hub-a)" />
            <path d="M93 35 H660 V600 L503 445 V190 H249 Z" fill="url(#hub-b)" />
          </g>

          {SOURCES.map((name, s) => {
            const on = s === scene.source
            const y = docY(s)
            return (
              <g key={name}>
                <rect x={DOC.x} y={y} width={DOC.w} height={DOC.h} rx="9" fill={CREAM} stroke={on ? ACCENT : '#3A3734'} style={{ transition: on ? 'stroke .4s 1.5s' : 'stroke .2s' }} />
                {[78, 60, 88, 50].map((w, i) => (
                  <rect key={i} x={DOC.x + 14} y={y + 14 + i * 11} width={w} height="4" rx="2" fill={on && i === 2 ? ACCENT : '#4A4642'} style={{ transition: on ? 'fill .4s 1.8s' : 'fill .2s' }} />
                ))}
                <text x={DOC.x + DOC.w} y={y + DOC.h + 23} textAnchor="end" className={LABEL} fill={on ? INK : MUTED}>{name}</text>
              </g>
            )
          })}
        </svg>
      </div>
    </div>
  )
}
