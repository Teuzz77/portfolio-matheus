import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header.jsx'
import Rodape from './Rodape.jsx'
import { useTheme } from '../hooks/useTheme.js'

function Layout() {
  const { tema } = useTheme()
  const { pathname } = useLocation()

  // Ao trocar de página, volta para o topo
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    // A classe (escuro ou claro) troca as cores do site
    <div className={tema}>
      <Header />
      <main>
        {/* Outlet: aqui aparece a página da rota atual */}
        <Outlet />
      </main>
      <Rodape />
    </div>
  )
}

export default Layout
