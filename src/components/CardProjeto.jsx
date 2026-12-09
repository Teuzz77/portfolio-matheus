import Card from './Card.jsx'
import Button from './Button.jsx'

// Se o projeto tiver imagem, mostra a imagem. Se não, mostra a letra dourada.
// onError esconde a imagem caso o arquivo não exista.
function Capa({ src, alt }) {
  return (
    <img
      src={src}
      alt={alt}
      className="block h-40 w-full object-cover"
      onError={(e) => (e.target.style.display = 'none')}
    />
  )
}

function CardProjeto({ titulo, tipo, descricao, tecnologias, link, imagem, imagem2 }) {
  return (
    <Card semPadding>
      {imagem ? (
        <>
          <Capa src={imagem} alt={'Imagem do projeto ' + titulo} />
          {imagem2 && <Capa src={imagem2} alt={'Segunda imagem do projeto ' + titulo} />}
        </>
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
        {link && <Button href={link}>Ver projeto</Button>}
      </div>
    </Card>
  )
}

export default CardProjeto
