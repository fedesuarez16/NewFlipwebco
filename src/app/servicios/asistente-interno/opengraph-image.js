import { ImageResponse } from 'next/og'
import { readFileSync } from 'fs'
import { join } from 'path'

export const runtime = 'nodejs'
export const alt = 'Preguntale a tu empresa — Asistente interno de Flip'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/* El servicio entero en una escena: se pregunta en un solo lugar y responde
   todo lo que la empresa tiene escrito. El celeste marca lo que encontró. */
const MARGIN = 64
const DOCS = [
  { name: 'Manuales', bars: [118, 96, 124, 80, 110], found: 2 },
  { name: 'Contratos', bars: [124, 108, 86, 120, 98], found: 1 },
  { name: 'Tickets', bars: [90, 122, 104, 116, 72] },
  { name: 'Planillas', bars: [120, 84, 112, 124, 90], found: 3 },
  { name: 'Políticas', bars: [102, 124, 92, 114, 120] },
  { name: 'Informes', bars: [124, 100, 118, 86, 108], found: 0 },
]
const DOC_W = 164
const GAP = (1200 - MARGIN * 2 - DOC_W * DOCS.length) / (DOCS.length - 1)

export default function Image() {
  const logo = `data:image/png;base64,${readFileSync(join(process.cwd(), 'public/logo.png')).toString('base64')}`
  const font = readFileSync(join(process.cwd(), 'src/app/servicios/atencion-al-cliente/HankenGrotesk-Light.ttf'))

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', overflow: 'hidden', background: '#0A0A0A', color: '#F2EFEA', fontFamily: 'Hanken' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} width={156} height={54} style={{ position: 'absolute', left: 522, top: 44 }} alt="" />

        <div style={{ position: 'absolute', left: MARGIN, top: 128, width: 1200 - MARGIN * 2, height: 148, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px 0 56px', background: '#1D1B1A', border: '2px solid #4A4642', borderRadius: 74 }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span style={{ fontSize: 82, letterSpacing: '-0.045em', marginTop: -8 }}>Preguntale a tu empresa</span>
            <div style={{ width: 4, height: 78, marginLeft: 14, background: '#4CCFE6' }} />
          </div>
          <div style={{ width: 100, height: 100, borderRadius: 50, background: '#4CCFE6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#0A0A0A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20V4M5 11l7-7 7 7" /></svg>
          </div>
        </div>

        <div style={{ position: 'absolute', left: 0, top: 306, width: 1200, display: 'flex', justifyContent: 'center', fontSize: 36, letterSpacing: '-0.015em', color: '#D3CDC4' }}>
          Responde con todo lo que tenés escrito y muestra la fuente
        </div>

        {DOCS.map((d, i) => (
          <div key={d.name} style={{ position: 'absolute', left: MARGIN + i * (DOC_W + GAP), top: 400, width: DOC_W, height: 260, display: 'flex', flexDirection: 'column', padding: '20px 20px 0', background: '#F2EFEA', color: '#0A0A0A', borderRadius: 12 }}>
            <span style={{ fontSize: 28, letterSpacing: '-0.02em', marginBottom: 20 }}>{d.name}</span>
            {d.bars.map((w, n) => (
              <div key={n} style={{ width: n === d.found ? 124 : w, height: n === d.found ? 18 : 9, borderRadius: n === d.found ? 3 : 5, marginBottom: 16, background: n === d.found ? '#4CCFE6' : '#D3CDC4' }} />
            ))}
          </div>
        ))}
      </div>
    ),
    { ...size, fonts: [{ name: 'Hanken', data: font, weight: 300, style: 'normal' }] }
  )
}
