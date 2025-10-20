export default function Home() {
  return (
    <section className="bg-yellow-50">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold tracking-tight text-amber-800">
          Marché des Pommes de Terre
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-neutral-700">
          Des variétés savoureuses, locales et de saison. Commandez vos pommes de terre en quelques clics.
        </p>
        <div className="mt-8 flex gap-4">
          <a
            href="/catalogue"
            className="inline-flex items-center rounded-md bg-amber-600 px-4 py-2 text-white shadow hover:bg-amber-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
          >
            Voir le catalogue
          </a>
          <a
            href="#infos"
            className="inline-flex items-center rounded-md bg-white px-4 py-2 text-amber-700 ring-1 ring-inset ring-amber-200 hover:bg-amber-50"
          >
            En savoir plus
          </a>
        </div>
      </div>
    </section>
  );
}
