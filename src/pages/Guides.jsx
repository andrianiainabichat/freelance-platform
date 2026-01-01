// ========================================
// FICHIER: src/pages/Guides.jsx
// ========================================
import React from 'react';
import { Book, Download } from 'lucide-react';

function Guides() {
  const guides = [
    {
      title: "Guide du Freelance Débutant",
      description: "Tout ce que vous devez savoir pour démarrer votre activité freelance",
      pages: 45,
      downloads: 1234
    },
    {
      title: "Stratégies de Pricing pour Freelances",
      description: "Comment fixer vos tarifs et les négocier efficacement",
      pages: 32,
      downloads: 987
    },
    {
      title: "Marketing Personnel pour Freelances",
      description: "Construisez votre marque personnelle et attirez plus de clients",
      pages: 56,
      downloads: 1456
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-emerald-600 to-teal-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <Book size={64} className="mx-auto mb-6" />
          <h1 className="text-6xl font-bold mb-6">Guides Gratuits</h1>
          <p className="text-xl">Ressources pour développer votre activité freelance</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {guides.map((guide, idx) => (
              <div key={idx} className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                  <Book size={32} className="text-emerald-600" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{guide.title}</h3>
                <p className="text-gray-600 mb-6">{guide.description}</p>
                <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
                  <span>{guide.pages} pages</span>
                  <span>{guide.downloads} téléchargements</span>
                </div>
                <button className="w-full bg-emerald-600 text-white py-3 rounded-xl hover:bg-emerald-700 transition font-semibold flex items-center justify-center gap-2">
                  <Download size={20} />
                  Télécharger
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Guides;