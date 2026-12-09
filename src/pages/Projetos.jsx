import { useState, useEffect } from 'react'
import { projetos } from '../dados.js'
import { buscarRepositorios } from '../services/api.js'
import CardProjeto from '../components/CardProjeto.jsx'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'

const filtros = ['Todos', 'Faculdade', 'Pessoal']

function Projetos() {
  // useState: guarda o filtro escolhido
  const [filtro, setFiltro] = useState('Todos')

  // useState: guarda os repositórios, o "carregando" e o erro
  const [repos, setRepos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  // useEffect com [] roda uma vez, quando a página abre, e busca os repositórios (fetch)
  useEffect(() => {
    buscarRepositorios()
      .then((dados) => setRepos(dados))
      .catch(() => setErro('Erro ao carregar os repositórios do GitHub.'))
      .finally(() => setCarregando(false))
  }, [])

  // Mostra só os projetos do filtro escolhido
  const projetosVisiveis = projetos.filter(
    (projeto) => filtro === 'Todos' || projeto.tipo === filtro
  )

  return (
    <>
      <section>
        <h2>Projetos</h2>

        <div className="filtros">
          {filtros.map((nome) => (
            <Button key={nome} contorno ativo={filtro === nome} onClick={() => setFiltro(nome)}>
              {nome}
            </Button>
          ))}
        </div>

        <div className="grade">
          {projetosVisiveis.map((projeto) => (
            <CardProjeto
              key={projeto.id}
              titulo={projeto.titulo}
              tipo={projeto.tipo}
              descricao={projeto.descricao}
              tecnologias={projeto.tecnologias}
              link={projeto.link}
              imagem={projeto.imagem}
              imagem2={projeto.imagem2}
            />
          ))}
        </div>
      </section>

      <section>
        <h2>Meus repositórios no GitHub</h2>

        {carregando && <p>Carregando repositórios...</p>}
        {erro && <p>{erro}</p>}

        <div className="grade">
          {repos.map((repo) => (
            <Card key={repo.id}>
              <span>{repo.language || 'Sem linguagem'}</span>
              <h3>{repo.name}</h3>
              <p>{repo.description || 'Sem descrição.'}</p>
              <div className="mt-3">
                <Button href={repo.html_url}>Ver no GitHub</Button>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </>
  )
}

export default Projetos
