import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Header() {
  const { totalItems } = useCart()
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="font-extrabold text-xl sm:text-2xl tracking-tight">
            🥔 Patate Moderne
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            <NavLink
              to="/boutique"
              className={({ isActive }) =>
                `hover:text-stone-900 ${isActive ? 'text-stone-900' : 'text-stone-600'}`
              }
            >
              Boutique
            </NavLink>
            <NavLink
              to="/panier"
              className={({ isActive }) =>
                `relative hover:text-stone-900 ${isActive ? 'text-stone-900' : 'text-stone-600'}`
              }
            >
              Panier
              <span className="ml-2 inline-flex min-w-6 items-center justify-center rounded-full bg-stone-900 px-2 py-0.5 text-xs font-semibold text-white">
                {totalItems}
              </span>
            </NavLink>
          </nav>
        </div>
      </div>
    </header>
  )
}
