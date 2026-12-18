import { createContext, useContext } from 'react'
import type { MenuItem } from '../types/menu'

export interface CartItem {
  menuItemId: number
  nameEn: string
  nameDe: string | null
  price: number
  quantity: number
}

export interface CartContextValue {
  items: CartItem[]
  addItem: (menuItem: MenuItem, quantity: number) => void
  removeItem: (menuItemId: number) => void
  updateQuantity: (menuItemId: number, quantity: number) => void
  clearCart: () => void
  totalItemCount: number
  subtotal: number
}

export const CartContext = createContext<CartContextValue | undefined>(undefined)

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
