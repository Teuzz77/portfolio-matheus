import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Inicio from './pages/Inicio.jsx'
import Projetos from './pages/Projetos.jsx'
import Contato from './pages/Contato.jsx'

function App() {
  return (
    // Todas as páginas ficam dentro do Layout (Header + página + Rodapé)
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/projetos" element={<Projetos />} />
        <Route path="/contato" element={<Contato />} />
      </Route>
    </Routes>
  )
}

export default App
