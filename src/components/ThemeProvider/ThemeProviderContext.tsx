import { createContext } from 'react'
import type { ThemeProviderState } from './ThemeProviderTypes'

const ThemeProviderContext = createContext<ThemeProviderState | undefined>(
  undefined,
)

export default ThemeProviderContext;
