import Button from './Button.jsx'

function Sobre() {
  return (
    <section id="sobre" className="sobre">
      <img src="/foto.jpg" alt="Foto de Matheus Froes Martins" />
      <div>
        <span className="destaque">Estudante de tecnologia</span>
        <h1>Matheus Froes Martins</h1>
        <p>Estudante de Análise e Desenvolvimento de Sistemas, em São Luís.</p>
        <ul className="infos">
          <li>São Luís - MA</li>
          <li>19 anos</li>
          <li>Cursando ADS</li>
          <li>Técnico em Informática</li>
        </ul>
        <div className="mt-4">
          <Button href="#projetos">Ver projetos</Button>
        </div>
      </div>
    </section>
  )
}

export default Sobre
