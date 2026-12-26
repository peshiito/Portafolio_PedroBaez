import { MemojiCarril } from '../Memoji/memoji'
import Capas from './capas'
import Viaje from './viaje'
import './tecnologia.css'

/** Dos escenas atadas al scroll: de qué está hecho un sitio y cómo se publica un cambio. */
function Tecnologia() {
  return (
    <section className="pb-section" id="tecnologia">
      <MemojiCarril
        seccion="tecnologia"
        nombre="completo"
        alt="Memoji de Pedro asomado detrás de una notebook"
      />
      <Capas />
      <Viaje />
    </section>
  )
}
export default Tecnologia
