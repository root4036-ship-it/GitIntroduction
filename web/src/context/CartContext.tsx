import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { Product } from '../types'
import { getProductById } from '../data/products'

export type CartContextType = {
  itemsByProductId: Record<string, number>
  totalItems: number
  totalPrice: number
  addToCart: (productId: string, qty?: number) => void
  removeFromCart: (productId: string) => void
  setQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextType | null>(null)

const STORAGE_KEY = 'potato-shop-cart'

function loadInitialCart(): Record<string, number> {
  if (typeof localStorage === 'undefined') return {}
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw) as Record<string, number>
    return parsed ?? {}
  } catch {
    return {}
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [itemsByProductId, setItemsByProductId] = useState<Record<string, number>>(
    () => loadInitialCart(),
  )

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(itemsByProductId))
    } catch {
      // ignore persistence errors
    }
  }, [itemsByProductId])

  const addToCart = (productId: string, qty: number = 1) => {
    setItemsByProductId((prev) => {
      const current = prev[productId] ?? 0
      return { ...prev, [productId]: current + qty }
    })
  }

  const removeFromCart = (productId: string) => {
    setItemsByProductId((prev) => {
      const next = { ...prev }
      delete next[productId]
      return next
    })
  }

  const setQuantity = (productId: string, quantity: number) => {
    setItemsByProductId((prev) => {
      const next = { ...prev }
      if (quantity <= 0) {
        delete next[productId]
      } else {
        next[productId] = quantity
      }
      return next
    })
  }

  const clearCart = () => setItemsByProductId({})

  const { totalItems, totalPrice } = useMemo(() => {
    let items = 0
    let price = 0
    for (const [productId, quantity] of Object.entries(itemsByProductId)) {
      const product: Product | undefined = getProductById(productId)
      if (!product) continue
      items += quantity
      price += product.price * quantity
    }
    return { totalItems: items, totalPrice: Math.round(price * 100) / 100 }
  }, [itemsByProductId])

  const value: CartContextType = {
    itemsByProductId,
    totalItems,
    totalPrice,
    addToCart,
    removeFromCart,
    setQuantity,
    clearCart,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextType {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
