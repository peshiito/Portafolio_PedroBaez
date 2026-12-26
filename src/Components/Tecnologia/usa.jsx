import { TecLogo } from '../Logo/tec'

/** Los logos con su nombre. */
function Usa({ lista }) {
  return (
    <ul className="pb-usa">
      {lista.map((t) => (
        <li key={t}>
          <TecLogo nombre={t} size={26} />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  )
}
export default Usa
