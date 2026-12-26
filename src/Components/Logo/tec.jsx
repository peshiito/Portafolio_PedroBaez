import { LOGOS } from '../../data/tecnologia'

/** El logo de una tecnología, en el color del texto. Decorativo: el nombre va al lado. */
export function TecLogo({ nombre, size = 24 }) {
  if (!LOGOS[nombre]) return null
  return (
    <svg width={size} height={size} fill="currentColor" aria-hidden="true" focusable="false">
      <use href={`/tecnologias.svg#${LOGOS[nombre]}`} />
    </svg>
  )
}
