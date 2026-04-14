'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function DeepAnalysisPage() {
  const params = useParams();
  const type = params.type as string;

  const typeNames: Record<string, string> = {
    depenses: "Dépenses / Budget",
    temps: "Temps / Activités",
    sante: "Santé / Pharmacie",
    temporel: "Données Temporelles",
    general: "Suivi Général",
  };

  const currentTypeName = typeNames[type] || "Analyse Approfondie";

  const [analysis, setAnalysis] = useState<any>(null);

  useEffect(() => {
    setTimeout(() => {
      setAnalysis({ loaded: true });
    }, 600);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <nav className="bg-zinc-900 border-b border-zinc-800 py-5 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-emerald-500 rounded-2xl flex items-center justify-center text-white text-3xl">📊</div>
            <span className="font-semibold text-3xl tracking-tighter">DataClair</span>
          </div>
          <Link href="/comprendre" className="text-zinc-400 hover:text-white">← Retour</Link>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-16">
        <h1 className="text-5xl font-bold mb-2">Analyse approfondie</h1>
        <p className="text-emerald-400 text-3xl font-medium">{currentTypeName}</p>

        <div className="mt-16 bg-zinc-900 rounded-3xl p-12 border border-zinc-800">
          <p className="text-xl text-zinc-400">Contenu de l’analyse approfondie en cours de développement...</p>
          <p className="text-zinc-500 mt-4">Ici on mettra les vrais calculs, graphiques et conseils adaptés au type choisi.</p>
        </div>
      </main>
    </div>
  );
}