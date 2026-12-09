import Button from './Button.jsx'

function Sobre() {
  return (
    <section id="sobre" className="sobre">
      <img src="/foto.jpg" alt="Foto de Matheus Froes" />
      <div>
        <span className="destaque">Estudante de tecnologia</span>
        <h1>Matheus Froes</h1>
        <p>
          Tenho 19 anos e estudo Análise e Desenvolvimento de Sistemas no Ceuma,
          em São Luís, onde estou completando o primeiro ano. Gosto de IA, de código
          e de criar soluções.
        </p>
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
