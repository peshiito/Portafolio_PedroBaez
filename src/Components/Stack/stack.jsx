import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from '../Logo/icons'
import { TecLogo } from '../Logo/tec'
import { MemojiCarril } from '../Memoji/memoji'
import { PROJECTS } from '../../data/projects'
import { DEVOPS, PARA_QUE, REPO_DEVOPS, STACK } from '../../data/tecnologia'
import './stack.css'

const DONDE = Object.assign({}, ...STACK.map((g) => g.tecs))
const TODAS = Object.keys(DONDE)
const OBRAS = [
  ...PROJECTS.map((p) => ({ id: p.slug, nombre: p.name.replace(/\.$/, '') })),
  { id: DEVOPS, nombre: 'Proyecto final de DevOps' },
]

/**
 * El tablero se lee en los dos sentidos: un proyecto prende lo que lleva
 * adentro, y una tecnología prende los proyectos donde está.
 */
function Stack() {
  const [elegido, setElegido] = useState(null) // { obra } o { tec }

  const obra = OBRAS.find((o) => o.id === elegido?.obra)
  const tec = elegido?.tec
  const tecPrendida = (t) => (obra ? DONDE[t].includes(obra.id) : t === tec)
  const obraPrendida = (o) => (tec ? DONDE[tec].includes(o.id) : o === obra)
  const alternar = (nuevo, prendido) => setElegido(prendido ? null : nuevo)

  return (
    <section className="pb-section pb-inverse pb-stack" id="stack">
      <MemojiCarril
        seccion="stack"
        nombre="completo"
        alt="Memoji de Pedro asomado detrás de una notebook"
      />
      <div className="container">
        <header className="pb-stack__head pb-reveal">
          <p className="pb-mono pb-head__label">(06) Stack</p>
          <h2 className="pb-display pb-d2">Con qué trabajo</h2>
          <p className="pb-stack__general">
            Mi base es <strong>React</strong> en la pantalla, <strong>Node</strong> con{' '}
            <strong>TypeScript</strong> en el servidor, <strong>MySQL</strong> para los datos y{' '}
            <strong>Docker</strong> para publicar. Lo demás lo sumo cuando el proyecto lo pide.
          </p>
        </header>

        <div className="pb-stack__obras pb-reveal" role="group" aria-label="Proyectos">
          {OBRAS.map((o) => (
            <button
              type="button"
              key={o.id}
              aria-pressed={o === obra}
              data-on={obraPrendida(o) || undefined}
              onClick={() => alternar({ obra: o.id }, o === obra)}
            >
              {o.nombre}
            </button>
          ))}
        </div>

        <div className="pb-stack__dato" aria-live="polite">
          {!elegido && <p>Tocá un proyecto y mirá con qué está hecho.</p>}
          {tec && (
            <p>
              <strong>{tec}.</strong> {PARA_QUE[tec]}. En{' '}
              {DONDE[tec].length === 1 ? 'un proyecto' : `${DONDE[tec].length} proyectos`}.
            </p>
          )}
          {obra && (
            <>
              <p>
                <strong>{obra.nombre}.</strong> {TODAS.filter(tecPrendida).length} tecnologías.
              </p>
              {obra.id === DEVOPS ? (
                <a className="pb-link" href={REPO_DEVOPS} target="_blank" rel="noreferrer noopener">
                  Ver el código <ArrowUpRight width={14} height={14} />
                </a>
              ) : (
                <Link className="pb-link" to={`/proyectos/${obra.id}`}>
                  Ver el proyecto <ArrowUpRight width={14} height={14} />
                </Link>
              )}
            </>
          )}
        </div>

        <div className="pb-stack__tablero pb-reveal" data-elegido={elegido ? '' : undefined}>
          {STACK.map((g) => (
            <div className="pb-stack__fila" key={g.nombre}>
              <div>
                <h3 className="pb-display pb-d3">{g.nombre}</h3>
                <p className="pb-stack__aclara">{g.aclara}</p>
              </div>
              <ul>
                {Object.keys(g.tecs).map((t) => (
                  <li key={t} style={{ '--i': TODAS.indexOf(t) }}>
                    <button
                      type="button"
                      aria-pressed={t === tec}
                      data-on={tecPrendida(t) || undefined}
                      onClick={() => alternar({ tec: t }, t === tec)}
                    >
                      <TecLogo nombre={t} size={34} />
                      <span>{t}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
export default Stack
