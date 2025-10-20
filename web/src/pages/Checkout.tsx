import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Checkout() {
  const navigate = useNavigate()
  const { totalPrice, clearCart } = useCart()

  const [form, setForm] = useState({
    nom: '',
    email: '',
    adresse: '',
    ville: '',
    codePostal: '',
  })

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    clearCart()
    navigate('/', { replace: true })
    alert('Merci pour votre commande !')
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-extrabold text-stone-900">Paiement</h1>
      <form onSubmit={onSubmit} className="mt-6 grid gap-8 md:grid-cols-[2fr,1fr]">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-stone-700">Nom</label>
            <input
              className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-stone-400"
              required
              value={form.nom}
              onChange={(e) => setForm({ ...form, nom: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-700">Email</label>
            <input
              type="email"
              className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-stone-400"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-700">Adresse</label>
            <input
              className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-stone-400"
              required
              value={form.adresse}
              onChange={(e) => setForm({ ...form, adresse: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-stone-700">Ville</label>
              <input
                className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-stone-400"
                required
                value={form.ville}
                onChange={(e) => setForm({ ...form, ville: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700">Code postal</label>
              <input
                className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-stone-400"
                required
                value={form.codePostal}
                onChange={(e) => setForm({ ...form, codePostal: e.target.value })}
              />
            </div>
          </div>
        </div>

        <aside className="rounded-xl border border-stone-200 bg-white p-6">
          <h2 className="mb-4 text-lg font-bold text-stone-900">Total</h2>
          <p className="text-2xl font-bold">{totalPrice.toFixed(2)} €</p>
          <button
            type="submit"
            className="mt-6 w-full rounded-lg bg-stone-900 px-5 py-3 font-semibold text-white hover:bg-stone-800"
          >
            Payer maintenant
          </button>
        </aside>
      </form>
    </div>
  )
}
