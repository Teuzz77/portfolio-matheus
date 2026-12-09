import { conhecimentos, competencias } from '../dados.js'

function Conhecimentos() {
  return (
    <section id="conhecimentos">
      <h2>Conhecimentos</h2>
      <ul className="tags">
        {conhecimentos.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h2 className="subtitulo">Competências</h2>
      <ul className="tags">
        {competencias.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}

export default Conhecimentos
