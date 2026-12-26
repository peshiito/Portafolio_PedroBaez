import { useEffect, useRef } from 'react'
import { ArrowUpRight } from '../Logo/icons'
import { MemojiCarril } from '../Memoji/memoji'
import './compare.css'

/* La pregunta va completa: cada renglón se tiene que entender solo */
const TEMAS = [
  { pregunta: '¿Cómo se ve?', plantilla: 'Igual a otros mil', medida: 'Solo tuyo' },
  { pregunta: '¿Cómo se paga?', plantilla: 'Una cuota por mes', medida: 'Una sola vez' },
  { pregunta: '¿Cómo funciona?', plantilla: 'Lento y pesado', medida: 'Optimizado y seguro' },
  { pregunta: '¿Está listo para Google?', plantilla: 'Arreglate solo', medida: 'Lo preparo yo' },
  { pregunta: 'Si algo falla, ¿quién te ayuda?', plantilla: 'Un robot', medida: 'Yo, por WhatsApp' },
]

/* Trazos de marcador: rellenos y desparejos, para que ninguno salga igual */
const TRAZOS = [
  'M2 24C70 13 150 19 230 14S350 8 398 11L396 19C330 17 270 24 190 24S60 27 4 33Z',
  'M3 13C90 20 170 12 250 18S360 22 397 17L399 25C320 31 250 25 170 26S50 24 2 22Z',
  'M2 28C100 21 200 23 290 14S370 9 398 6L397 15C340 20 280 26 200 29S70 32 5 36Z',
]

function Tachado({ trazo = 0, children }) {
  return (
    <s className="pb-tacha">
      {children}
      <svg viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d={TRAZOS[trazo % TRAZOS.length]} />
      </svg>
    </s>
  )
}

/**
 * Una lista corregida a mano: cada renglón llega con la versión de plantilla,
 * el marcador la tacha y al lado aparece la versión a medida.
 */
function Compare() {
  const seccion = useRef(null)

  useEffect(() => {
    // Espera a que el renglón suba un poco: primero se lee, después se tacha
    // El margen de arriba cuenta también los que se pasaron de largo scrolleando rápido
    const io = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((e) => {
          if (!e.isIntersecting) return
          e.target.setAttribute('data-tachado', '')
          io.unobserve(e.target)
        }),
      { rootMargin: '99999px 0px -26% 0px', threshold: 0.6 },
    )
    seccion.current.querySelectorAll('[data-renglon]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section className="pb-section pb-inverse pb-cmp" id="comparativa" ref={seccion}>
      <MemojiCarril
        tipo="inicio"
        haciaDerecha={false}
        seccion="comparativa"
        nombre="landing"
        alt="Memoji de Pedro mostrando un celular"
      />
      <div className="container">
        <header className="pb-cmp__head">
          <p className="pb-mono pb-head__label">(02) Antes de decidir</p>
          <h2 className="pb-display pb-d2" data-renglon="">
            <Tachado trazo={2}>Hacerlo solo</Tachado> <br />o hacerlo bien
          </h2>
        </header>

        <ul className="pb-cmp__lista">
          {TEMAS.map((t, i) => (
            <li key={t.pregunta} data-renglon="">
              <h3 className="pb-cmp__pregunta">{t.pregunta}</h3>
              <p className="pb-display pb-cmp__frase">
                <span className="visually-hidden">Con una plantilla: </span>
                <Tachado trazo={i}>{t.plantilla}</Tachado>{' '}
                <span className="visually-hidden">A medida: </span>
                <strong>{t.medida}</strong>
              </p>
            </li>
          ))}
        </ul>

        <a className="pb-btn pb-btn--red pb-reveal" href="#contacto">
          Empecemos tu proyecto <ArrowUpRight />
        </a>
      </div>
    </section>
  )
}
export default Compare
