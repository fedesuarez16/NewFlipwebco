/* Piezas compartidas por los mockups de /servicios/atencion-al-cliente.
   ACCENT es el cian legible sobre claro; ACCENT_BRIGHT va solo en gráficos. */
export const ACCENT = '#0E7490'
export const ACCENT_BRIGHT = '#06B6D4'
export const INK = '#0A0A0A'
export const BODY = '#5F564F'
export const MUTED = '#756A5F'
export const LINE = '#E2D9CC'
export const CREAM = '#F5EFE6'
export const PAPER = '#FBF9F6'
export const WARN = '#9A4B12'

export const CHANNELS = {
  whatsapp: { label: 'WhatsApp', color: '#0D7A3E' },
  instagram: { label: 'Instagram', color: '#C71E5E' },
  web: { label: 'Chat web', color: '#0E7490' },
  email: { label: 'Email', color: '#756A5F' },
}

export const FOCUS =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490]'

export function Panel({ children, className = '' }) {
  return (
    <div
      className={`rounded-2xl border overflow-hidden w-full text-left ${className}`}
      style={{ background: '#FFFFFF', borderColor: LINE, boxShadow: '0 12px 40px -18px rgba(10,10,10,0.18)' }}
    >
      {children}
    </div>
  )
}

export function PanelHeader({ title, subtitle, children }) {
  return (
    <div
      className="flex items-center justify-between gap-3 px-5 py-3.5 border-b"
      style={{ background: CREAM, borderColor: LINE }}
    >
      <div className="min-w-0">
        <div className="text-[13px] font-semibold leading-tight" style={{ color: INK }}>{title}</div>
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
      className="inline-block text-[10px] font-semibold px-1.5 py-0.5 rounded whitespace-nowrap"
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
          background: right ? '#DDF3F8' : CREAM,
          color: right ? '#0B4F60' : INK,
          borderRadius: right ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
        }}
      >
        {children}
      </div>
    </div>
  )
}
