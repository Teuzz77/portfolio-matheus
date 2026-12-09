import Button from './Button.jsx'

function Contato() {
  return (
    <section id="contato">
      <h2>Contato</h2>
      <div className="mt-4 flex flex-wrap gap-3">
        <Button href="https://wa.me/5598981187051?text=Olá%20Matheus,%20vi%20seu%20portfólio!">
          WhatsApp
        </Button>
        <Button href="https://github.com/Teuzz77">GitHub</Button>
      </div>
    </section>
  )
}

export default Contato
