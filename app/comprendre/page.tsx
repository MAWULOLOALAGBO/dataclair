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
      const lines = text
        .trim()
        .split('\n')
        .filter((l) => l.trim() !== '');

      const nbLignesTotal = lines.length;
      const rawHeaders = lines[0]
        ? lines[0].split(/,|;/).map((h) => h.trim().replace(/"/g, ''))
        : [];
      const headers =
        rawHeaders.length > 0 ? rawHeaders : ['Colonne 1', 'Colonne 2', '...'];

      const preview = lines
        .slice(0, 11)
        .map((line) =>
          line.split(/,|;/).map((cell) => cell.trim().replace(/"/g, ''))
        );
      setPreviewRows(preview);

      const headerText = headers.join(' ').toLowerCase();

      // === DÉTECTION MULTIPLE AMÉLIORÉE ===
      const suggestions = [
        {
          type: 'depenses',
          name: 'Dépenses / Budget',
          score: calculateScore(headerText, [
            'montant',
            'price',
            'amount',
            '€',
            '$',
            'euro',
            'dollar',
            'depense',
            'expense',
            'income',
            'budget',
            'total',
            'paiement',
          ]),
        },
        {
          type: 'temps',
          name: 'Temps / Activités',
          score: calculateScore(headerText, [
            'heure',
            'durée',
            'duration',
            'temps',
            'activity',
            'task',
            'heures',
            'minutes',
            'temps passé',
            'horaire',
          ]),
        },
        {
          type: 'sante',
          name: 'Santé / Pharmacie / Médical',
          score: calculateScore(headerText, [
            'pharmacie',
            'médicament',
            'ordonnance',
            'santé',
            'medical',
            'doctor',
            'consultation',
            'dose',
            'pilule',
            'traitement',
            'prescription',
            'pharma',
            'médecin',
            'hospital',
          ]),
        },
        {
          type: 'temporel',
          name: 'Données Temporelles',
          score: calculateScore(headerText, [
            'date',
            'jour',
            'mois',
            'année',
            'year',
            'periode',
            'period',
            'timestamp',
          ]),
        },
      ];

      // On ajoute toujours le général en dernier avec un score fixe
      suggestions.push({
        type: 'general',
        name: 'Suivi Général',
        score: 45,
      });

      // Tri + on garde seulement les plus pertinents (max 5)
      const sortedSuggestions = suggestions
        .sort((a, b) => b.score - a.score)
        .slice(0, 5);

      const resultData = {
        fileName: file.name,
        nbLignes: nbLignesTotal - 1,
        nbColonnes: headers.length,
        headers,
        suggestions: sortedSuggestions,
      };

      await new Promise((r) => setTimeout(r, 1300));
      setResult(resultData);
    } catch (err) {
      setError('Impossible de lire le fichier.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const calculateScore = (text: string, keywords: string[]): number => {
    let score = 0;
    keywords.forEach((keyword) => {
      if (text.includes(keyword)) score += 28; // score plus généreux
    });
    return Math.min(98, score);
  };

  const handleDeepAnalysis = (type: string) => {
    router.push(`/analyse/${type}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 py-4 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">
              📊
            </div>
            <span className="font-semibold text-xl">DataClair</span>
          </div>
          <Link
            href="/"
            className="text-gray-600 hover:text-gray-900 font-medium"
          >
            ← Retour à l’accueil
          </Link>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-12">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          Comprendre son fichier, enfin
        </h1>
        <p className="text-2xl text-gray-600 mb-12">
          Un fichier Excel ou CSV n’est pas compliqué. Il est simplement muet.
          <br />
          Ici, on lui donne une voix.
        </p>

        {/* Upload */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-10 mb-12">
          <div className="text-center mb-8">
            <div className="mx-auto w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center text-4xl mb-6">
              📄
            </div>
            <h2 className="text-2xl font-semibold mb-3">Charge ton fichier</h2>
            <p className="text-gray-600">
              CSV ou fichier texte. Rien n’est stocké ni partagé.
            </p>
          </div>

          <div className="max-w-md mx-auto">
            <label className="block border-2 border-dashed border-gray-300 rounded-2xl p-12 text-center cursor-pointer hover:border-blue-400 transition">
              <input
                type="file"
                accept=".csv,.txt"
                onChange={handleFileChange}
                className="hidden"
              />
              <div className="text-5xl mb-4">⬆️</div>
              <p className="font-medium text-gray-700">
                {file ? file.name : 'Clique ici pour sélectionner ton fichier'}
              </p>
            </label>

            {file && (
              <button
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className="mt-6 w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-4 rounded-2xl transition text-lg"
              >
                {isAnalyzing ? 'Analyse en cours...' : 'Comprendre ce fichier'}
              </button>
            )}
          </div>
        </div>

        {result && (
          <div className="space-y-12">
            {/* Aperçu + infos fichier (inchangé) */}
            <div className="bg-white rounded-3xl p-8 shadow-sm">
              <h2 className="text-2xl font-semibold mb-6">
                Aperçu de tes données
              </h2>
              <div className="overflow-x-auto border border-gray-200 rounded-2xl">
                <table className="min-w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      {result.headers.map((col: string, i: number) => (
                        <th
                          key={i}
                          className="px-4 py-3 text-left font-medium text-gray-700"
                        >
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {previewRows.slice(1, 11).map((row, rowIndex) => (
                      <tr
                        key={rowIndex}
                        className="border-b last:border-none hover:bg-gray-50"
                      >
                        {row.map((cell, cellIndex) => (
                          <td
                            key={cellIndex}
                            className="px-4 py-3 text-gray-600"
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-10 shadow-sm">
              <h2 className="text-3xl font-semibold mb-8">
                Ce que contient ton fichier
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gray-50 p-6 rounded-2xl text-center">
                  <p className="text-4xl font-bold text-blue-600">
                    {result.nbLignes}
                  </p>
                  <p className="text-sm text-gray-500">lignes</p>
                </div>
                <div className="bg-gray-50 p-6 rounded-2xl text-center">
                  <p className="text-4xl font-bold text-blue-600">
                    {result.nbColonnes}
                  </p>
                  <p className="text-sm text-gray-500">colonnes</p>
                </div>
                <div className="bg-gray-50 p-6 rounded-2xl text-center">
                  <p className="font-semibold text-gray-800 break-all">
                    {result.fileName}
                  </p>
                  <p className="text-sm text-gray-500">nom du fichier</p>
                </div>
              </div>
            </div>

            {/* Suggestions multiples */}
            <div className="bg-white rounded-3xl p-10 shadow-sm">
              <h2 className="text-3xl font-semibold mb-8">
                Comment interpréter ce fichier ?
              </h2>
              <p className="text-gray-600 mb-8">
                Voici les interprétations les plus probables :
              </p>

              <div className="space-y-4">
                {result.suggestions.map((suggestion: any, index: number) => (
                  <div
                    key={index}
                    className="border border-gray-200 rounded-2xl p-6 hover:border-blue-300 transition flex items-center justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-semibold text-xl">
                        {suggestion.name}
                      </span>
                      <span className="text-sm bg-gray-100 px-4 py-1 rounded-2xl text-gray-700 font-medium">
                        {suggestion.score}%
                      </span>
                    </div>
                    <button
                      onClick={() => handleDeepAnalysis(suggestion.type)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-2xl font-medium transition"
                    >
                      Approfondir
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-red-50 p-8 rounded-3xl text-red-700 text-center">
            {error}
          </div>
        )}
      </main>
    </div>
  );
}
