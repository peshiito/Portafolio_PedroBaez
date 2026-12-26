import { Link, useLocation } from 'react-router-dom'

/**
 * El logo. Desde otra página lleva a la home; si ya estamos en la home, sube
 * hasta arriba: la ruta no cambia, así que ScrollToTop no se entera.
 */
function InicioLink({ className, onClick, children }) {
  const { pathname } = useLocation()

  const alClic = (e) => {
    onClick?.()
    // Con Ctrl, Cmd o Shift se abre en otra pestaña: acá no se mueve nada
    if (e.ctrlKey || e.metaKey || e.shiftKey) return
    if (pathname === '/') window.scrollTo(0, 0)
  }

  return (
    <Link className={className} to="/" onClick={alClic} aria-label="Pedro Baez, inicio">
      {children}
    </Link>
  )
}
export default InicioLink
