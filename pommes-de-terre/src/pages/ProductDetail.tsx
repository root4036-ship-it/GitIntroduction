import { useParams } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useMemo, useState } from 'react';

export default function ProductDetail() {
  const { id } = useParams();
  const product = useMemo(() => products.find((p) => p.id === id), [id]);
  const { addToCart } = useCart();
  const [kg, setKg] = useState<number>(1);

  if (!product) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-neutral-700">Produit introuvable.</p>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="aspect-[4/3] overflow-hidden rounded-lg border bg-white">
          <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">{product.name}</h1>
          <p className="mt-2 text-neutral-600">Origine: {product.origin}</p>
          <div className="mt-4 text-amber-700 text-xl font-semibold">{product.pricePerKg.toFixed(2)} € / kg</div>
          <p className="mt-6 text-neutral-700 leading-relaxed">{product.description}</p>

          <div className="mt-8 flex items-center gap-4">
            <label className="text-sm text-neutral-700" htmlFor="kg">Quantité</label>
            <input
              id="kg"
              type="number"
              min={0.5}
              step={0.5}
              value={kg}
              onChange={(e) => setKg(Number(e.target.value))}
              className="w-28 rounded-md border px-3 py-2 text-sm"
            />
            <button
              onClick={() => addToCart(product, kg)}
              className="inline-flex items-center rounded-md bg-amber-600 px-4 py-2 text-white hover:bg-amber-700"
            >
              Ajouter au panier
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
