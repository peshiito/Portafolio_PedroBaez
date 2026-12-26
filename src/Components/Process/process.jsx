import { useState } from 'react'
import { MemojiCarril } from '../Memoji/memoji'
import { tramo, useEscena } from '../../hooks/useEscena'
import './process.css'

const ETAPAS = [
  { titulo: 'Conversamos', texto: 'Media hora. Salís sabiendo qué se puede hacer y para cuándo.' },
  { titulo: 'Diseño', texto: 'Ves cómo va a quedar antes de que lo programe.' },
  { titulo: 'Desarrollo', texto: 'Lo construyo a mano: rápido y fácil de actualizar.' },
  { titulo: 'Entrega', texto: 'Lo publico, te enseño a usarlo y te acompaño treinta días.' },
]

const ULTIMA = ETAPAS.length - 1

/**
 * El mismo cuadro pasa por las cuatro etapas: primero es una charla, después un
 * boceto, después un sitio y al final está publicado.
 */
function Process() {
  const [etapa, setEtapa] = useState(0)

  const pista = useEscena((p) => {
    // Sin escena fija se muestra el resultado, con las cuatro etapas abiertas
    setEtapa(p === null ? ULTIMA : Math.min(ULTIMA, Math.floor(tramo(p, 0.02, 0.92) * ETAPAS.length)))
  })

  return (
    <section className="pb-section" id="proceso">
      <MemojiCarril seccion="proceso" nombre="hero" alt="Memoji de Pedro saludando con la mano" />
      <div className="pb-proc" ref={pista}>
        <div className="pb-proc__cuadro">
          <div className="container pb-proc__grid">
            <header className="pb-proc__head">
              <p className="pb-mono pb-head__label">(03) Cómo trabajo</p>
              <h2 className="pb-display pb-proc__titulo">De la primera charla al sitio publicado</h2>
            </header>

            {/* Acá la numeración sí informa: es un orden real que el cliente recorre. */}
            <ol className="pb-proc__etapas">
              {ETAPAS.map((e, i) => (
                <li key={e.titulo} data-activa={i === etapa || undefined} data-hecha={i < etapa || undefined}>
                  <span className="pb-mono pb-proc__num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3 className="pb-display pb-d3">{e.titulo}</h3>
                  <div className="pb-proc__texto">
                    <p>{e.texto}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="pb-obra" data-etapa={etapa} aria-hidden="true">
              <div className="pb-obra__barra">
                <i />
                <i />
                <i />
                <span>tunegocio.com</span>
              </div>
              <div className="pb-obra__cuerpo">
                <div className="pb-obra__charla">
                  <p>Tengo un taller y nadie me encuentra</p>
                  <p>¿Qué es lo que más te preguntan?</p>
                  <p>Precios y horarios</p>
                </div>
                <div className="pb-obra__sitio">
                  <div className="pb-obra__pieza pb-obra__pieza--menu">
                    <span>Taller Norte</span>
                  </div>
                  <div className="pb-obra__pieza pb-obra__pieza--titulo">
                    <span className="pb-display">Tu auto listo, hoy mismo</span>
                  </div>
                  <div className="pb-obra__pieza pb-obra__pieza--boton">
                    <span>Ver precios</span>
                  </div>
                  <div className="pb-obra__pieza pb-obra__pieza--foto">
                    <svg viewBox="0 0 120 60">
                      <path d="M8 42h104v-9l-15-4-15-15H42L29 28 8 32z" />
                      <circle cx="33" cy="43" r="9" />
                      <circle cx="88" cy="43" r="9" />
                    </svg>
                  </div>
                  <div className="pb-obra__pieza pb-obra__pieza--dato">
                    <span>Lunes a viernes, 8 a 18</span>
                  </div>
                </div>
                <p className="pb-obra__sello pb-display">En línea</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
export default Process
