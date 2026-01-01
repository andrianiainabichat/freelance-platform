// ========================================
// FICHIER: src/pages/Security.jsx
// ========================================
import React from 'react';
import { Shield, Lock, CheckCircle, Eye } from 'lucide-react';

function Security() {
  const features = [
    {
      icon: Shield,
      title: "Paiements Sécurisés",
      description: "Transactions cryptées et protégées par SSL"
    },
    {
      icon: Lock,
      title: "Données Protégées",
      description: "Vos informations personnelles sont sécurisées"
    },
    {
      icon: CheckCircle,
      title: "Vérification d'Identité",
      description: "Tous les utilisateurs sont vérifiés"
    },
    {
      icon: Eye,
      title: "Transparence Totale",
      description: "Système de notation et avis vérifiés"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-emerald-600 to-teal-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <Shield size={64} className="mx-auto mb-6" />
          <h1 className="text-6xl font-bold mb-6">Sécurité & Confiance</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Votre sécurité est notre priorité absolue. Nous utilisons les technologies les plus avancées pour protéger vos données et transactions.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-8">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                  <feature.icon size={32} className="text-emerald-600" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-gray-700 text-lg">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Certifications & Conformité</h2>
          <p className="text-gray-700 text-lg mb-8">
            Nous sommes conformes aux réglementations RGPD et utilisons des protocoles de sécurité conformes aux standards internationaux.
          </p>
          <div className="flex justify-center gap-8">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="text-3xl font-bold text-emerald-600 mb-2">256-bit</div>
              <div className="text-gray-600">Cryptage SSL</div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="text-3xl font-bold text-emerald-600 mb-2">RGPD</div>
              <div className="text-gray-600">Conforme</div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="text-3xl font-bold text-emerald-600 mb-2">24/7</div>
              <div className="text-gray-600">Surveillance</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Security;