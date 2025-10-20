import { listProducts } from '../data/products'
import ProductCard from '../components/ProductCard'

export default function Shop() {
  const products = listProducts()
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold text-stone-900">Boutique</h1>
        <p className="mt-1 text-stone-600">Toutes nos variétés de pommes de terre.</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  )
}
