import { createContext, useContext } from 'react'

export const ThemeContext = createContext(null)

export function useTheme() {
  const context = useContext(ThemeContext)

  if (!context) {
    throw new Error('ThemeProvider가 필요합니다.')
  }

  return context
}