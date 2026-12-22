import { ImageResponse } from 'next/og'
import { readFileSync } from 'fs'
import { join } from 'path'

export const runtime = 'nodejs'
export const alt = 'Automatizá la atención al cliente de tu empresa — Flip'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const DIR = join(process.cwd(), 'src/app/servicios/atencion-al-cliente')

/* La misma idea del hero: entran consultas, pasan por Flip y salen resueltas.
   Pocas palabras y grandes: en WhatsApp esto se ve del tamaño de una estampilla.
   Todo cuelga del eje central (x = 600), con el mismo margen a los cuatro lados. */
const ROWS = [
  { ask: 'Quiero una reunión', answer: 'Jueves a las 10' },
  { ask: '¿Me pasás la factura?', answer: 'Factura enviada' },
  { ask: 'Tengo un reclamo', answer: 'Lo toma Valeria', human: true },
]
const MARGIN = 64
const BUBBLE = { w: 320, h: 76, gap: 22 }
const TOP = 630 - MARGIN - (BUBBLE.h * 3 + BUBBLE.gap * 2)
const LEFT_END = MARGIN + BUBBLE.w
const RIGHT_X = 1200 - LEFT_END
const LOGO = { w: 292, h: 101 }
const LOGO_X = 600 - LOGO.w / 2
const CY = TOP + BUBBLE.h * 1.5 + BUBBLE.gap
const SPREAD = 20

const rowY = (i) => TOP + i * (BUBBLE.h + BUBBLE.gap)
const curve = (x1, y1, x2, y2) => `M${x1} ${y1} C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}`

export default function Image() {
  const logo = `data:image/png;base64,${readFileSync(join(process.cwd(), 'public/logo.png')).toString('base64')}`
  const font = readFileSync(join(DIR, 'HankenGrotesk-Light.ttf'))

  const bubble = { position: 'absolute', width: BUBBLE.w, height: BUBBLE.h, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, letterSpacing: '-0.01em', borderRadius: 38 }

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: '#0A0A0A', color: '#F2EFEA', fontFamily: 'Hanken' }}>
        <div style={{ position: 'absolute', left: 0, top: MARGIN - 14, width: 1200, display: 'flex', flexDirection: 'column', alignItems: 'center', fontSize: 86, lineHeight: 1.04, letterSpacing: '-0.04em' }}>
          <span>Automatizá la atención</span>
          <span>al cliente de tu empresa</span>
        </div>

        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: 'absolute', left: 0, top: 0 }}>
          {ROWS.map((r, i) => (
            <path key={r.ask} d={curve(LEFT_END, rowY(i) + BUBBLE.h / 2, LOGO_X - 16, CY + (i - 1) * SPREAD)} stroke="#6A645E" strokeWidth="2" fill="none" />
          ))}
          {ROWS.map((r, i) => (
            <path key={r.answer} d={curve(LOGO_X + LOGO.w + 16, CY + (i - 1) * SPREAD, RIGHT_X, rowY(i) + BUBBLE.h / 2)} stroke={r.human ? '#6A645E' : '#4CCFE6'} strokeWidth="2" fill="none" />
          ))}
        </svg>

        {ROWS.map((r, i) => (
          <div key={r.ask} style={{ ...bubble, left: MARGIN, top: rowY(i), background: '#1D1B1A' }}>{r.ask}</div>
        ))}
        {/* La "p" baja más que el isotipo: se centra por el isotipo, no por el archivo */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} width={LOGO.w} height={LOGO.h} style={{ position: 'absolute', left: LOGO_X, top: CY - LOGO.h * 0.39 }} alt="" />
        {ROWS.map((r, i) => (
          <div key={r.answer} style={{ ...bubble, left: RIGHT_X, top: rowY(i), background: r.human ? '#1D1B1A' : '#4CCFE6', color: r.human ? '#F2EFEA' : '#0A0A0A' }}>{r.answer}</div>
        ))}
      </div>
    ),
    { ...size, fonts: [{ name: 'Hanken', data: font, weight: 300, style: 'normal' }] }
  )
}
