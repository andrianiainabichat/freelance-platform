// ========================================
// FICHIER: src/pages/SearchFreelancers.jsx
// ========================================
import React from 'react';
import { Search } from 'lucide-react';

function SearchFreelancers() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-teal-600 to-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <Search size={64} className="mx-auto mb-6" />
          <h1 className="text-6xl font-bold mb-6">Recherche de Freelances</h1>
          <p className="text-xl">Trouvez le talent parfait pour votre projet</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white rounded-3xl p-12 shadow-2xl">
            <h2 className="text-3xl font-bold mb-8 text-center">Démarrer votre recherche</h2>
            <div className="max-w-2xl mx-auto">
              <input
                type="text"
                placeholder="Compétences, mots-clés..."
                className="w-full px-6 py-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none text-lg"
              />
              <button className="w-full mt-6 bg-teal-600 text-white py-4 rounded-xl hover:bg-teal-700 transition font-semibold text-lg">
                Rechercher des Freelances
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default SearchFreelancers;