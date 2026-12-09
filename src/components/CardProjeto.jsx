import Card from './Card.jsx'
import Button from './Button.jsx'

// No card aparece só a PRIMEIRA imagem, numa área de proporção fixa (16:9).
// onError esconde a imagem caso o arquivo não exista.
function Capa({ src, alt }) {
  return (
    <img
      src={src}
      alt={alt}
      className="block aspect-video w-full object-cover object-top"
      onError={(e) => (e.target.style.display = 'none')}
    />
  )
}

function CardProjeto({ projeto }) {
  const { id, titulo, tipo, descricao, tecnologias, imagens } = projeto

  return (
    <Card semPadding>
      {imagens && imagens.length > 0 ? (
        <Capa src={imagens[0]} alt={'Imagem do projeto ' + titulo} />
      ) : (
        <div className="banner">{titulo.charAt(0)}</div>
      )}
      <div className="conteudo">
        <span>{tipo}</span>
        <h3>{titulo}</h3>
        <p>{descricao}</p>
        <ul className="tecnologias">
          {tecnologias.map((tec) => (
            <li key={tec}>{tec}</li>
          ))}
        </ul>
        {/* Abre a página do projeto: /projetos/1, /projetos/2... */}
        <div className="mt-4">
          <Button to={'/projetos/' + id}>Ver detalhes</Button>
        </div>
      </div>
    </Card>
  )
}

export default CardProjeto
