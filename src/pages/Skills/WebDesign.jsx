// ========================================
// FICHIER: src/pages/Skills/WebDesign.jsx
// ========================================
import React from 'react';
import { Palette, Star } from 'lucide-react';

function WebDesign() {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-pink-600 to-rose-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-4 mb-6">
            <Palette size={48} />
            <h1 className="text-6xl font-bold">Design Web</h1>
          </div>
          <p className="text-xl max-w-3xl">
            Trouvez des designers web talentueux pour créer des sites modernes, responsive et engageants.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12">920 designers web disponibles</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-gray-50 rounded-3xl p-6">
                <img 
                  src={`https://images.unsplash.com/photo-${1494790108377 + i}?w=100`}
                  alt="Designer"
                  className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-bold text-center mb-2">Designer Web #{i}</h3>
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Star size={16} fill="#FFA500" stroke="#FFA500" />
                  <span className="font-semibold">4.9</span>
                </div>
                <button className="w-full bg-pink-600 text-white py-2 rounded-xl hover:bg-pink-700 transition">
                  Voir le profil
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default WebDesign;