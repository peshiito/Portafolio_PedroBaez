import { useEffect, useState } from 'react'
import { useSeccionesMontadas } from '../../hooks/seccionesDiferidas'
import { WhatsAppIcon } from '../Logo/whatsapp'
import { linkWhatsApp } from '../../data/contacto'
import './whatsappflotante.css'

/**
 * Atajo a WhatsApp que acompaña el scroll.
 *
 * Aparece recién después del hero: arriba de todo competiría con el llamado
 * principal, y en el hero el botón ya está a la vista. Va solo el ícono: el
 * texto se repetía en cada pantalla.
 */
function WhatsAppFlotante() {
  const [pasoElHero, setPasoElHero] = useState(false)
  const [enContacto, setEnContacto] = useState(false)
  // Contacto se carga al acercarse: hasta entonces no hay nada que observar
  const montadas = useSeccionesMontadas()

  useEffect(() => {
    const onScroll = () => setPasoElHero(window.scrollY > window.innerHeight * 0.8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // En la sección de contacto el botón ya está en la página, y además este
  // quedaba encima del de enviar, los dos en rojo.
  useEffect(() => {
    const seccion = document.querySelector('#contacto')
    if (!seccion || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => setEnContacto(e.isIntersecting), {
      rootMargin: '-25% 0px -10% 0px',
    })
    io.observe(seccion)
    return () => io.disconnect()
  }, [montadas])

  const visible = pasoElHero && !enContacto

  return (
    <a
      className={`pb-wa ${visible ? 'is-in' : ''}`}
      href={linkWhatsApp('Hola Pedro, vi tu portafolio y quiero hacerte una consulta.')}
      target="_blank"
      rel="noreferrer noopener"
      aria-label="WhatsApp"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
    >
      <WhatsAppIcon width={26} height={26} />
    </a>
  )
}
export default WhatsAppFlotante
