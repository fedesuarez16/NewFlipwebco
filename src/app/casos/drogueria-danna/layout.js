import { notFound } from 'next/navigation'

// Caso archivado: la ruta devuelve 404. Quitar notFound() para reactivarlo.
export const metadata = {
  title: 'Droguería Danna × Flip — Caso de éxito',
  themeColor: '#0ea5e9',
  description: 'Construimos la plataforma que le da trazabilidad de punta a punta a la logística de Droguería Danna: de la venta a la entrega, con la facturación sincronizada en tiempo real.',
  openGraph: {
    title: 'Droguería Danna × Flip — Caso de éxito',
    description: 'Trazabilidad de punta a punta para la logística de Droguería Danna: de la venta a la entrega, con facturación sincronizada.',
    url: 'https://www.flipwebco.com/casos/drogueria-danna',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Droguería Danna × Flip — Caso de éxito',
    description: 'Trazabilidad de punta a punta para la logística de Droguería Danna.',
  },
}

export default function DrogueriaDannaLayout() {
  notFound()
}
