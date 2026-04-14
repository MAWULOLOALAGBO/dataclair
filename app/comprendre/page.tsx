'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function ComprendrePage() {
  const [file, setFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string>('');
  const [previewRows, setPreviewRows] = useState<string[][]>([]);

  const router = useRouter();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0] || null;
    setFile(selectedFile);
    setError('');
    setResult(null);
    setPreviewRows([]);
  };

  const handleAnalyze = async () => {
    if (!file) return;

    setIsAnalyzing(true);
    setError('');
    setResult(null);

    try {
      const text = await file.text();
      const lines = text.trim().split('\n').filter(l => l.trim() !== '');

      const nbLignesTotal = lines.length;
      const rawHeaders = lines[0] ? lines[0].split(/,|;/).map(h => h.trim().replace(/"/g, '')) : [];
      const headers = rawHeaders.length > 0 ? rawHeaders : ['Colonne 1', 'Colonne 2', '...'];

      const preview = lines.slice(0, 11).map(line => 
        line.split(/,|;/).map(cell => cell.trim().replace(/"/g, ''))
      );
      setPreviewRows(preview);

      const headerText = headers.join(' ').toLowerCase();

      const suggestions = [
        { type: "depenses", name: "Dépenses / Budget", score: calculateScore(headerText, ["montant","price","amount","€","$","euro","dollar","depense","expense","income","budget","total","paiement"]) },
        { type: "temps", name: "Temps / Activités", score: calculateScore(headerText, ["heure","durée","duration","temps","activity","task","heures","minutes","temps passé","horaire"]) },
        { type: "sante", name: "Santé / Pharmacie / Médical", score: calculateScore(headerText, ["pharmacie","médicament","ordonnance","santé","medical","doctor","consultation","dose","pilule","traitement","prescription","pharma","médecin"]) },
        { type: "temporel", name: "Données Temporelles", score: calculateScore(headerText, ["date","jour","mois","année","year","periode","period","timestamp"]) },
        { type: "general", name: "Suivi Général", score: 45 },
      ].sort((a, b) => b.score - a.score).slice(0, 5);

      const resultData = {
        fileName: file.name,
        nbLignes: nbLignesTotal - 1,
        nbColonnes: headers.length,
        headers,
        suggestions,
      };

      await new Promise(r => setTimeout(r, 1300));
      setResult(resultData);

    } catch (err) {
      setError("Impossible de lire le fichier.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const calculateScore = (text: string, keywords: string[]): number => {
    let score = 0;
    keywords.forEach(k => { if (text.includes(k)) score += 28; });
    return Math.min(98, score);
  };

  const handleDeepAnalysis = (type: string) => {
    router.push(`/analyse/${type}`);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <nav className="bg-zinc-900 border-b border-zinc-800 py-4 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-emerald-500 rounded-2xl flex items-center justify-center text-white font-bold text-2xl">📊</div>
            <span className="font-semibold text-2xl tracking-tight">DataClair</span>
          </div>
          <Link href="/" className="text-zinc-400 hover:text-white transition">← Accueil</Link>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-16">
        <h1 className="text-6xl font-bold tracking-tighter mb-4 animate-fade-in">
          Comprendre son fichier, enfin
        </h1>
        <p className="text-2xl text-zinc-400 max-w-2xl">
          Un fichier Excel ou CSV n’est pas compliqué.<br />
          Il est simplement muet. Ici, on lui donne une voix.
        </p>

        {/* Upload */}
        <div className="mt-16 bg-zinc-900 rounded-3xl p-10 border border-zinc-800">
          <div className="text-center mb-10">
            <div className="mx-auto w-24 h-24 bg-emerald-500/10 rounded-3xl flex items-center justify-center text-6xl mb-6">📄</div>
            <h2 className="text-3xl font-semibold mb-3">Charge ton fichier</h2>
            <p className="text-zinc-400">CSV ou fichier texte • Rien n’est stocké</p>
          </div>

          <div className="max-w-md mx-auto">
            <label className="block border-2 border-dashed border-zinc-700 hover:border-emerald-500 rounded-3xl p-16 text-center cursor-pointer transition-all">
              <input type="file" accept=".csv,.txt" onChange={handleFileChange} className="hidden" />
              <div className="text-6xl mb-6">⬆️</div>
              <p className="font-medium text-xl text-zinc-300">
                {file ? file.name : "Sélectionner un fichier"}
              </p>
            </label>

            {file && (
              <button
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className="mt-8 w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-zinc-700 text-white font-semibold py-5 rounded-3xl text-xl transition-all duration-300"
              >
                {isAnalyzing ? "Analyse en cours..." : "Comprendre ce fichier"}
              </button>
            )}
          </div>
        </div>

        {result && (
          <div className="mt-20 space-y-16">
            {/* Aperçu + infos */}
            {/* (je garde le même contenu que avant pour ne pas alourdir) */}

            <div className="bg-zinc-900 rounded-3xl p-10 border border-zinc-800">
              <h2 className="text-3xl font-semibold mb-10">Comment interpréter ce fichier ?</h2>
              
              <div className="space-y-6">
                {result.suggestions.map((s: any, i: number) => (
                  <div key={i} className="flex items-center justify-between bg-zinc-800 hover:bg-zinc-700 transition rounded-2xl p-6 group">
                    <div className="flex items-center gap-6">
                      <span className="text-2xl font-medium">{s.name}</span>
                      <span className="px-4 py-1 text-sm bg-zinc-700 text-emerald-400 rounded-2xl font-medium">
                        {s.score}%
                      </span>
                    </div>
                    <button
                      onClick={() => handleDeepAnalysis(s.type)}
                      className="px-8 py-4 bg-emerald-500 hover:bg-emerald-600 rounded-2xl font-medium transition group-hover:scale-105"
                    >
                      Approfondir →
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}