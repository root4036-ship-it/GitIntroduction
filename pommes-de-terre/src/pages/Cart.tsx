import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function Cart() {
  const { lines, totalPrice, updateKilograms, removeFromCart, clearCart } = useCart();

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h2 className="text-2xl font-semibold text-neutral-900">Votre panier</h2>
      {lines.length === 0 ? (
        <p className="mt-4 text-neutral-700">Votre panier est vide.</p>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            {lines.map((l) => (
              <div key={l.product.id} className="flex items-start gap-4 rounded-lg border bg-white p-4">
                <img src={l.product.imageUrl} alt="" className="h-24 w-32 rounded object-cover" />
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-medium text-neutral-900">{l.product.name}</h3>
                      <p className="text-sm text-neutral-600">{l.product.pricePerKg.toFixed(2)} € / kg</p>
                    </div>
                    <button onClick={() => removeFromCart(l.product.id)} className="text-sm text-red-600 hover:underline">Retirer</button>
                  </div>
                  <div className="mt-3 flex items-center gap-3">
                    <label className="text-sm text-neutral-700" htmlFor={`qty-${l.product.id}`}>Kg</label>
                    <input
                      id={`qty-${l.product.id}`}
                      type="number"
                      min={0.5}
                      step={0.5}
                      value={l.kilograms}
                      onChange={(e) => updateKilograms(l.product.id, Number(e.target.value))}
                      className="w-28 rounded-md border px-3 py-2 text-sm"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <aside className="space-y-4">
            <div className="rounded-lg border bg-white p-4">
              <h3 className="text-lg font-medium text-neutral-900">Récapitulatif</h3>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt>Total</dt>
                  <dd className="font-semibold">{totalPrice.toFixed(2)} €</dd>
                </div>
              </dl>
              <Link to="/checkout" className="mt-4 inline-flex w-full items-center justify-center rounded-md bg-amber-600 px-4 py-2 text-white hover:bg-amber-700">Passer la commande</Link>
              <button onClick={clearCart} className="mt-2 w-full rounded-md border px-4 py-2 text-neutral-700 hover:bg-neutral-50">Vider le panier</button>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}
