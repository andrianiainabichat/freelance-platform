// ========================================
// FICHIER: src/pages/Collaboration.jsx
// ========================================
import React from 'react';
import { Users, MessageSquare, FileText, CheckCircle } from 'lucide-react';

function Collaboration() {
  const features = [
    {
      icon: MessageSquare,
      title: "Chat en Temps Réel",
      description: "Communiquez instantanément avec vos clients ou freelances"
    },
    {
      icon: FileText,
      title: "Partage de Fichiers",
      description: "Partagez facilement des documents et ressources"
    },
    {
      icon: CheckCircle,
      title: "Suivi de Projet",
      description: "Suivez l'avancement de vos projets en temps réel"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <Users size={64} className="mx-auto mb-6" />
          <h1 className="text-6xl font-bold mb-6">Collaboration Sans Couture</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Des outils puissants pour travailler ensemble efficacement
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="bg-gray-50 rounded-3xl p-8 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <feature.icon size={32} className="text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-gray-700">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Collaboration;