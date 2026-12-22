'use client'
import { useState, useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const CASES = [
  {
    channel: 'WhatsApp', time: '21:40',
    ask: 'Hola, mañana no voy a estar, ¿puede recibirlo el encargado?',
    steps: [['Pedido', '#4821, llega mañana'], ['Correo', 'Admite cambio de receptor'], ['Acción', 'Indicación agregada al envío']],
    answer: 'Sí, ya quedó avisado. Lo recibe el encargado, mañana de 9 a 14.',
    outcome: 'Resuelto sin intervención',
  },
  {
    channel: 'Instagram', time: '23:15',
    ask: 'No llego al turno del jueves, ¿lo podemos pasar para otro día?',
    steps: [['Agenda', 'Turno del jueves, 11:00'], ['Horarios', 'Viernes a las 16 está libre'], ['Acción', 'Lugar reservado']],
    answer: 'Te reservé el viernes a las 16, con la misma profesional. ¿Te queda bien?',
    outcome: 'Esperando confirmación',
  },
  {
    channel: 'Email', time: '10:48',
    ask: 'El producto llegó roto. Es la segunda vez que me pasa.',
    steps: [['Historial', 'Reclamo anterior en marzo'], ['Regla', 'Los daños los ve una persona'], ['Acción', 'Caso asignado a Valeria']],
    answer: 'Lamento mucho lo que pasó. Valeria ya tiene tu caso completo y te escribe hoy.',
    outcome: 'En manos de tu equipo',
  },
]

/* Fases: 0 consulta, 1-3 pasos, 4 respuesta, 5-7 pausa de lectura. */
const LAST = 7
const TICK_MS = 1000

export default function LiveCase() {
  const reduced = useReducedMotion()
  const [{ index, phase }, setState] = useState({ index: 0, phase: 0 })

  useEffect(() => {
    if (reduced) return
    const timer = setInterval(() => {
      setState((s) => (s.phase >= LAST ? { index: (s.index + 1) % CASES.length, phase: 0 } : { ...s, phase: s.phase + 1 }))
    }, TICK_MS)
    return () => clearInterval(timer)
  }, [reduced])

  const c = CASES[index]
  const at = reduced ? LAST : phase
  const show = (on) => ({ initial: false, animate: { opacity: on ? 1 : 0, y: on ? 0 : 8 }, transition: { duration: on ? 0.45 : 0 } })

  return (
    <div className="rounded-[20px] border" style={{ borderColor: '#2A2826', background: '#111010' }}>
      <div className="flex justify-between px-6 py-4 text-sm border-b" style={{ borderColor: '#2A2826', color: '#A39C94' }}>
        <span>{c.channel}, {c.time}</span>
        <span>Simulación</span>
      </div>

      <div className="px-6 py-6 h-[470px] sm:h-[430px] flex flex-col">
        <motion.p key={`q${index}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="text-xl leading-snug font-light" style={{ color: '#F2EFEA' }}>
          {c.ask}
        </motion.p>

        <ul className="mt-6">
          {c.steps.map(([label, value], i) => (
            <motion.li key={label} {...show(at > i)} className="grid grid-cols-[84px_1fr] gap-3 py-3 border-t text-sm" style={{ borderColor: '#2A2826' }}>
              <span style={{ color: '#A39C94' }}>{label}</span>
              <span style={{ color: label === 'Acción' ? '#4CCFE6' : '#D9D4CD' }}>{value}</span>
            </motion.li>
          ))}
        </ul>

        <motion.div {...show(at >= 4)} className="mt-auto">
          <p className="rounded-2xl rounded-bl-md px-4 py-3.5 text-[15px] leading-snug" style={{ background: '#10303A', color: '#D3F1F7' }}>{c.answer}</p>
          <p className="mt-3 text-sm" style={{ color: '#A39C94' }}>{c.outcome}</p>
        </motion.div>
      </div>
    </div>
  )
}
