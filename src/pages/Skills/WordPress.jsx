// ========================================
// FICHIER: src/pages/Skills/WordPress.jsx
// ========================================
import React from 'react';
import { Globe } from 'lucide-react';

function WordPress() {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-4 mb-6">
            <Globe size={48} />
            <h1 className="text-6xl font-bold">WordPress</h1>
          </div>
          <p className="text-xl max-w-3xl">
            Développeurs WordPress certifiés pour créer et personnaliser votre site web.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12">1120 développeurs WordPress disponibles</h2>
          <p className="text-gray-700 text-lg">
            WordPress alimente plus de 40% des sites web dans le monde. Nos experts peuvent créer des sites sur mesure, des thèmes personnalisés et des plugins adaptés à vos besoins.
          </p>
        </div>
      </section>
    </div>
  );
}

export default WordPress;
