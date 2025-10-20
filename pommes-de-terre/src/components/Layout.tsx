import { Link, NavLink, Outlet } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Layout() {
  const { itemCount } = useCart();
  return (
    <div className="min-h-full flex flex-col">
      <header className="border-b bg-white/80 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link to="/" className="text-xl font-semibold text-amber-800">
            Terre&Co
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            <NavLink to="/" className={({isActive}) => isActive ? 'text-amber-700' : 'text-neutral-700 hover:text-amber-700'}>Accueil</NavLink>
            <NavLink to="/catalogue" className={({isActive}) => isActive ? 'text-amber-700' : 'text-neutral-700 hover:text-amber-700'}>Catalogue</NavLink>
            <NavLink to="/panier" className={({isActive}) => isActive ? 'text-amber-700 flex items-center gap-2' : 'text-neutral-700 hover:text-amber-700 flex items-center gap-2'}>
              Panier
              <span className="inline-flex items-center justify-center rounded-full bg-amber-600 px-2 py-0.5 text-[11px] font-medium text-white">
                {itemCount}
              </span>
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t bg-neutral-50">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 text-sm text-neutral-600">
          © {new Date().getFullYear()} Terre&Co — Pommes de terre locales
        </div>
      </footer>
    </div>
  );
}
