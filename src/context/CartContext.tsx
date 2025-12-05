import { createContext, useContext, useMemo } from 'react'
import type { ReactNode } from 'react'

import { useLocalStorage } from '../hooks/useLocalStorage'
import { shippingOptions, FREE_SHIPPING_THRESHOLD } from '../data/shipping'
import type { CartItem, Destination, Product, ShippingOption } from '../types'

interface CartContextValue {
  items: CartItem[]
  shipping: ShippingOption
  shippingCost: number
  subtotal: number
  tax: number
  total: number
  itemCount: number
  destination: Destination
  freeShipping: boolean
  addItem: (product: Product, options: { size: string; color: string; quantity: number }) => void
  updateQuantity: (itemId: string, quantity: number) => void
  removeItem: (itemId: string) => void
  setShipping: (optionId: string) => void
  setDestination: (destination: Destination) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | undefined>(undefined)

interface CartState {
  items: CartItem[]
  shippingId: string
  destination: Destination
}

const defaultShipping = shippingOptions[0]
const defaultDestination: Destination = 'canada'

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useLocalStorage<CartState>('comp4513-cart', {
    items: [],
    shippingId: defaultShipping.id,
    destination: defaultDestination,
  })

  const shipping = shippingOptions.find((option) => option.id === state.shippingId) ?? defaultShipping
  const destination = state.destination ?? defaultDestination

  const addItem = (
    product: Product,
    { size, color, quantity }: { size: string; color: string; quantity: number }
  ) => {
    const id = `${product.id}-${size}-${color}`
    setState((prev) => {
      const existing = prev.items.find((item) => item.id === id)
      const items = existing
        ? prev.items.map((item) =>
            item.id === id ? { ...item, quantity: item.quantity + quantity } : item
          )
        : [...prev.items, { id, product, quantity, size, color }]
      return { ...prev, items }
    })
  }

  const updateQuantity = (itemId: string, quantity: number) => {
    setState((prev) => ({
      ...prev,
      items: prev.items
        .map((item) => (item.id === itemId ? { ...item, quantity } : item))
        .filter((item) => item.quantity > 0),
    }))
  }

  const removeItem = (itemId: string) => {
    setState((prev) => ({ ...prev, items: prev.items.filter((item) => item.id !== itemId) }))
  }

  const setShipping = (optionId: string) => {
    setState((prev) => ({ ...prev, shippingId: optionId }))
  }

  const setDestination = (next: Destination) => {
    setState((prev) => ({ ...prev, destination: next }))
  }

  const clearCart = () =>
    setState({ items: [], shippingId: defaultShipping.id, destination: defaultDestination })

  const subtotal = useMemo(
    () => state.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [state.items]
  )

  const tax = destination === 'canada' ? subtotal * 0.05 : 0
  const freeShipping = subtotal >= FREE_SHIPPING_THRESHOLD
  const shippingCost = freeShipping ? 0 : shipping.price
  const total = subtotal + tax + shippingCost
  const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0)

  const value: CartContextValue = {
    items: state.items,
    shipping,
    shippingCost,
    subtotal,
    tax,
    total,
    itemCount,
    destination,
    freeShipping,
    addItem,
    updateQuantity,
    removeItem,
    setShipping,
    setDestination,
    clearCart,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider')
  }
  return ctx
}

