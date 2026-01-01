// ========================================
// FICHIER: src/pages/BecomeFreelancer.jsx
// ========================================
import React from 'react';
import { CheckCircle, DollarSign, Calendar, Users } from 'lucide-react';

function BecomeFreelancer() {
  const benefits = [
    {
      icon: DollarSign,
      title: "Revenus flexibles",
      description: "Fixez vos propres tarifs et choisissez vos projets"
    },
    {
      icon: Calendar,
      title: "Horaires libres",
      description: "Travaillez quand vous voulez, où vous voulez"
    },
    {
      icon: Users,
      title: "Réseau professionnel",
      description: "Connectez-vous avec des clients du monde entier"
    }
  ];

  const steps = [
    "Créez votre profil en 5 minutes",
    "Complétez votre portfolio",
    "Postulez aux projets qui vous intéressent",
    "Commencez à travailler et gagnez de l'argent"
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-teal-600 to-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-6xl font-bold mb-6">Devenez Freelance</h1>
          <p className="text-xl mb-8">Rejoignez notre communauté de professionnels talentueux</p>
          <button className="px-8 py-4 bg-white text-teal-600 rounded-xl hover:bg-gray-100 transition font-semibold text-lg">
            Commencer gratuitement
          </button>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">Pourquoi devenir freelance sur CONNNECT ?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, idx) => (
              <div key={idx} className="text-center p-8 bg-gray-50 rounded-3xl">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <benefit.icon size={32} className="text-teal-600" />
                </div>
                <h3 className="text-xl font-bold mb-4">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">Comment ça marche ?</h2>
          <div className="space-y-6">
            {steps.map((step, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div className="w-10 h-10 bg-teal-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                  {idx + 1}
                </div>
                <div className="flex-1 bg-white p-6 rounded-2xl shadow-lg">
                  <p className="text-lg">{step}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default BecomeFreelancer;