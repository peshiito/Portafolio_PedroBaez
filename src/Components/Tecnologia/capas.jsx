import { useRef, useState } from 'react'
import { TecLogo } from '../Logo/tec'
import { CAPAS } from '../../data/tecnologia'
import { tramo, useEscena } from '../../hooks/useEscena'
import Usa from './usa'

// En qué parte del recorrido pasa cada cosa
const ABRE = [0.05, 0.17]
const CIERRA = [0.87, 0.97]
const FIN = CAPAS.length + 1

const suave = (t) => (1 - Math.cos(Math.PI * t)) / 2

const cualToca = (p) => {
  if (p < 0.11) return 0
  if (p >= CIERRA[0]) return FIN
  return 1 + Math.min(CAPAS.length - 1, Math.floor(tramo(p, 0.11, CIERRA[0]) * CAPAS.length))
}

/* Lo que lleva dibujado cada capa */
const DIBUJOS = {
  pantalla: (
    <div className="pb-dib pb-dib--pantalla">
      <i />
      <b />
      <b />
      <em />
      <span>
        <i />
        <i />
        <i />
      </span>
    </div>
  ),
  servidor: (
    <div className="pb-dib pb-dib--servidor">
      <p>
        <i /> POST /pedidos <b>201</b>
      </p>
      <p>
        <i /> POST /cobros <b>200</b>
      </p>
      <p>
        <i /> GET /cocina <b>200</b>
      </p>
    </div>
  ),
  datos: (
    <div className="pb-dib pb-dib--datos">
      {Array.from({ length: 20 }, (_, i) => (
        <i key={i} />
      ))}
    </div>
  ),
  seguridad: (
    <svg className="pb-dib pb-dib--seguridad" viewBox="0 0 48 48" fill="none">
      <path d="M24 4 41 10v13c0 11-7 18-17 21C14 41 7 34 7 23V10z" />
      <path d="m16 24 6 6 11-12" />
    </svg>
  ),
}

/**
 * La maqueta de la portada, desarmada: arranca de frente, como se ve un sitio,
 * se acuesta y se separa en capas. Al final se vuelve a armar.
 */
function Capas() {
  const [activa, setActiva] = useState(0)
  const torre = useRef(null)

  const pista = useEscena((p) => {
    const nodo = torre.current
    // Sin escena queda abierta y quieta, como una lámina
    const a = p === null ? 1 : suave(tramo(p, ...ABRE)) * (1 - suave(tramo(p, ...CIERRA)))
    const aire = nodo.offsetWidth * 0.3
    nodo.style.transform = `rotateX(${(56 * a).toFixed(2)}deg) rotateZ(${(-40 * a).toFixed(2)}deg)`
    Array.from(nodo.children).forEach((capa, i) => {
      const z = ((CAPAS.length - 1) / 2 - i) * (2 + aire * a)
      capa.style.transform = `translateZ(${z.toFixed(1)}px)`
    })
    setActiva(p === null ? 0 : cualToca(p))
  })

  const estado = (i) => (i === activa ? 'on' : undefined)
  const estadoCapa = (i) => (i < activa && activa < FIN ? 'antes' : estado(i))

  return (
    <div className="pb-capas" ref={pista}>
      <div className="pb-capas__cuadro">
        <div className="container pb-capas__grid">
          <div className="pb-capas__textos">
            <header className="pb-capas__txt" data-estado={estado(0)}>
              <p className="pb-mono pb-head__label">(05) Tecnología</p>
              <h2 className="pb-display pb-d2">Qué hay detrás de lo que ves</h2>
            </header>
            {CAPAS.map((c, i) => (
              <div className="pb-capas__txt" data-estado={estado(i + 1)} key={c.id}>
                <h3 className="pb-display pb-capas__nombre">{c.nombre}</h3>
                <p className="pb-capas__frase">{c.frase}</p>
                <Usa lista={c.usa} />
              </div>
            ))}
            <p
              className="pb-display pb-capas__txt pb-capas__nombre pb-capas__fin"
              data-estado={estado(FIN)}
            >
              Y vos ves una sola cosa: que anda.
            </p>
          </div>

          <div className="pb-capas__escena" aria-hidden="true">
            <div className="pb-torre" ref={torre}>
              {CAPAS.map((c, i) => (
                <div className="pb-torre__piso" key={c.id}>
                  <div
                    className={`pb-torre__capa pb-torre__capa--${c.id}`}
                    data-estado={estadoCapa(i + 1)}
                  >
                    {DIBUJOS[c.id]}
                    {c.id !== 'pantalla' && (
                      <div className="pb-torre__logos">
                        {c.usa.map((t) => (
                          <TecLogo key={t} nombre={t} size={30} />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
export default Capas
