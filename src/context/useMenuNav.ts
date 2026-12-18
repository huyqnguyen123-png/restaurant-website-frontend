import { createContext, useContext } from 'react'

export interface MenuNavContextValue {
  categories: string[]
  activeCategory: string
  setCategories: (categories: string[]) => void
  setActiveCategory: (category: string) => void
  // True while the Menu page is mounted — lets the Sidebar know it should
  // show the category list instead of the main navigation.
  onMenuPage: boolean
  setOnMenuPage: (value: boolean) => void
}

export const MenuNavContext = createContext<MenuNavContextValue | undefined>(undefined)

export function useMenuNav() {
  const context = useContext(MenuNavContext)
  if (!context) {
    throw new Error('useMenuNav must be used within a MenuNavProvider')
  }
  return context
}
