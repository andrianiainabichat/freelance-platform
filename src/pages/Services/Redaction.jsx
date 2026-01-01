// ========================================
// FICHIER: src/pages/Services/Redaction.jsx
// ========================================
import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, CheckCircle, Star } from 'lucide-react';

function Redaction() {
  const topFreelancers = [
    {
      id: 1,
      name: "Emma Rousseau",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
      rating: 4.9,
      rate: 40
    },
    {
      id: 2,
      name: "Lucas Martin",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100",
      rating: 5.0,
      rate: 45
    }
  ];

  const services = [
    "Rédaction d'articles de blog",
    "Contenu SEO optimisé",
    "Pages web et landing pages",
    "Livres blancs et études de cas",
    "Scripts vidéo et podcasts",
    "Newsletters et emailings",
    "Descriptions produits e-commerce",
    "Communiqués de presse"
  ];

  const specialties = [
    { name: "Copywriting", icon: "✍️" },
    { name: "Rédaction Web", icon: "🌐" },
    { name: "SEO", icon: "🔍" },
    { name: "Technique", icon: "⚙️" },
    { name: "Marketing", icon: "📢" },
    { name: "Traduction", icon: "🌍" }
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-orange-600 to-red-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <h1 className="text-6xl font-bold mb-6">Rédaction Professionnelle</h1>
            <p className="text-xl mb-8">
              Des rédacteurs experts pour créer du contenu de qualité qui engage votre audience et améliore votre SEO.
            </p>
            <Link to="/recherche-freelances">
              <button className="px-8 py-4 bg-white text-orange-600 rounded-xl hover:bg-gray-100 transition font-semibold flex items-center gap-2">
                <FileText size={20} />
                Trouver un rédacteur
              </button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800"
                alt="Rédaction"
                className="rounded-3xl shadow-2xl"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold mb-6">Services de rédaction</h2>
              <p className="text-gray-700 mb-6 text-lg">
                Nos rédacteurs créent du contenu engageant, optimisé pour le SEO et adapté à votre audience cible.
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
          </div>

          <div className="mb-20">
            <h2 className="text-4xl font-bold mb-8 text-center">Spécialités</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {specialties.map((spec, idx) => (
                <div key={idx} className="bg-gradient-to-br from-orange-50 to-red-50 rounded-3xl p-8 text-center hover:shadow-xl transition">
                  <div className="text-5xl mb-4">{spec.icon}</div>
                  <h3 className="font-bold text-lg">{spec.name}</h3>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-4xl font-bold mb-8">Rédacteurs recommandés</h2>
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

export default Redaction;