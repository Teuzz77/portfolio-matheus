import Button from './Button.jsx'

function Sobre() {
  return (
    <section id="sobre" className="sobre">
      <img src="/foto.jpg" alt="Foto de Matheus Froes" />
      <div>
        <span className="destaque">Estudante de tecnologia</span>
        <h1>Matheus Froes</h1>
        <div className="max-w-xl">
          <p>
            Tenho 19 anos, moro em São Luís e estudo Análise e Desenvolvimento de Sistemas no Ceuma,
            onde estou completando o primeiro ano. Também tenho curso técnico em Informática e
            certificados do Coursera.
          </p>
          <p className="mt-3">
            Gosto de IA, de código e de criar soluções. Já desenvolvi o UniFlow e o CampusNav e
            agora estou aprendendo React.
          </p>
        </div>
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
