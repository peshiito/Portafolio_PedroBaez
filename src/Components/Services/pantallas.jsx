import './pantallas.css'

/**
 * Una pantallita por servicio: muestra en unos segundos lo que el texto
 * explicaría en un párrafo. Corre una sola vez al abrir la fila y queda en su
 * estado final, así no hay nada moviéndose sin parar al lado de la lectura.
 */
function Marco({ tipo, children }) {
  return (
    <div className={`pb-pan pb-pan--${tipo}`} aria-hidden="true">
      <div className="pb-pan__barra">
        <i />
        <i />
        <i />
      </div>
      <div className="pb-pan__cuerpo">{children}</div>
    </div>
  )
}

const Tilde = () => (
  <svg viewBox="0 0 24 24" fill="none" className="pb-pan__tilde">
    <path d="m5 12.5 4.5 4.5L19 7.5" pathLength="1" />
  </svg>
)

const Cursor = () => (
  <svg viewBox="0 0 24 24" className="pb-pan__cursor">
    <path d="M5 2.5 19.5 13l-6.6 1.1L9 20z" />
  </svg>
)

const PANTALLAS = {
  // La página se recorre sola: quién sos, qué hacés y dónde estás
  institucional: (
    <Marco tipo="institucional">
      <div className="pb-pan__larga">
        <section>
          <b />
          <b />
          <em />
        </section>
        <section className="pb-pan__tres">
          <i />
          <i />
          <i />
        </section>
        <section className="pb-pan__mapa">
          <svg viewBox="0 0 200 110" preserveAspectRatio="none">
            <path d="M0 34h200M0 78h200M48 0v110M128 0v110M0 110 90 0" />
          </svg>
          <span className="pb-pan__pin" />
        </section>
      </div>
    </Marco>
  ),
  // Un clic en el botón y empiezan a entrar las consultas
  landing: (
    <Marco tipo="landing">
      <div className="pb-pan__centro">
        <b />
        <b />
        <em>Quiero saber más</em>
      </div>
      <Cursor />
      <ul>
        <li>Nueva consulta</li>
        <li>Nueva consulta</li>
        <li>Nueva consulta</li>
      </ul>
    </Marco>
  ),
  // Un producto va al carrito y el pago entra
  tienda: (
    <Marco tipo="tienda">
      <span className="pb-pan__carrito">
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M3 4h2.5l2 11h10l2-8H6.5M9 19.5h.01M16 19.5h.01" />
        </svg>
        <b>1</b>
      </span>
      <div className="pb-pan__estante">
        {['uno', 'dos', 'tres'].map((n) => (
          <div key={n}>
            <i className={`pb-pan__prod pb-pan__prod--${n}`} />
            <u />
          </div>
        ))}
        <i className="pb-pan__prod pb-pan__prod--dos pb-pan__vuela" />
      </div>
      <p>
        <Tilde /> Pago aprobado
      </p>
    </Marco>
  ),
  // El sitio nuevo barre al viejo
  rediseno: (
    <Marco tipo="rediseno">
      <div className="pb-pan__viejo">
        <strong>¡¡Bienvenidos a nuestra web!!</strong>
        <span>Inicio | Empresa | Fotos | Contacto</span>
        <i />
        <span>Sitio en construcción. Última actualización: 2011</span>
      </div>
      <div className="pb-pan__nuevo">
        <b />
        <b />
        <em />
        <div className="pb-pan__tres">
          <i />
          <i />
          <i />
        </div>
      </div>
      <span className="pb-pan__filo" />
    </Marco>
  ),
  // Algo se rompe y vuelve a su lugar
  mantenimiento: (
    <Marco tipo="mantenimiento">
      <b />
      <div className="pb-pan__tres">
        <i />
        <i className="pb-pan__roto" />
        <i />
      </div>
      <p className="pb-pan__estado">
        <span className="pb-pan__mal">Algo se rompió</span>
        <span className="pb-pan__bien">
          <Tilde /> Ya está arreglado
        </span>
      </p>
    </Marco>
  ),
}

function Pantalla({ servicio }) {
  return PANTALLAS[servicio]
}
export default Pantalla
