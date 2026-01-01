// ========================================
// FICHIER: src/pages/Services/VideoExplicative.jsx
// ========================================
import React from 'react';
import { Play, CheckCircle } from 'lucide-react';

function VideoExplicative() {
  const benefits = [
    "Augmentation de l'engagement jusqu'à 80%",
    "Amélioration de la compréhension produit",
    "Augmentation des conversions",
    "Contenu partageable sur tous les réseaux"
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-blue-600 to-cyan-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <h1 className="text-6xl font-bold mb-6">Vidéo Explicative</h1>
            <p className="text-xl mb-8">
              Créez des vidéos explicatives captivantes qui simplifient vos concepts et engagent votre audience.
            </p>
            <button className="px-8 py-4 bg-white text-blue-600 rounded-xl hover:bg-gray-100 transition font-semibold flex items-center gap-2">
              <Play size={20} />
              Voir des exemples
            </button>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Pourquoi une vidéo explicative ?</h2>
              <p className="text-gray-700 mb-6 text-lg">
                Les vidéos explicatives sont l'outil parfait pour présenter votre produit, service ou concept de manière claire et engageante.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle className="text-blue-500" size={24} />
                    <span className="text-lg">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="bg-gray-200 rounded-3xl aspect-video flex items-center justify-center">
                <Play size={64} className="text-gray-400" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default VideoExplicative;