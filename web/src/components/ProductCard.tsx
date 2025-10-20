import { Link } from 'react-router-dom'
import type { Product } from '../types'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart()
  return (
    <div className="group rounded-xl border border-stone-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      <Link to={`/produit/${product.id}`} className="block">
        <div className="mb-3 flex h-40 items-center justify-center rounded-lg bg-gradient-to-br from-amber-50 to-amber-100 text-6xl">
          🥔
        </div>
        <h3 className="line-clamp-1 text-lg font-semibold text-stone-900">{product.name}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-stone-600">{product.description}</p>
      </Link>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-base font-bold">{product.price.toFixed(2)} € / kg</span>
        <button
          className="rounded-lg bg-stone-900 px-3 py-2 text-sm font-semibold text-white hover:bg-stone-800"
          onClick={() => addToCart(product.id, 1)}
        >
          Ajouter
        </button>
      </div>
    </div>
  )
}
