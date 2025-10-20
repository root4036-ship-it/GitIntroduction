export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-stone-600 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Patate Moderne — Commerce de pommes de terre.
          </p>
          <p className="text-stone-500">
            Fait avec amour et beaucoup de 🥔.
          </p>
        </div>
      </div>
    </footer>
  )
}
