/* Next 14 ignora `themeColor` dentro de `metadata`: va en el export `viewport`. */
export const viewport = {
  themeColor: '#0A0A0A',
}

export const metadata = {
  title: 'Automatizá la atención al cliente de tu empresa — Flip',
  description: 'Mapeamos qué preguntan tus clientes y después automatizamos la atención entera con agentes de IA: responden en segundos, consultan tus sistemas, resuelven gestiones y derivan al equipo cuando hace falta. Diagnóstico inicial gratuito.',
  openGraph: {
    title: 'Automatizá la atención al cliente de tu empresa',
    description: 'Tus clientes reciben respuesta al instante, a cualquier hora. Tu equipo se ocupa solo de lo que necesita una persona.',
    url: 'https://www.flipwebco.com/servicios/atencion-al-cliente',
    siteName: 'Flipwebco',
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Automatizá la atención al cliente de tu empresa',
    description: 'Tus clientes reciben respuesta al instante, a cualquier hora. Tu equipo se ocupa solo de lo que necesita una persona.',
  },
}

export default function AtencionAlClienteLayout({ children }) {
  return children
}
