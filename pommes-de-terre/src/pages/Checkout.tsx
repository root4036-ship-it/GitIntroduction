import { useCart } from '../context/CartContext';
import { useState, type FormEvent } from 'react';

export default function Checkout() {
  const { lines, totalPrice, clearCart } = useCart();
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl font-semibold text-neutral-900">Merci pour votre commande !</h2>
        <p className="mt-2 text-neutral-700">Nous vous enverrons une confirmation par e-mail.</p>
      </section>
    );
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    // In a real app, submit to backend/payment
    clearCart();
    setSubmitted(true);
  };

  return (
    <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h2 className="text-2xl font-semibold text-neutral-900">Finaliser la commande</h2>
      <form onSubmit={onSubmit} className="mt-6 grid grid-cols-1 gap-6">
        <div>
          <label className="block text-sm font-medium text-neutral-700">Nom complet</label>
          <input required className="mt-1 w-full rounded-md border px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium text-neutral-700">E-mail</label>
          <input type="email" required className="mt-1 w-full rounded-md border px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium text-neutral-700">Adresse</label>
          <input required className="mt-1 w-full rounded-md border px-3 py-2" />
        </div>
        <div className="rounded-lg border bg-white p-4">
          <h3 className="text-lg font-medium text-neutral-900">Récapitulatif</h3>
          <ul className="mt-3 space-y-1 text-sm text-neutral-700">
            {lines.map((l) => (
              <li key={l.product.id}>
                {l.product.name} — {l.kilograms} kg
              </li>
            ))}
          </ul>
          <div className="mt-3 flex justify-between text-sm">
            <span>Total</span>
            <span className="font-semibold">{totalPrice.toFixed(2)} €</span>
          </div>
        </div>
        <button type="submit" className="rounded-md bg-amber-600 px-4 py-2 text-white hover:bg-amber-700">Payer</button>
      </form>
    </section>
  );
}
