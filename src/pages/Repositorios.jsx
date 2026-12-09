import { useState, useEffect } from 'react'
import { buscarRepositorios } from '../services/api.js'
import Card from '../components/Card.jsx'
import Button from '../components/Button.jsx'

function Repositorios() {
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

  return (
    <section>
      <h2>Meus repositórios no GitHub</h2>

      {carregando && <p>Carregando repositórios...</p>}
      {erro && <p>{erro}</p>}

      <div className="grade">
        {repos.map((repo) => (
          <Card key={repo.id}>
            <span>{repo.language || 'Sem linguagem'}</span>
            <h3>{repo.name}</h3>
            {repo.description && <p>{repo.description}</p>}
            <div className="mt-3">
              <Button href={repo.html_url}>Ver no GitHub</Button>
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}

export default Repositorios
