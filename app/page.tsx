export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <nav className="bg-zinc-900 border-b border-zinc-800 py-5 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-emerald-500 rounded-2xl flex items-center justify-center text-white text-3xl">📊</div>
            <span className="font-semibold text-3xl tracking-tighter">DataClair</span>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-24">
        <div className="max-w-3xl">
          <h1 className="text-7xl font-bold tracking-tighter leading-none mb-6">
            Transforme tes chiffres<br />en décisions claires
          </h1>
          <p className="text-2xl text-zinc-400 mb-12">
            Tu as un fichier rempli de données ?<br />
            Nous t’expliquons ce qu’il signifie vraiment.
          </p>

          <a
            href="/comprendre"
            className="inline-flex items-center gap-4 bg-emerald-500 hover:bg-emerald-600 text-white text-2xl font-semibold px-10 py-6 rounded-3xl transition-all hover:scale-105"
          >
            Comprendre mon fichier
            <span className="text-4xl">→</span>
          </a>
        </div>

        <div className="mt-24 grid grid-cols-3 gap-8 text-sm">
          <div className="bg-zinc-900 p-8 rounded-3xl">1. Charge ton fichier</div>
          <div className="bg-zinc-900 p-8 rounded-3xl">2. On le lit vraiment</div>
          <div className="bg-zinc-900 p-8 rounded-3xl">3. On t’explique simplement</div>
        </div>
      </main>
    </div>
  );
}