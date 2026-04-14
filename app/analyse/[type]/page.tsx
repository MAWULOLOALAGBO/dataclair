'use client';

import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function DeepAnalysisPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const type = params.type as string;

  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const typeNames: Record<string, string> = {
    depenses: 'Dépenses / Budget',
    temps: 'Temps / Activités',
    temporel: 'Données Temporelles',
    general: 'Suivi Général',
  };

  const currentTypeName = typeNames[type] || 'Analyse Approfondie';

  useEffect(() => {
    // Simulation d'analyse approfondie (on pourra connecter les vraies données plus tard)
    setTimeout(() => {
      const mockAnalysis = {
        type: type,
        title: currentTypeName,
        summary: getSummaryByType(type),
        keyInsights: getInsightsByType(type),
        recommendations: getRecommendationsByType(type),
      };
      setAnalysis(mockAnalysis);
      setLoading(false);
    }, 800);
  }, [type]);

  // Phrases adaptées selon le type
  const getSummaryByType = (t: string) => {
    if (t === 'depenses')
      return 'Nous analysons les montants, les catégories et l’évolution de tes dépenses.';
    if (t === 'temps')
      return 'Nous étudions la répartition de ton temps, les activités dominantes et les possibles pertes de temps.';
    if (t === 'temporel')
      return 'Nous examinons l’évolution dans le temps et les tendances saisonnières ou périodiques.';
    return 'Nous explorons la structure globale de tes données.';
  };

  const getInsightsByType = (t: string) => {
    if (t === 'depenses') {
      return [
        'La majorité de tes dépenses semble concentrée sur quelques catégories.',
        'Il y a une variation importante entre les mois.',
        'Certaines dépenses ponctuelles sortent du comportement habituel.',
      ];
    }
    if (t === 'temps') {
      return [
        'Ton temps est majoritairement consacré à certaines activités.',
        'Il y a une forte fragmentation dans certaines périodes.',
        'Certaines tâches reviennent très régulièrement.',
      ];
    }
    return [
      'Les données montrent une structure claire.',
      'Des tendances commencent à apparaître.',
      'Quelques points méritent une attention particulière.',
    ];
  };

  const getRecommendationsByType = (t: string) => {
    if (t === 'depenses') {
      return 'Tu pourrais réduire les dépenses variables ou mieux répartir ton budget mensuel.';
    }
    if (t === 'temps') {
      return 'Essayer de regrouper certaines tâches pour réduire la fragmentation pourrait améliorer ta productivité.';
    }
    return 'Continuer à suivre ces données sur plusieurs périodes te permettra de mieux comprendre les tendances.';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-6"></div>
          <p className="text-xl">Analyse approfondie en cours...</p>
        </div>
      </div>
    );
  }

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
            href="/comprendre"
            className="text-gray-600 hover:text-gray-900 font-medium"
          >
            ← Retour à la compréhension
          </Link>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-12">
        <div className="mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-3">
            Analyse approfondie
          </h1>
          <p className="text-3xl text-blue-600 font-medium">
            {currentTypeName}
          </p>
        </div>

        {analysis && (
          <div className="space-y-12">
            {/* Résumé */}
            <div className="bg-white rounded-3xl p-10 shadow-sm">
              <h2 className="text-3xl font-semibold mb-6">
                Résumé de l’analyse
              </h2>
              <p className="text-xl text-gray-700 leading-relaxed">
                {analysis.summary}
              </p>
            </div>

            {/* Insights clés */}
            <div className="bg-white rounded-3xl p-10 shadow-sm">
              <h2 className="text-3xl font-semibold mb-8">
                Points clés détectés
              </h2>
              <div className="grid gap-6">
                {analysis.keyInsights.map((insight: string, index: number) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0 font-bold">
                      {index + 1}
                    </div>
                    <p className="text-lg text-gray-700 pt-1">{insight}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommandations */}
            <div className="bg-emerald-50 border border-emerald-200 rounded-3xl p-10">
              <h2 className="text-3xl font-semibold mb-6 text-emerald-800">
                Ce que tu peux faire
              </h2>
              <p className="text-lg text-emerald-700 leading-relaxed">
                {analysis.recommendations}
              </p>
            </div>

            <div className="flex gap-4 pt-8">
              <Link
                href="/comprendre"
                className="flex-1 border border-gray-300 hover:bg-gray-50 py-4 rounded-2xl font-medium text-center transition"
              >
                Analyser un autre fichier
              </Link>
              <button
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-medium transition"
                onClick={() =>
                  alert('Fonctionnalité à venir : sauvegarde ou export')
                }
              >
                Sauvegarder cette analyse
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
