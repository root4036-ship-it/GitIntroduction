import { Link } from 'react-router-dom';
import type { Product } from '../types';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [kg, setKg] = useState<number>(1);

  return (
    <div className="overflow-hidden rounded-lg border bg-white shadow-sm">
      <Link to={`/produit/${product.id}`} className="block aspect-[4/3] overflow-hidden">
        <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover transition-transform hover:scale-105" />
      </Link>
      <div className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-neutral-900">
              <Link to={`/produit/${product.id}`}>{product.name}</Link>
            </h3>
            <p className="mt-1 text-sm text-neutral-600">{product.origin}</p>
          </div>
          <div className="text-right">
            <div className="text-base font-medium text-amber-700">{product.pricePerKg.toFixed(2)} € / kg</div>
            <div className="text-xs text-neutral-500">{product.category}</div>
          </div>
        </div>
        <p className="mt-3 line-clamp-2 text-sm text-neutral-700">{product.description}</p>

        <div className="mt-4 flex items-center gap-3">
          <label className="text-sm text-neutral-700" htmlFor={`kg-${product.id}`}>Quantité</label>
          <input
            id={`kg-${product.id}`}
            type="number"
            min={0.5}
            step={0.5}
            value={kg}
            onChange={(e) => setKg(Number(e.target.value))}
            className="w-24 rounded-md border px-3 py-2 text-sm"
          />
          <button
            onClick={() => addToCart(product, kg)}
            className="ml-auto inline-flex items-center rounded-md bg-amber-600 px-3 py-2 text-sm font-medium text-white hover:bg-amber-700"
          >
            Ajouter au panier
          </button>
        </div>
      </div>
    </div>
  );
}
