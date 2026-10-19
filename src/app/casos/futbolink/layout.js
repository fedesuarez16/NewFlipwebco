import { notFound } from 'next/navigation'

// Caso archivado: la ruta devuelve 404. Quitar notFound() para reactivarlo.
export const metadata = {
  title: 'Futbolink × Flip — Caso de éxito',
  description: 'Construimos la plataforma que conecta el talento del fútbol global. Más de 8.000 usuarios activos en Europa y Latinoamérica.',
  openGraph: {
    title: 'Futbolink × Flip — Caso de éxito',
    description: 'Construimos la plataforma que conecta el talento del fútbol global. Más de 8.000 usuarios activos en Europa y Latinoamérica.',
    url: 'https://www.flipwebco.com/casos/futbolink',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Futbolink × Flip — Caso de éxito',
    description: 'Construimos la plataforma que conecta el talento del fútbol global.',
  },
}

export default function FutbolinkLayout() {
  notFound()
}
