// ========================================
// FICHIER: src/pages/Support.jsx
// ========================================
import React from 'react';
import { Headphones, Mail, MessageCircle, HelpCircle } from 'lucide-react';

function Support() {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-green-600 to-teal-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <Headphones size={64} className="mx-auto mb-6" />
          <h1 className="text-6xl font-bold mb-6">Support Client</h1>
          <p className="text-xl">Notre équipe est là pour vous aider 24/7</p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-green-50 rounded-3xl p-8 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Mail size={32} className="text-green-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Email</h3>
              <p className="text-gray-700 mb-4">support@connnect.fr</p>
              <p className="text-sm text-gray-600">Réponse sous 24h</p>
            </div>

            <div className="bg-teal-50 rounded-3xl p-8 text-center">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <MessageCircle size={32} className="text-teal-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Chat Live</h3>
              <p className="text-gray-700 mb-4">Disponible 24/7</p>
              <button className="bg-teal-600 text-white px-6 py-2 rounded-xl hover:bg-teal-700 transition">
                Démarrer le chat
              </button>
            </div>

            <div className="bg-green-50 rounded-3xl p-8 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <HelpCircle size={32} className="text-green-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4">FAQ</h3>
              <p className="text-gray-700 mb-4">Réponses instantanées</p>
              <button className="bg-green-600 text-white px-6 py-2 rounded-xl hover:bg-green-700 transition">
                Voir la FAQ
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Support;