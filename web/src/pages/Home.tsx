import { Link } from 'react-router-dom'
import { listProducts } from '../data/products'
import ProductCard from '../components/ProductCard'

export default function Home() {
  const featured = listProducts().slice(0, 3)
  return (
    <div>
      <section className="border-b border-stone-200 bg-gradient-to-b from-amber-50 to-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="grid items-center gap-10 sm:grid-cols-2">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight text-stone-900 sm:text-5xl">
                La patate, version moderne.
              </h1>
              <p className="mt-4 text-stone-700">
                Boutique en ligne de pommes de terre sélectionnées, livrées chez vous avec soin.
              </p>
              <div className="mt-8 flex gap-4">
                <Link
                  to="/boutique"
                  className="rounded-lg bg-stone-900 px-5 py-3 text-white shadow hover:bg-stone-800"
                >
                  Découvrir la boutique
                </Link>
                <a
                  href="#selection"
                  className="rounded-lg border border-stone-300 px-5 py-3 text-stone-800 hover:bg-stone-100"
                >
                  Voir notre sélection
                </a>
              </div>
            </div>
            <div className="flex items-center justify-center text-[7rem]">
              🥔
            </div>
          </div>
        </div>
      </section>

      <section id="selection" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-stone-900">Sélection du moment</h2>
          <Link to="/boutique" className="text-sm font-semibold text-stone-700 hover:text-stone-900">
            Tout voir →
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  )
}
