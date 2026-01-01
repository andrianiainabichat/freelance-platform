// ========================================
// FICHIER: src/pages/Help.jsx
// ========================================
import React from 'react';
import { Search, HelpCircle, Book, MessageCircle } from 'lucide-react';

function Help() {
  const faqs = [
    {
      question: "Comment créer un compte ?",
      answer: "Cliquez sur 'Nous Rejoindre' et remplissez le formulaire d'inscription en quelques minutes."
    },
    {
      question: "Comment poster un projet ?",
      answer: "Connectez-vous, allez dans 'Poster un projet' et décrivez vos besoins en détail."
    },
    {
      question: "Comment contacter un freelance ?",
      answer: "Visitez le profil du freelance et cliquez sur 'Contacter' pour envoyer un message."
    },
    {
      question: "Quels sont les frais de service ?",
      answer: "Nous prélevons 10% de commission sur chaque projet pour maintenir la plateforme."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-blue-600 to-cyan-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-6xl font-bold mb-6">Centre d'Aide</h1>
          <p className="text-xl mb-8">Comment pouvons-nous vous aider ?</p>
          
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl p-2 flex items-center shadow-xl">
              <Search className="text-gray-400 ml-4" size={24} />
              <input
                type="text"
                placeholder="Rechercher dans l'aide..."
                className="flex-1 px-4 py-3 outline-none text-gray-800"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white rounded-3xl p-8 text-center shadow-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Book size={32} className="text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Guides</h3>
              <p className="text-gray-600">Tutoriels détaillés pas à pas</p>
            </div>
            <div className="bg-white rounded-3xl p-8 text-center shadow-lg">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <HelpCircle size={32} className="text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">FAQ</h3>
              <p className="text-gray-600">Réponses aux questions fréquentes</p>
            </div>
            <div className="bg-white rounded-3xl p-8 text-center shadow-lg">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <MessageCircle size={32} className="text-purple-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Support</h3>
              <p className="text-gray-600">Contactez notre équipe</p>
            </div>
          </div>

          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-8">Questions Fréquentes</h2>
            <div className="space-y-6">
              {faqs.map((faq, idx) => (
                <div key={idx} className="bg-white rounded-2xl p-6 shadow-lg">
                  <h3 className="text-xl font-bold mb-3">{faq.question}</h3>
                  <p className="text-gray-700">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Help;