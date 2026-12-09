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

      {projeto.imagem && (
        <img
          src={projeto.imagem}
          alt={'Imagem do projeto ' + projeto.titulo}
          className="mb-5 block w-full rounded-xl"
          onError={(e) => (e.target.style.display = 'none')}
        />
      )}
      {projeto.imagem2 && (
        <img
          src={projeto.imagem2}
          alt={'Segunda imagem do projeto ' + projeto.titulo}
          className="mb-5 block w-full rounded-xl"
          onError={(e) => (e.target.style.display = 'none')}
        />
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
