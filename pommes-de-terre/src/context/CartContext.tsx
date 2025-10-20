import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { CartLine, Product } from '../types';

export type CartContextValue = {
  lines: CartLine[];
  itemCount: number; // total kg rounded to .5 steps
  totalPrice: number; // Euros
  addToCart: (product: Product, kilograms?: number) => void;
  updateKilograms: (productId: string, kilograms: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

const STORAGE_KEY = 'pdterre:cart:v1';

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);

  // Load from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartLine[];
        setLines(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // ignore
    }
  }, [lines]);

  const addToCart = (product: Product, kilograms: number = 1) => {
    setLines((prev) => {
      const existingIndex = prev.findIndex((l) => l.product.id === product.id);
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          kilograms: Math.max(0, roundStep(updated[existingIndex].kilograms + kilograms)),
        };
        return updated.filter((l) => l.kilograms > 0);
      }
      return [
        ...prev,
        { product, kilograms: Math.max(0, roundStep(kilograms)) },
      ].filter((l) => l.kilograms > 0);
    });
  };

  const updateKilograms = (productId: string, kilograms: number) => {
    setLines((prev) =>
      prev
        .map((l) =>
          l.product.id === productId ? { ...l, kilograms: Math.max(0, roundStep(kilograms)) } : l
        )
        .filter((l) => l.kilograms > 0)
    );
  };

  const removeFromCart = (productId: string) => {
    setLines((prev) => prev.filter((l) => l.product.id !== productId));
  };

  const clearCart = () => setLines([]);

  const itemCount = useMemo(() =>
    Math.round(lines.reduce((sum, l) => sum + l.kilograms, 0) * 10) / 10,
  [lines]);

  const totalPrice = useMemo(() =>
    Math.round(
      lines.reduce((sum, l) => sum + l.kilograms * l.product.pricePerKg, 0) * 100
    ) / 100,
  [lines]);

  const value = useMemo<CartContextValue>(() => ({
    lines,
    itemCount,
    totalPrice,
    addToCart,
    updateKilograms,
    removeFromCart,
    clearCart,
  }), [lines, itemCount, totalPrice]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within <CartProvider>');
  return ctx;
}

function roundStep(value: number): number {
  // Round to nearest 0.5 kg for user-friendly quantities
  return Math.round(value * 2) / 2;
}
