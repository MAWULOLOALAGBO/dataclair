import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar simple */}
      <nav className="bg-white border-b border-gray-200 py-4">
        <div className="max-w-5xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">
              📊
            </div>
            <span className="font-semibold text-xl">DataClair</span>
          </div>
          <Link
            href="/comprendre"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-medium transition"
          >
            Comprendre mon fichier
          </Link>
        </div>
      </nav>

      {/* Hero Section - Page d'accueil */}
      <main className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Transforme tes chiffres en décisions claires
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Tu as un fichier Excel ou CSV rempli de chiffres ?<br />
            Nous t’aidons à{' '}
            <strong>comprendre ce qu’il signifie vraiment</strong>, simplement
            et sans jargon.
          </p>
        </div>

        {/* Bouton principal */}
        <div className="flex justify-center mb-20">
          <Link
            href="/comprendre"
            className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-10 py-4 rounded-2xl font-semibold shadow-lg shadow-blue-200 transition flex items-center gap-3"
          >
            Commencer → Comprendre mon fichier
          </Link>
        </div>

        {/* Section Comment ça marche */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          <div className="bg-white p-8 rounded-3xl shadow-sm">
            <div className="text-4xl mb-4">1️⃣</div>
            <h3 className="font-semibold text-xl mb-3">
              Tu ajoutes ton fichier
            </h3>
            <p className="text-gray-600">
              Excel, CSV, ou même un tableau copié-collé.
            </p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm">
            <div className="text-4xl mb-4">2️⃣</div>
            <h3 className="font-semibold text-xl mb-3">
              On lit vraiment ton fichier
            </h3>
            <p className="text-gray-600">
              On observe la structure, les tendances, ce qui sort de
              l’ordinaire.
            </p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm">
            <div className="text-4xl mb-4">3️⃣</div>
            <h3 className="font-semibold text-xl mb-3">
              On t’explique en clair
            </h3>
            <p className="text-gray-600">
              Des phrases simples, pas de formules magiques.
            </p>
          </div>
        </div>

        <div className="text-center text-sm text-gray-500">
          Tes données ne sont jamais stockées ni partagées.
        </div>
      </main>
    </div>
  );
}
