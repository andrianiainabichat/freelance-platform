// ========================================
// FICHIER: src/pages/Services/DesignGraphique.jsx
// ========================================
import React from 'react';
import { Palette, CheckCircle } from 'lucide-react';

function DesignGraphique() {
  const services = [
    { name: "Logo Design", icon: "🎨" },
    { name: "Identité Visuelle", icon: "🎯" },
    { name: "Brochures", icon: "📄" },
    { name: "Packaging", icon: "📦" },
    { name: "Affiches", icon: "🖼️" },
    { name: "Cartes de Visite", icon: "💼" }
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-pink-600 to-orange-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <h1 className="text-6xl font-bold mb-6">Design Graphique</h1>
            <p className="text-xl mb-8">
              Des designs exceptionnels qui captivent et communiquent l'essence de votre marque.
            </p>
            <button className="px-8 py-4 bg-white text-pink-600 rounded-xl hover:bg-gray-100 transition font-semibold flex items-center gap-2">
              <Palette size={20} />
              Trouver un designer
            </button>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">Services de design graphique</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {services.map((service, idx) => (
              <div key={idx} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-8 text-center hover:shadow-xl transition">
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="font-bold text-lg">{service.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default DesignGraphique;