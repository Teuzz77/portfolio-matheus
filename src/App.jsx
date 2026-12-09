import { useState } from 'react'
import Header from './components/Header.jsx'
import Sobre from './components/Sobre.jsx'
import Formacao from './components/Formacao.jsx'
import Conhecimentos from './components/Conhecimentos.jsx'
import Projetos from './components/Projetos.jsx'
import Contato from './components/Contato.jsx'
import Rodape from './components/Rodape.jsx'

function App() {
  const [tema, setTema] = useState('escuro')

  function alternarTema() {
    setTema(tema === 'escuro' ? 'claro' : 'escuro')
  }

  return (
    <div className={tema}>
      <Header tema={tema} alternarTema={alternarTema} />
      <main>
        <Sobre />
        <Formacao />
        <Conhecimentos />
        <Projetos />
        <Contato />
      </main>
      <Rodape />
    </div>
  )
}

export default App
