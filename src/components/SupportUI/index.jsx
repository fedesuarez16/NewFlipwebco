/* Piezas compartidas por los mockups de /servicios/atencion-al-cliente.
   Regla de color: el celeste marca lo que hace el agente, nada más. */
export const ACCENT = '#4CCFE6'
export const ACCENT_BRIGHT = '#22B8D1'
export const INK = '#F2EFEA'
export const BODY = '#B5AEA6'
export const MUTED = '#968F87'
export const LINE = '#2A2826'
export const CREAM = '#1D1B1A'
export const PAPER = '#151413'
export const SURFACE = '#111010'
export const WARN = '#F0A070'

export const CHANNELS = {
  whatsapp: { label: 'WhatsApp', color: '#5CCB8B' },
  instagram: { label: 'Instagram', color: '#F285AC' },
  web: { label: 'Chat web', color: '#A9B4F5' },
  email: { label: 'Email', color: '#B5AEA6' },
}

export const FOCUS =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4CCFE6]'

export function Panel({ children, className = '' }) {
  return (
    <div
      className={`rounded-[20px] border overflow-hidden w-full text-left ${className}`}
      style={{ background: SURFACE, borderColor: LINE }}
    >
      {children}
    </div>
  )
}

export function PanelHeader({ title, subtitle, children }) {
  return (
    <div
      className="flex items-center justify-between gap-3 px-5 py-3.5 border-b"
      style={{ borderColor: LINE }}
    >
      <div className="min-w-0">
        <div className="text-[13px] font-medium leading-tight" style={{ color: INK }}>{title}</div>
        {subtitle && <div className="text-[11px] leading-tight mt-1" style={{ color: MUTED }}>{subtitle}</div>}
      </div>
      {children}
    </div>
  )
}

export function Check({ className = 'w-3.5 h-3.5', color = ACCENT }) {
  return (
    <svg className={`${className} flex-shrink-0`} fill="none" stroke={color} strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  )
}

export function ChannelTag({ channel }) {
  const c = CHANNELS[channel]
  return (
    <span
      className="inline-block text-[10px] font-medium px-1.5 py-0.5 rounded whitespace-nowrap"
      style={{ color: c.color, background: `${c.color}14` }}
    >
      {c.label}
    </span>
  )
}

/* `fromAgent` va a la derecha: la pantalla es la de la empresa.
   En el teléfono del cliente se invierte con `clientView`. */
export function Bubble({ fromAgent, clientView = false, children }) {
  const right = clientView ? !fromAgent : fromAgent
  return (
    <div className={`flex ${right ? 'justify-end' : 'justify-start'}`}>
      <div
        className="max-w-[85%] px-3.5 py-2.5 text-[13px] leading-snug"
        style={{
          background: fromAgent ? '#10303A' : CREAM,
          color: fromAgent ? '#D3F1F7' : INK,
          borderRadius: right ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
        }}
      >
        {children}
      </div>
    </div>
  )
}
