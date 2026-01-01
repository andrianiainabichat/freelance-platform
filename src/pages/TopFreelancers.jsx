// ========================================
// FICHIER: src/pages/TopFreelancers.jsx
// ========================================
import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Award, TrendingUp } from 'lucide-react';

function TopFreelancers() {
  const topFreelancers = [
    {
      id: 1,
      name: "Sophie Martin",
      title: "Designer UI/UX",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200",
      rating: 5.0,
      reviews: 203,
      earnings: "150K+",
      badge: "Top Rated"
    },
    {
      id: 2,
      name: "Alexandre Dubois",
      title: "Développeur Full Stack",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200",
      rating: 5.0,
      reviews: 187,
      earnings: "200K+",
      badge: "Expert"
    },
    {
      id: 3,
      name: "Camille Laurent",
      title: "Artiste 3D",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200",
      rating: 4.9,
      reviews: 156,
      earnings: "120K+",
      badge: "Rising Star"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-yellow-500 to-orange-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <Award size={64} className="mx-auto mb-6" />
          <h1 className="text-6xl font-bold mb-6">Freelances Top</h1>
          <p className="text-xl">Les meilleurs freelances de notre communauté</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="space-y-6">
            {topFreelancers.map((freelancer, idx) => (
              <Link
                key={freelancer.id}
                to={`/freelances/${freelancer.id}`}
                className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition flex items-center gap-8 group"
              >
                <div className="text-4xl font-bold text-gray-300 w-16">#{idx + 1}</div>
                
                <img
                  src={freelancer.avatar}
                  alt={freelancer.name}
                  className="w-24 h-24 rounded-full object-cover"
                />

                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-2xl font-bold group-hover:text-orange-600 transition">
                      {freelancer.name}
                    </h3>
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-semibold">
                      {freelancer.badge}
                    </span>
                  </div>
                  <p className="text-gray-600 text-lg mb-3">{freelancer.title}</p>
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                      <Star size={20} fill="#FFA500" stroke="#FFA500" />
                      <span className="font-bold">{freelancer.rating}</span>
                      <span className="text-gray-600">({freelancer.reviews} avis)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp size={20} className="text-green-600" />
                      <span className="font-semibold">{freelancer.earnings}</span>
                      <span className="text-gray-600">gagnés</span>
                    </div>
                  </div>
                </div>

                <button className="px-6 py-3 bg-black text-white rounded-xl hover:bg-gray-800 transition font-semibold">
                  Voir le profil
                </button>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default TopFreelancers;