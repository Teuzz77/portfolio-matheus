function Header({ tema, alternarTema }) {
  return (
    <header className="topo">
      <strong>Matheus Froes</strong>
      <nav>
        <a href="#sobre">Sobre</a>
        <a href="#formacao">Formação</a>
        <a href="#conhecimentos">Conhecimentos</a>
        <a href="#projetos">Projetos</a>
        <a href="#contato">Contato</a>
        <button className="tema" onClick={alternarTema}>
          {tema === 'escuro' ? 'Tema claro' : 'Tema escuro'}
        </button>
      </nav>
    </header>
  )
}

export default Header
