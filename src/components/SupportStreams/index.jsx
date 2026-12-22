/* Las consultas llegan desordenadas por la izquierda, pasan por el
   logo y salen en paralelo. Es la idea del servicio, no un adorno. */
const IN = [24, 40, 58, 86, 97, 139, 158, 196, 214]
const COUNT = IN.length
const CX = 720
const outY = (i) => 38 + i * 18
const path = (i) => {
  const y0 = IN[i]
  const wobble = i % 2 ? 26 : -22
  const y = outY(i)
  return `M0 ${y0} C 180 ${y0 + wobble}, 330 ${y0 - wobble}, 470 ${(y0 + 110) / 2} S 640 ${y}, ${CX} ${y} L 1440 ${y}`
}
const MOVING = [[0, 9, 0], [2, 11, 3], [4, 8, 5.5], [5, 10, 1.5], [7, 12, 7], [8, 9, 4]]

export default function Streams() {
  return (
    <svg viewBox="0 0 1440 220" preserveAspectRatio="xMidYMid slice" className="block w-full h-[150px] lg:h-[220px]" aria-hidden="true">
      <defs>
        <linearGradient id="stream" gradientUnits="userSpaceOnUse" x1="0" x2="1440" y1="0" y2="0">
          <stop offset="0" stopColor="#3A3734" stopOpacity="0" />
          <stop offset="0.2" stopColor="#4A4642" />
          <stop offset="0.5" stopColor="#4A4642" />
          <stop offset="0.56" stopColor="#22A9C2" />
          <stop offset="1" stopColor="#22A9C2" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="fold-a" gradientUnits="userSpaceOnUse" x1="235" y1="440" x2="500" y2="590">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#6B6B6B" />
        </linearGradient>
        <linearGradient id="fold-b" gradientUnits="userSpaceOnUse" x1="430" y1="130" x2="680" y2="20">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#6B6B6B" />
        </linearGradient>
      </defs>
      {IN.map((_, i) => <path key={i} d={path(i)} fill="none" stroke="url(#stream)" strokeWidth="1" />)}
      <g className="motion-reduce:hidden">
        {MOVING.map(([i, dur, begin]) => (
          <circle key={i} r="2.5" fill="#F2EFEA" cx="-10" cy="0">
            <animateMotion dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" path={path(i)} />
          </circle>
        ))}
      </g>
      {/* Isotipo vigente (public/logo.png) redibujado en vector. El fondo tapa
          las líneas para que entren por un lado y salgan por el otro. */}
      <g transform={`translate(${CX - 82} 35) scale(0.25)`}>
        <rect x="-40" y="-20" width="740" height="640" fill="#0A0A0A" />
        <path d="M0 0 L156 156 V410 H410 L566 566 H0 Z" fill="url(#fold-a)" />
        <path d="M93 35 H660 V600 L503 445 V190 H249 Z" fill="url(#fold-b)" />
      </g>
    </svg>
  )
}
