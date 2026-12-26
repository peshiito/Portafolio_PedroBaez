import { useEffect, useRef } from 'react'

/** Cuándo la pantalla queda fija. Tiene que ser igual al @media de tecnologia.css. */
const FIJA = '(prefers-reduced-motion: no-preference) and (min-height: 600px)'

/** Lleva `v` a 0–1 según dónde cae entre `desde` y `hasta`. */
export const tramo = (v, desde, hasta) => Math.min(1, Math.max(0, (v - desde) / (hasta - desde)))

/**
 * Una escena que se queda fija mientras scrolleás. El elemento es alto y su
 * primer hijo es `sticky`; `pintar` recibe el avance, de 0 a 1.
 *
 * El avance persigue al scroll con un poco de inercia, para que la rueda del
 * mouse no se vea a saltos. Con movimiento reducido, o en pantallas bajas, no
 * hay escena: se llama una sola vez con `null` y se muestra todo quieto.
 */
export function useEscena(pintar) {
  const ref = useRef(null)
  const ultima = useRef(pintar)
  useEffect(() => {
    ultima.current = pintar
  })

  useEffect(() => {
    const pista = ref.current
    const cuadro = pista.firstElementChild
    const fija = matchMedia(FIJA)
    let raf = 0
    let actual = null
    let antes = 0
    let tope = 0
    let recorrido = 1

    const meta = () => tramo(tope - pista.getBoundingClientRect().top, 0, recorrido)

    const paso = (ahora) => {
      const dt = Math.min(0.05, (ahora - antes) / 1000)
      antes = ahora
      const destino = meta()
      if (actual === null) actual = destino
      actual += (destino - actual) * (1 - Math.exp(-dt * 11))
      const llego = Math.abs(destino - actual) < 0.0005
      if (llego) actual = destino
      ultima.current(actual)
      raf = llego ? 0 : requestAnimationFrame(paso)
    }
    const pedir = () => {
      if (raf || !fija.matches) return
      antes = performance.now()
      raf = requestAnimationFrame(paso)
    }
    const medir = () => {
      if (!fija.matches) {
        cancelAnimationFrame(raf)
        raf = 0
        actual = null
        ultima.current(null)
        return
      }
      tope = parseFloat(getComputedStyle(cuadro).top) || 0
      recorrido = Math.max(1, pista.offsetHeight - cuadro.offsetHeight)
      pedir()
    }

    medir()
    addEventListener('scroll', pedir, { passive: true })
    addEventListener('resize', medir, { passive: true })
    fija.addEventListener('change', medir)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('scroll', pedir)
      removeEventListener('resize', medir)
      fija.removeEventListener('change', medir)
    }
  }, [])

  return ref
}
