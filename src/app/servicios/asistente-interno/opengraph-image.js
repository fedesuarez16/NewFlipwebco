import { ImageResponse } from 'next/og'
import { readFileSync } from 'fs'
import { join } from 'path'

export const runtime = 'nodejs'
export const alt = 'Preguntale a tu empresa — Asistente interno de Flip'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/* Misma grilla que la OG de atención al cliente: eje central en x = 600 y
   margen de 64. A la derecha, cada pregunta termina en su documento. */
const ROWS = [
  { ask: '¿Cuándo vence?', doc: 'Contrato', mark: 1 },
  { ask: '¿Cuántos días tengo?', doc: 'Manual', mark: 2 },
  { ask: '¿Cómo se resolvió?', doc: 'Ticket', mark: 0 },
]
const BARS = [104, 78, 92]
const MARGIN = 64
const BOX = { w: 320, h: 92, gap: 20 }
const TOP = 630 - MARGIN - (BOX.h * 3 + BOX.gap * 2)
const LEFT_END = MARGIN + BOX.w
const RIGHT_X = 1200 - LEFT_END
const LOGO = { w: 292, h: 101 }
const LOGO_X = 600 - LOGO.w / 2
const CY = TOP + BOX.h * 1.5 + BOX.gap
const SPREAD = 20

const rowY = (i) => TOP + i * (BOX.h + BOX.gap)
const curve = (x1, y1, x2, y2) => `M${x1} ${y1} C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}`

export default function Image() {
  const logo = `data:image/png;base64,${readFileSync(join(process.cwd(), 'public/logo.png')).toString('base64')}`
  const font = readFileSync(join(process.cwd(), 'src/app/servicios/atencion-al-cliente/HankenGrotesk-Light.ttf'))
  const box = { position: 'absolute', width: BOX.w, height: BOX.h, display: 'flex', alignItems: 'center', fontSize: 30, letterSpacing: '-0.01em', background: '#1D1B1A' }

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: '#0A0A0A', color: '#F2EFEA', fontFamily: 'Hanken' }}>
        <div style={{ position: 'absolute', left: 0, top: 62, width: 1200, display: 'flex', justifyContent: 'center', fontSize: 104, lineHeight: 1.05, letterSpacing: '-0.045em' }}>
          Preguntale a tu empresa
        </div>

        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: 'absolute', left: 0, top: 0 }}>
          {ROWS.map((r, i) => (
            <path key={r.ask} d={curve(LEFT_END, rowY(i) + BOX.h / 2, LOGO_X - 16, CY + (i - 1) * SPREAD)} stroke="#6A645E" strokeWidth="2" fill="none" />
          ))}
          {ROWS.map((r, i) => (
            <path key={r.doc} d={curve(LOGO_X + LOGO.w + 16, CY + (i - 1) * SPREAD, RIGHT_X, rowY(i) + BOX.h / 2)} stroke="#4CCFE6" strokeWidth="2" fill="none" />
          ))}
        </svg>

        {ROWS.map((r, i) => (
          <div key={r.ask} style={{ ...box, left: MARGIN, top: rowY(i), justifyContent: 'center', borderRadius: 46 }}>{r.ask}</div>
        ))}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} width={LOGO.w} height={LOGO.h} style={{ position: 'absolute', left: LOGO_X, top: CY - LOGO.h * 0.39 }} alt="" />
        {ROWS.map((r, i) => (
          <div key={r.doc} style={{ ...box, left: RIGHT_X, top: rowY(i), justifyContent: 'space-between', padding: '0 28px', borderRadius: 16, border: '2px solid #4CCFE6' }}>
            <span>{r.doc}</span>
            <div style={{ display: 'flex', flexDirection: 'column', width: 104 }}>
              {BARS.map((w, n) => (
                <div key={w} style={{ width: w, height: 8, borderRadius: 4, marginTop: n ? 10 : 0, background: n === r.mark ? '#4CCFE6' : '#4A4642' }} />
              ))}
            </div>
          </div>
        ))}
      </div>
    ),
    { ...size, fonts: [{ name: 'Hanken', data: font, weight: 300, style: 'normal' }] }
  )
}
