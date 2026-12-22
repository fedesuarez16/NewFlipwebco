const title = 'Preguntale a tu empresa'
const description = 'Un asistente interno que responde con los documentos de tu empresa y muestra de dónde sacó cada dato.'

export const viewport = { themeColor: '#0A0A0A' }

export const metadata = {
  title: 'Asistente interno con IA para empresas — Flip',
  description,
  openGraph: {
    title,
    description,
    url: 'https://www.flipwebco.com/servicios/asistente-interno',
    siteName: 'Flipwebco',
    locale: 'es_ES',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title, description },
}

export default function AsistenteInternoLayout({ children }) {
  return children
}
