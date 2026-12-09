import { NavLink } from 'react-router-dom'
import { useTheme } from '../hooks/useTheme.js'

function Header() {
  const { tema, alternarTema } = useTheme()

  return (
    <header className="topo">
      <strong>Matheus Froes Martins</strong>
      <nav>
        {/* NavLink coloca a classe "active" no link da página atual */}
        <NavLink to="/" end>Início</NavLink>
        <NavLink to="/repositorios">Repositórios</NavLink>
        <NavLink to="/contato">Contato</NavLink>
        <button className="tema" onClick={alternarTema}>
          {tema === 'escuro' ? 'Tema claro' : 'Tema escuro'}
        </button>
      </nav>
    </header>
  )
}

export default Header
