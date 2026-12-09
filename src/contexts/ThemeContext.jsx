import { createContext, useState, useEffect } from 'react'

// Context: guarda o tema para qualquer componente poder usar
export const ThemeContext = createContext()

export function ThemeProvider({ children }) {
  // Ao abrir o site, lê o tema salvo no localStorage (se não tiver, usa 'escuro')
  const [tema, setTema] = useState(() => localStorage.getItem('tema') || 'escuro')

  // Sempre que o tema mudar, salva no localStorage
  useEffect(() => {
    localStorage.setItem('tema', tema)
  }, [tema])

  function alternarTema() {
    setTema(tema === 'escuro' ? 'claro' : 'escuro')
  }

  return (
    <ThemeContext.Provider value={{ tema, alternarTema }}>
      {children}
    </ThemeContext.Provider>
  )
}
