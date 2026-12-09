import { useParams, Link } from 'react-router-dom'
import { projetos } from '../dados.js'
import Button from '../components/Button.jsx'

function Projeto() {
  // useParams lê o :id que está na URL (ex.: /projetos/2)
  const { id } = useParams()

  // Procura o projeto com esse id (o id da URL vem como texto, por isso Number)
  const projeto = projetos.find((p) => p.id === Number(id))

  if (!projeto) {
    return (
      <section>
        <h2>Projeto não encontrado</h2>
        <Button to="/">Voltar</Button>
      </section>
    )
  }

  return (
    <section>
      <span className="destaque">{projeto.tipo}</span>
      <h2>{projeto.titulo}</h2>

      {/* Todas as imagens, inteiras (object-contain), uma embaixo da outra */}
      {projeto.imagens && (
        <div className="mb-5 flex flex-col gap-4">
          {projeto.imagens.map((src) => (
            <img
              key={src}
              src={src}
              alt={'Imagem do projeto ' + projeto.titulo}
              className="block w-full max-w-3xl rounded-xl object-contain"
              onError={(e) => (e.target.style.display = 'none')}
            />
          ))}
        </div>
      )}

      <p>{projeto.descricao}</p>

      <ul className="tecnologias">
        {projeto.tecnologias.map((tec) => (
          <li key={tec}>{tec}</li>
        ))}
      </ul>

      <div className="mt-4 flex flex-wrap gap-3">
        {projeto.link && <Button href={projeto.link}>Ver projeto</Button>}
        {/* Voltar para a página inicial, na seção de projetos */}
        <Button to="/" contorno>Voltar</Button>
      </div>
    </section>
  )
}

export default Projeto
