import { useState } from 'react'
import type { ReactNode } from 'react'
import { MenuNavContext } from './useMenuNav'

export function MenuNavProvider({ children }: { children: ReactNode }) {
  const [categories, setCategories] = useState<string[]>([])
  const [activeCategory, setActiveCategory] = useState('all')
  const [onMenuPage, setOnMenuPage] = useState(false)

  return (
    <MenuNavContext.Provider
      value={{ categories, activeCategory, setCategories, setActiveCategory, onMenuPage, setOnMenuPage }}
    >
      {children}
    </MenuNavContext.Provider>
  )
}
