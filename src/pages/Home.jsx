import { nav } from '../data/site'

// Fase 1: esqueleto com as âncoras do menu. As seções reais entram na fase 3.
export default function Home() {
  const ids = nav.flatMap((item) => item.sections)
  return (
    <>
      {ids.map((id) => (
        <section key={id} id={id} tabIndex={-1} className="container-page flex min-h-[80vh] items-center outline-none">
          <h2 className="font-display text-4xl font-bold text-gradient">#{id}</h2>
        </section>
      ))}
    </>
  )
}
