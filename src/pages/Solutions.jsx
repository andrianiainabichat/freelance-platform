// ========================================
// FICHIER: src/pages/Solutions.jsx
// ========================================
import React from 'react';
import { Briefcase, Users, Shield, Zap } from 'lucide-react';

function Solutions() {
  const solutions = [
    {
      icon: Briefcase,
      title: "Pour les Entreprises",
      description: "Accédez à un vivier de talents qualifiés pour tous vos besoins projet.",
      features: ["Sourcing rapide", "Gestion de projets", "Paiements sécurisés", "Support dédié"]
    },
    {
      icon: Users,
      title: "Pour les Freelances",
      description: "Trouvez des missions qui correspondent à vos compétences et ambitions.",
      features: ["Projets variés", "Paiements garantis", "Réseau professionnel", "Formation continue"]
    },
    {
      icon: Shield,
      title: "Sécurité & Confiance",
      description: "Une plateforme sécurisée avec des processus de vérification rigoureux.",
      features: ["Vérification d'identité", "Escrow payments", "Système de notation", "Support 24/7"]
    },
    {
      icon: Zap,
      title: "Outils Avancés",
      description: "Des fonctionnalités pour optimiser votre productivité et collaboration.",
      features: ["Chat intégré", "Partage de fichiers", "Suivi temps réel", "Analytics"]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-purple-600 to-pink-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-6xl font-bold mb-6">Nos Solutions</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Des outils puissants pour connecter, collaborer et réussir ensemble
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {solutions.map((solution, idx) => (
              <div key={idx} className="bg-white border-2 border-gray-200 rounded-3xl p-8 hover:border-purple-300 hover:shadow-xl transition">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                  <solution.icon size={32} className="text-purple-600" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{solution.title}</h3>
                <p className="text-gray-700 mb-6">{solution.description}</p>
                <ul className="space-y-3">
                  {solution.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-green-600">✓</span>
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Prêt à commencer ?</h2>
          <p className="text-xl text-gray-700 mb-8">
            Rejoignez des milliers d'entreprises et freelances qui nous font confiance
          </p>
          <div className="flex gap-4 justify-center">
            <button className="px-8 py-4 bg-black text-white rounded-xl hover:bg-gray-800 transition font-semibold">
              Commencer gratuitement
            </button>
            <button className="px-8 py-4 border-2 border-black rounded-xl hover:bg-gray-50 transition font-semibold">
              Voir la démo
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Solutions;