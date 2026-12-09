import { useState } from 'react'
import { projetos } from '../dados.js'
import CardProjeto from './CardProjeto.jsx'

const filtros = ['Todos', 'Faculdade', 'Pessoal']

function Projetos() {
  const [filtro, setFiltro] = useState('Todos')

  const projetosVisiveis = projetos.filter(
    (projeto) => filtro === 'Todos' || projeto.tipo === filtro
  )

  return (
    <section id="projetos">
      <h2>Projetos</h2>

      <div className="filtros">
        {filtros.map((nome) => (
          <button
            key={nome}
            className={filtro === nome ? 'ativo' : ''}
            onClick={() => setFiltro(nome)}
          >
            {nome}
          </button>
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
          />
        ))}
      </div>
    </section>
  )
}

export default Projetos
