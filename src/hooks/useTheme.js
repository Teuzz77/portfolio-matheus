import { useContext } from 'react'
import { ThemeContext } from '../contexts/ThemeContext.jsx'

// Hook simples: devolve { tema, alternarTema } do Context
export function useTheme() {
  return useContext(ThemeContext)
}
