import { useId, useState } from 'react'
import { WhatsAppIcon } from '../Logo/whatsapp'
import { MemojiCarril } from '../Memoji/memoji'
import { linkWhatsApp } from '../../data/contacto'
import './probalo.css'

const RUBROS = [
  {
    id: 'comida',
    nombre: 'Comida',
    titular: 'Hecho hoy, para comer hoy',
    boton: 'Ver la carta',
    cosas: ['Desayunos', 'Almuerzos', 'Postres'],
    dibujo: 'M14 24h34v14a14 14 0 0 1-14 14h-6a14 14 0 0 1-14-14zM48 28h4a6 6 0 0 1 0 14h-4M24 10v8M34 10v8',
  },
  {
    id: 'belleza',
    nombre: 'Belleza',
    titular: 'Tu turno, en un minuto',
    boton: 'Reservar',
    cosas: ['Corte', 'Color', 'Barba'],
    dibujo: 'M24 46a8 8 0 1 1-16 0 8 8 0 0 1 16 0zM56 46a8 8 0 1 1-16 0 8 8 0 0 1 16 0zM21 40 44 8M43 40 20 8',
  },
  {
    id: 'taller',
    nombre: 'Taller',
    titular: 'Tu auto listo, sin vueltas',
    boton: 'Pedir turno',
    cosas: ['Frenos', 'Motor', 'Service'],
    dibujo: 'M42 10a14 14 0 0 0-14 18L10 46l8 8 18-18a14 14 0 0 0 18-18l-8 8-8-2-2-8z',
  },
  {
    id: 'ropa',
    nombre: 'Ropa',
    titular: 'Lo nuevo de la temporada',
    boton: 'Ver la tienda',
    cosas: ['Remeras', 'Buzos', 'Gorras'],
    dibujo: 'M22 10 8 18l6 12 6-3v27h24V27l6 3 6-12-14-8a10 10 0 0 1-20 0z',
  },
]

// Todos sostienen texto blanco encima con contraste suficiente
const COLORES = [
  { nombre: 'Rojo', valor: '#c9201a' },
  { nombre: 'Verde', valor: '#1f6b45' },
  { nombre: 'Azul', valor: '#2348b8' },
  { nombre: 'Violeta', valor: '#7a2f9e' },
  { nombre: 'Naranja', valor: '#a84a0c' },
]

const FONDOS = [
  { id: 'claro', nombre: 'Claro' },
  { id: 'oscuro', nombre: 'Oscuro' },
]

/** Un grupo de opciones: radios de verdad, así funciona con teclado y lector. */
function Opciones({ titulo, nombre, lista, valor, alElegir, children }) {
  return (
    <fieldset className="pb-prob__campo">
      <legend className="pb-mono">{titulo}</legend>
      <div className="pb-prob__opciones">
        {lista.map((o) => (
          <label key={o.nombre}>
            <input
              type="radio"
              name={nombre}
              checked={valor === o}
              onChange={() => alElegir(o)}
              className="visually-hidden"
            />
            {children(o)}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

/**
 * El visitante arma una idea de su sitio: nombre, rubro, color y fondo. No se
 * guarda ni se manda nada; solo viaja si él toca el botón y envía el mensaje.
 */
function Probalo() {
  const uid = useId()
  const [nombre, setNombre] = useState('')
  const [rubro, setRubro] = useState(RUBROS[0])
  const [color, setColor] = useState(COLORES[0])
  const [fondo, setFondo] = useState(FONDOS[0])

  const negocio = nombre.trim() || 'Tu negocio'
  const mensaje = `Hola Pedro, armé una idea en tu página. ${
    nombre.trim() ? `Mi negocio es ${nombre.trim()}` : 'Tengo un negocio'
  }, rubro ${rubro.nombre.toLowerCase()}, en ${color.nombre.toLowerCase()} con fondo ${fondo.nombre.toLowerCase()}. ¿Lo hablamos?`

  return (
    <section className="pb-section pb-inverse pb-prob" id="probalo">
      <MemojiCarril
        seccion="probalo"
        nombre="landing"
        alt="Memoji de Pedro mostrando un celular"
      />
      <div className="container">
        <header className="pb-prob__head pb-reveal">
          <p className="pb-mono pb-head__label">(06) Probalo</p>
          <h2 className="pb-display pb-d2">Mirá tu negocio en una web</h2>
        </header>

        <div className="pb-prob__grid pb-reveal">
          <div className="pb-prob__controles">
            <div className="pb-prob__campo">
              <label className="pb-mono" htmlFor={`${uid}-nombre`}>
                Cómo se llama
              </label>
              <input
                id={`${uid}-nombre`}
                className="pb-prob__nombre"
                type="text"
                maxLength={22}
                placeholder="Tu negocio"
                autoComplete="organization"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
              />
            </div>

            <Opciones titulo="Qué hace" nombre={`${uid}-rubro`} lista={RUBROS} valor={rubro} alElegir={setRubro}>
              {(o) => <span className="pb-prob__pildora">{o.nombre}</span>}
            </Opciones>

            <Opciones titulo="Color" nombre={`${uid}-color`} lista={COLORES} valor={color} alElegir={setColor}>
              {(o) => (
                <span className="pb-prob__color" style={{ '--c': o.valor }}>
                  <span className="visually-hidden">{o.nombre}</span>
                </span>
              )}
            </Opciones>

            <Opciones titulo="Fondo" nombre={`${uid}-fondo`} lista={FONDOS} valor={fondo} alElegir={setFondo}>
              {(o) => <span className="pb-prob__pildora">{o.nombre}</span>}
            </Opciones>
          </div>

          <div className="pb-prob__sitio" data-fondo={fondo.id} style={{ '--c': color.valor }} aria-hidden="true">
            <div className="pb-prob__menu">
              <b>{negocio}</b>
              <span>{rubro.boton}</span>
            </div>
            {/* La clave cambia con el rubro: el contenido vuelve a entrar */}
            <div className="pb-prob__cuerpo" key={rubro.id}>
              <strong className="pb-display">{rubro.titular}</strong>
              <div className="pb-prob__figura">
                <svg viewBox="0 0 64 64">
                  <path d={rubro.dibujo} pathLength="1" />
                </svg>
              </div>
              <ul>
                {rubro.cosas.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="pb-prob__pie pb-reveal">
          <a className="pb-btn pb-btn--red" href={linkWhatsApp(mensaje)} target="_blank" rel="noreferrer noopener">
            Quiero algo así <WhatsAppIcon />
          </a>
          <p className="pb-muted">Es una muestra rápida. El tuyo se diseña desde cero.</p>
        </div>
      </div>
    </section>
  )
}
export default Probalo
