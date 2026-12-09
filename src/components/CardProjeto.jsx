function CardProjeto({ titulo, tipo, descricao, tecnologias, link }) {
  return (
    <article className="card projeto">
      <div className="banner">{titulo.charAt(0)}</div>
      <div className="conteudo">
        <span>{tipo}</span>
        <h3>{titulo}</h3>
        <p>{descricao}</p>
        <ul className="tecnologias">
          {tecnologias.map((tec) => (
            <li key={tec}>{tec}</li>
          ))}
        </ul>
        {link && (
          <a href={link} target="_blank" rel="noreferrer">
            Ver projeto
          </a>
        )}
      </div>
    </article>
  )
}

export default CardProjeto
