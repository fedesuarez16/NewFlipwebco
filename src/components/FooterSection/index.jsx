/**
 * `theme` por defecto es 'dark' — así ninguna página existente cambia.
 * La variante 'light' la usa /servicios/atencion-al-cliente.
 */
const THEMES = {
  dark: {
    bg: '#0A0A0A',
    topBorder: '#2A2A2A',
    brand: '#FFFFFF',
    body: '#7A6E64',
    hover: 'hover:text-white',
    socialBorder: '#2A2A2A',
    socialHover: 'hover:border-[#EAE0D5] hover:text-white',
    divider: '#1A1A1A',
    copy: '#4A4A4A',
  },
  light: {
    bg: '#FFFFFF',
    topBorder: '#E2D9CC',
    brand: '#0A0A0A',
    body: '#6B6055',
    hover: 'hover:text-[#0A0A0A]',
    socialBorder: '#E2D9CC',
    socialHover: 'hover:border-[#0A0A0A] hover:text-[#0A0A0A]',
    divider: '#E2D9CC',
    copy: '#9A8E83',
  },
}

export default function FooterSection({ theme = 'dark' }) {
  const year = new Date().getFullYear()
  const t = THEMES[theme] ?? THEMES.dark

  const socials = [
    {
      href: 'https://api.whatsapp.com/send?phone=5491133370937',
      label: 'WhatsApp',
      paths: [
        'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z',
        'M12 0C5.373 0 0 5.373 0 12c0 2.126.553 4.122 1.523 5.853L0 24l6.335-1.508C8.066 23.447 10.013 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.862 0-3.62-.487-5.15-1.342l-.37-.215-3.761.895.957-3.67-.24-.385C2.453 15.603 2 13.856 2 12 2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z',
      ],
    },
    {
      href: 'https://www.linkedin.com/company/flipwebco',
      label: 'LinkedIn',
      paths: [
        'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
      ],
    },
    {
      href: 'https://www.instagram.com/flipwebco',
      label: 'Instagram',
      paths: [
        'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z',
      ],
    },
  ]

  return (
    <footer className="py-14" style={{ background: t.bg, borderTop: `1px solid ${t.topBorder}` }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
          <div>
            <div className="font-bold text-2xl tracking-tight" style={{ color: t.brand }}>Flipwebco</div>
            <div className="text-sm mt-2" style={{ color: t.body }}>
              Consultoría Enterprise de IA & Software
            </div>
          </div>

          <div className="flex flex-wrap gap-6 text-sm" style={{ color: t.body }}>
            <a href="#servicios" className={`transition-colors ${t.hover}`}>Servicios</a>
            <a href="#como-trabajamos" className={`transition-colors ${t.hover}`}>Proceso</a>
            <a href="#contacto" className={`transition-colors ${t.hover}`}>Contacto</a>
          </div>

          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-200 ${t.socialHover}`}
                style={{ color: t.body, borderColor: t.socialBorder }}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  {s.paths.map((d) => (
                    <path key={d.slice(0, 24)} d={d} />
                  ))}
                </svg>
              </a>
            ))}
          </div>
        </div>

        <div
          className="mt-10 pt-8 text-center text-xs"
          style={{ borderTop: `1px solid ${t.divider}`, color: t.copy }}
        >
          © {year} Flipwebco. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  )
}
