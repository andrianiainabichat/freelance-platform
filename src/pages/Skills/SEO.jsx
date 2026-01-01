// ========================================
// FICHIER: src/pages/Skills/SEO.jsx
// ========================================
import React from 'react';
import { TrendingUp } from 'lucide-react';

function SEO() {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-green-600 to-teal-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-4 mb-6">
            <TrendingUp size={48} />
            <h1 className="text-6xl font-bold">Services SEO</h1>
          </div>
          <p className="text-xl max-w-3xl">
            Experts SEO pour améliorer votre visibilité et augmenter votre trafic organique.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-8">670 experts SEO disponibles</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-3xl p-8">
              <h3 className="text-2xl font-bold mb-4">SEO On-Page</h3>
              <p className="text-gray-700">Optimisation du contenu et de la structure de votre site</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-3xl p-8">
              <h3 className="text-2xl font-bold mb-4">SEO Off-Page</h3>
              <p className="text-gray-700">Stratégies de netlinking et autorité de domaine</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-3xl p-8">
              <h3 className="text-2xl font-bold mb-4">SEO Technique</h3>
              <p className="text-gray-700">Optimisation technique et performances</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default SEO;
