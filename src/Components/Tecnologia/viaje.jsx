import { useRef } from 'react'
import { ArrowUpRight } from '../Logo/icons'
import { PASOS, REPO_DEVOPS } from '../../data/tecnologia'
import { tramo, useEscena } from '../../hooks/useEscena'
import Usa from './usa'

const ULTIMO = PASOS.length - 1
const serie = (n) => Array.from({ length: n }, (_, i) => <i key={i} style={{ '--i': i }} />)

/* Una escena por paso. Se mueven con --e: 0 cuando falta llegar, 1 al llegar. */
const DIBUJOS = {
  prueba: <div className="pb-esc pb-esc--prueba">{serie(56)}</div>,
  revisa: (
    <div className="pb-esc pb-esc--revisa">
      {serie(7)}
      <b />
    </div>
  ),
  ensaya: <div className="pb-esc pb-esc--ensaya">{serie(3)}</div>,
  empaqueta: (
    <div className="pb-esc pb-esc--empaqueta">
      <b />
      <div>{serie(7)}</div>
    </div>
  ),
  vigila: <div className="pb-esc pb-esc--vigila">{serie(10)}</div>,
}

/**
 * Un cambio en el código viaja de costado por las cinco etapas. La cápsula y
 * las etapas avanzan a la vez, así siempre se ve de dónde viene y a dónde va.
 */
function Viaje() {
  const ventana = useRef(null)
  const cinta = useRef(null)
  const capsula = useRef(null)
  const hecho = useRef(null)

  const pista = useEscena((p) => {
    const pasos = Array.from(cinta.current.querySelectorAll('.pb-paso'))
    if (p === null) {
      ;[cinta, capsula, hecho].forEach((r) => r.current.removeAttribute('style'))
      pasos.forEach((el) => el.removeAttribute('style'))
      return
    }
    // Arranca un poco antes de la primera y se queda un momento en la última
    const q = -0.6 + p * (ULTIMO + 0.9)
    const ancho = pasos[0].offsetWidth
    const total = ancho * pasos.length
    const avance = tramo(q, 0, ULTIMO)
    const sobra = Math.max(0, total - ventana.current.clientWidth)
    cinta.current.style.transform = `translate3d(${(-avance * sobra).toFixed(1)}px, 0, 0)`
    capsula.current.style.transform = `translate3d(${(avance * ULTIMO * ancho).toFixed(1)}px, 0, 0)`
    hecho.current.style.transform = `scaleX(${((avance * ULTIMO) / pasos.length).toFixed(4)})`
    pasos.forEach((el, i) => {
      el.style.setProperty('--e', tramo(q, i - 0.55, i).toFixed(3))
      el.style.setProperty('--s', tramo(q, i + 0.4, i + 0.8).toFixed(3))
    })
  })

  return (
    <div className="pb-viaje" ref={pista}>
      <div className="pb-viaje__cuadro">
        <div className="container">
          <header className="pb-viaje__head">
            <h3 className="pb-display pb-capas__nombre">Qué pasa cuando cambio algo</h3>
            <a className="pb-link" href={REPO_DEVOPS} target="_blank" rel="noreferrer noopener">
              Mi proyecto final de DevOps <ArrowUpRight width={14} height={14} />
            </a>
          </header>

          <div className="pb-viaje__ventana" ref={ventana}>
            <div className="pb-viaje__cinta" ref={cinta}>
              <span className="pb-viaje__via" aria-hidden="true" />
              <span className="pb-viaje__via pb-viaje__via--hecho" ref={hecho} aria-hidden="true" />
              <span className="pb-viaje__capsula" ref={capsula} aria-hidden="true">
                <img src="/logo.png" alt="" width={24} height={17} />
              </span>
              <ol>
                {PASOS.map((c) => (
                  <li className="pb-paso" key={c.id}>
                    <div className="pb-paso__escena" aria-hidden="true">
                      {DIBUJOS[c.id]}
                    </div>
                    <span className="pb-paso__nodo" aria-hidden="true" />
                    <h4 className="pb-display pb-d3">{c.nombre}</h4>
                    <p className="pb-paso__frase">{c.frase}</p>
                    <Usa lista={c.usa} />
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
export default Viaje
