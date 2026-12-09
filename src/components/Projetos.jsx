import { useState } from 'react'
import { projetos } from '../dados.js'
import CardProjeto from './CardProjeto.jsx'
import Button from './Button.jsx'

const filtros = ['Todos', 'Faculdade', 'Pessoal']

function Projetos() {
  // useState: guarda o filtro escolhido
  const [filtro, setFiltro] = useState('Todos')

  // Mostra só os projetos do filtro escolhido
  const projetosVisiveis = projetos.filter(
    (projeto) => filtro === 'Todos' || projeto.tipo === filtro
  )

  return (
    <section id="projetos">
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
          <CardProjeto key={projeto.id} projeto={projeto} />
        ))}
      </div>
    </section>
  )
}

export default Projetos
