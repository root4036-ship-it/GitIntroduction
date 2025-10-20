import { useParams } from 'react-router-dom'
import { getProductById } from '../data/products'
import { useCart } from '../context/CartContext'
import { useMemo, useState } from 'react'

export default function ProductDetail() {
  const params = useParams()
  const productId = params.id as string
  const product = useMemo(() => getProductById(productId), [productId])
  const { addToCart } = useCart()
  const [qty, setQty] = useState(1)

  if (!product) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <p className="text-stone-700">Produit introuvable.</p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="grid gap-10 md:grid-cols-2">
        <div className="flex h-80 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-50 to-amber-100 text-9xl">
          🥔
        </div>
        <div>
          <h1 className="text-3xl font-extrabold text-stone-900">{product.name}</h1>
          <p className="mt-2 text-stone-700">{product.description}</p>
          <div className="mt-6 flex items-center gap-6">
            <span className="text-2xl font-bold">{product.price.toFixed(2)} € / kg</span>
            <div className="inline-flex items-center rounded-lg border border-stone-300">
              <button
                className="px-3 py-2 text-stone-700 hover:bg-stone-100"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Diminuer la quantité"
              >
                −
              </button>
              <span className="px-4 py-2 tabular-nums">{qty}</span>
              <button
                className="px-3 py-2 text-stone-700 hover:bg-stone-100"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Augmenter la quantité"
              >
                +
              </button>
            </div>
          </div>
          <div className="mt-6">
            <button
              className="rounded-lg bg-stone-900 px-5 py-3 font-semibold text-white hover:bg-stone-800"
              onClick={() => addToCart(product.id, qty)}
            >
              Ajouter au panier
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
