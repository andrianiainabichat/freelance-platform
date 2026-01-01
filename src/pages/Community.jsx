// ========================================
// FICHIER: src/pages/Community.jsx
// ========================================
import React from 'react';
import { Users, MessageCircle, Award, TrendingUp } from 'lucide-react';

function Community() {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-purple-600 to-pink-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <Users size={64} className="mx-auto mb-6" />
          <h1 className="text-6xl font-bold mb-6">Notre Communauté</h1>
          <p className="text-xl">Rejoignez une communauté dynamique de professionnels</p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div className="bg-purple-50 rounded-3xl p-8">
              <div className="text-5xl font-bold text-purple-600 mb-2">10K+</div>
              <div className="text-gray-700">Freelances actifs</div>
            </div>
            <div className="bg-pink-50 rounded-3xl p-8">
              <div className="text-5xl font-bold text-pink-600 mb-2">50K+</div>
              <div className="text-gray-700">Projets réalisés</div>
            </div>
            <div className="bg-purple-50 rounded-3xl p-8">
              <div className="text-5xl font-bold text-purple-600 mb-2">98%</div>
              <div className="text-gray-700">Satisfaction</div>
            </div>
            <div className="bg-pink-50 rounded-3xl p-8">
              <div className="text-5xl font-bold text-pink-600 mb-2">24/7</div>
              <div className="text-gray-700">Support</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Community;
