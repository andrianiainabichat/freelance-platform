// ========================================
// FICHIER: src/pages/Pricing.jsx
// ========================================
import React from 'react';
import { Check } from 'lucide-react';

function Pricing() {
  const plans = [
    {
      name: "Gratuit",
      price: "0",
      description: "Pour commencer",
      features: [
        "5 propositions par mois",
        "Profil basique",
        "Support par email",
        "Commission 15%"
      ],
      cta: "Commencer gratuitement",
      popular: false
    },
    {
      name: "Pro",
      price: "29",
      description: "Pour les professionnels",
      features: [
        "Propositions illimitées",
        "Profil premium",
        "Support prioritaire",
        "Commission 10%",
        "Badge vérifié",
        "Analytics avancés"
      ],
      cta: "Essayer Pro",
      popular: true
    },
    {
      name: "Business",
      price: "99",
      description: "Pour les équipes",
      features: [
        "Tout du plan Pro",
        "Multi-utilisateurs",
        "API Access",
        "Commission 5%",
        "Account manager dédié",
        "Formation personnalisée"
      ],
      cta: "Contacter les ventes",
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-6xl font-bold mb-6">Tarifs Transparents</h1>
          <p className="text-xl">Choisissez le plan qui correspond à vos besoins</p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, idx) => (
              <div
                key={idx}
                className={`bg-white rounded-3xl p-8 shadow-xl relative ${
                  plan.popular ? 'border-4 border-indigo-600 transform scale-105' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white px-6 py-2 rounded-full text-sm font-semibold">
                    Plus populaire
                  </div>
                )}
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-4">{plan.description}</p>
                  <div className="text-5xl font-bold mb-2">
                    {plan.price}€
                    <span className="text-lg font-normal text-gray-500">/mois</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Check size={16} className="text-green-600" />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-3 rounded-xl font-semibold transition ${
                    plan.popular
                      ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                      : 'bg-gray-100 hover:bg-gray-200'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Questions sur les tarifs ?</h2>
          <p className="text-xl text-gray-700 mb-8">
            Notre équipe est là pour vous aider à choisir le meilleur plan pour vos besoins
          </p>
          <button className="px-8 py-4 bg-black text-white rounded-xl hover:bg-gray-800 transition font-semibold">
            Contacter les ventes
          </button>
        </div>
      </section>
    </div>
  );
}

export default Pricing;