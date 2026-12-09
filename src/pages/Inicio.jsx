import Sobre from '../components/Sobre.jsx'
import SobreMim from '../components/SobreMim.jsx'
import Formacao from '../components/Formacao.jsx'
import Conhecimentos from '../components/Conhecimentos.jsx'
import Projetos from '../components/Projetos.jsx'
import Contato from '../components/Contato.jsx'

// Página única que rola, como no site original
function Inicio() {
  return (
    <>
      <Sobre />
      <SobreMim />
      <Formacao />
      <Conhecimentos />
      <Projetos />
      <Contato />
    </>
  )
}

export default Inicio
