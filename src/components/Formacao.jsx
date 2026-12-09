import { formacao } from '../dados.js'

function Formacao() {
  return (
    <section id="formacao">
      <h2>Formação</h2>
      <div className="grade">
        {formacao.map((item) => (
          <article className="card" key={item.curso}>
            <span>{item.status}</span>
            <h3>{item.curso}</h3>
            <p>{item.local}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Formacao
