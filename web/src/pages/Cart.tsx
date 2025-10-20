import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { getProductById } from '../data/products'

export default function CartPage() {
  const { itemsByProductId, totalItems, totalPrice, setQuantity, removeFromCart } = useCart()
  const entries = Object.entries(itemsByProductId)

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-extrabold text-stone-900">Panier</h1>
      {entries.length === 0 ? (
        <div className="mt-6 rounded-xl border border-stone-200 bg-white p-6">
          <p className="text-stone-700">Votre panier est vide.</p>
          <Link to="/boutique" className="mt-4 inline-block text-sm font-semibold text-stone-700 hover:text-stone-900">
            Continuer mes achats →
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid gap-8 md:grid-cols-[2fr,1fr]">
          <div className="space-y-4">
            {entries.map(([productId, quantity]) => {
              const product = getProductById(productId)
              if (!product) return null
              return (
                <div key={productId} className="flex items-center justify-between rounded-xl border border-stone-200 bg-white p-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-amber-50 text-3xl">🥔</div>
                    <div>
                      <p className="font-semibold text-stone-900">{product.name}</p>
                      <p className="text-sm text-stone-600">{product.price.toFixed(2)} € / kg</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="inline-flex items-center rounded-lg border border-stone-300">
                      <button className="px-3 py-2 hover:bg-stone-100" onClick={() => setQuantity(productId, Math.max(1, quantity - 1))}>−</button>
                      <span className="px-4 py-2 tabular-nums">{quantity}</span>
                      <button className="px-3 py-2 hover:bg-stone-100" onClick={() => setQuantity(productId, quantity + 1)}>+</button>
                    </div>
                    <button className="text-sm font-semibold text-stone-600 hover:text-stone-900" onClick={() => removeFromCart(productId)}>
                      Retirer
                    </button>
                  </div>
                </div>
              )
            })}
          </div>

          <aside className="rounded-xl border border-stone-200 bg-white p-6">
            <h2 className="mb-4 text-lg font-bold text-stone-900">Récapitulatif</h2>
            <div className="space-y-1 text-sm text-stone-700">
              <div className="flex justify-between"><span>Articles</span><span>{totalItems}</span></div>
              <div className="flex justify-between font-semibold"><span>Total</span><span>{totalPrice.toFixed(2)} €</span></div>
            </div>
            <Link
              to="/paiement"
              className="mt-6 block rounded-lg bg-stone-900 px-5 py-3 text-center font-semibold text-white hover:bg-stone-800"
            >
              Passer au paiement
            </Link>
          </aside>
        </div>
      )}
    </div>
  )
}
