'use client'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

/**
 * `theme` por defecto es 'dark' — así ninguna página existente cambia.
 * La variante 'light' la usa /servicios/atencion-al-cliente, la única
 * página del sitio con fondo claro.
 *
 * Nota: `public/logo.png` es monocromo BLANCO, así que en la variante clara
 * se invierte por CSS. No existe un logo oscuro en el repositorio.
 */
const THEMES = {
  dark: {
    nav: 'bg-[#0A0A0A] border-b border-[#1E1E1E]',
    link: 'text-[#888] hover:text-white',
    cta: 'bg-white text-[#0A0A0A] hover:bg-[#F5EFE6]',
    bar: 'bg-white',
    panel: 'bg-[#0A0A0A] border-t border-[#1E1E1E]',
    logoFilter: 'none',
  },
  light: {
    nav: 'bg-white border-b border-[#E2D9CC]',
    link: 'text-[#6B6055] hover:text-[#0A0A0A]',
    cta: 'bg-[#0A0A0A] text-white hover:bg-[#2A2A2A]',
    bar: 'bg-[#0A0A0A]',
    panel: 'bg-white border-t border-[#E2D9CC]',
    logoFilter: 'invert(1)',
  },
}

export default function Navbar({ theme = 'dark' }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const close = () => setMenuOpen(false)
  const t = THEMES[theme] ?? THEMES.dark

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 ${t.nav}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.png"
              alt="Flip"
              width={100}
              height={35}
              priority
              className="object-contain"
              style={{ filter: t.logoFilter }}
            />
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <a href="#servicios" className={`text-sm transition-colors font-medium ${t.link}`}>
              Servicios
            </a>
            <a href="#como-trabajamos" className={`text-sm transition-colors font-medium ${t.link}`}>
              Proceso
            </a>
            <a href="#contacto" className={`text-sm transition-colors font-medium ${t.link}`}>
              Contacto
            </a>
            <a
              href="#contacto"
              className={`text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors ${t.cta}`}
            >
              Hablemos →
            </a>
          </div>

          <button
            className="md:hidden p-2 flex flex-col gap-1.5"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <span className={`w-6 h-0.5 block transition-all duration-200 ${t.bar} ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-6 h-0.5 block transition-all duration-200 ${t.bar} ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`w-6 h-0.5 block transition-all duration-200 ${t.bar} ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className={`md:hidden px-6 py-5 flex flex-col gap-4 ${t.panel}`}>
          <a href="#servicios" onClick={close} className={`font-medium py-1 transition-colors ${t.link}`}>Servicios</a>
          <a href="#como-trabajamos" onClick={close} className={`font-medium py-1 transition-colors ${t.link}`}>Proceso</a>
          <a href="#contacto" onClick={close} className={`font-medium py-1 transition-colors ${t.link}`}>Contacto</a>
          <a href="#contacto" onClick={close} className={`text-center py-3 rounded-lg font-semibold mt-1 ${t.cta}`}>
            Hablemos →
          </a>
        </div>
      )}
    </nav>
  )
}
