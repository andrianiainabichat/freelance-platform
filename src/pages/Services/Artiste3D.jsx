// ========================================
// FICHIER: src/pages/Services/Artiste3D.jsx
// ========================================
import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Star } from 'lucide-react';

function Artiste3D() {
  const topFreelancers = [
    {
      id: 1,
      name: "Marc Rousseau",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
      rating: 4.9,
      rate: 55
    },
    {
      id: 2,
      name: "Julie Moreau",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
      rating: 5.0,
      rate: 60
    }
  ];

  const services = [
    "Modélisation 3D de personnages",
    "Design d'environnement 3D",
    "Animation 3D",
    "Rendering et textures",
    "Modélisation architecturale",
    "Assets pour jeux vidéo"
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-purple-600 to-pink-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <h1 className="text-6xl font-bold mb-6">Artiste 3D Professionnel</h1>
            <p className="text-xl mb-8">
              Trouvez les meilleurs artistes 3D pour donner vie à vos projets avec des modélisations exceptionnelles et des rendus photoréalistes.
            </p>
            <button className="px-8 py-4 bg-white text-purple-600 rounded-xl hover:bg-gray-100 transition font-semibold">
              Trouver un artiste 3D
            </button>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-4xl font-bold mb-6">Services d'artiste 3D</h2>
              <p className="text-gray-700 mb-6 text-lg">
                Nos artistes 3D maîtrisent les dernières technologies et logiciels pour créer des modèles 3D époustouflants pour vos jeux, films, architecture et produits.
              </p>
              <div className="space-y-3">
                {services.map((service, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle className="text-green-500" size={24} />
                    <span className="text-lg">{service}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800"
                alt="3D Art"
                className="rounded-3xl shadow-2xl"
              />
            </div>
          </div>

          <div>
            <h2 className="text-4xl font-bold mb-8">Artistes 3D recommandés</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {topFreelancers.map((freelancer) => (
                <Link
                  key={freelancer.id}
                  to={`/freelances/${freelancer.id}`}
                  className="bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <img 
                      src={freelancer.avatar}
                      alt={freelancer.name}
                      className="w-20 h-20 rounded-full object-cover"
                    />
                    <div>
                      <h3 className="text-xl font-bold">{freelancer.name}</h3>
                      <div className="flex items-center gap-2">
                        <Star size={16} fill="#FFA500" stroke="#FFA500" />
                        <span className="font-semibold">{freelancer.rating}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-2xl font-bold">{freelancer.rate}€<span className="text-sm font-normal text-gray-500">/heure</span></div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Artiste3D;
