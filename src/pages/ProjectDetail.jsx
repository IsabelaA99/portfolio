import { useParams } from 'react-router-dom'

// Fase 1: rota pronta. O conteúdo da página de detalhe entra na fase 4.
export default function ProjectDetail() {
  const { slug } = useParams()
  return (
    <section className="container-page pt-32">
      <h1 className="font-display text-4xl font-bold">{slug}</h1>
    </section>
  )
}
