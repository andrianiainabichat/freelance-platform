// ========================================
// FICHIER: src/pages/Services/MarketingDigital.jsx
// ========================================
import React from 'react';
import { TrendingUp, Target, BarChart } from 'lucide-react';

function MarketingDigital() {
  const services = [
    {
      icon: Target,
      title: "SEO & SEM",
      description: "Optimisation pour les moteurs de recherche"
    },
    {
      icon: TrendingUp,
      title: "Social Media",
      description: "Gestion de réseaux sociaux"
    },
    {
      icon: BarChart,
      title: "Analytics",
      description: "Analyse et reporting de données"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-green-600 to-teal-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <h1 className="text-6xl font-bold mb-6">Marketing Digital</h1>
            <p className="text-xl mb-8">
              Boostez votre présence en ligne avec des stratégies marketing digitales sur mesure.
            </p>
            <button className="px-8 py-4 bg-white text-green-600 rounded-xl hover:bg-gray-100 transition font-semibold">
              Commencer maintenant
            </button>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div key={idx} className="bg-gray-50 rounded-3xl p-8 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <service.icon size={32} className="text-green-600" />
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default MarketingDigital;