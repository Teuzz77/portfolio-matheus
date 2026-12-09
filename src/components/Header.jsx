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
        <button className="tema" onClick={alternarTema} aria-label="Alternar tema">
          {/* No celular mostra só o ícone; no computador mostra o texto */}
          <span className="sm:hidden">{tema === 'escuro' ? '☀️' : '🌙'}</span>
          <span className="hidden sm:inline">{tema === 'escuro' ? 'Tema claro' : 'Tema escuro'}</span>
        </button>
      </nav>
    </header>
  )
}

export default Header
