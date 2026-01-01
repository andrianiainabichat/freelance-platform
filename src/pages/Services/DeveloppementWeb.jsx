// ========================================
// FICHIER: src/pages/Services/DeveloppementWeb.jsx
// ========================================
import React from 'react';
import { Link } from 'react-router-dom';
import { Code, CheckCircle, Star } from 'lucide-react';

function DeveloppementWeb() {
  const topFreelancers = [
    {
      id: 1,
      name: "Alexandre Dubois",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
      rating: 5.0,
      rate: 65
    },
    {
      id: 2,
      name: "Thomas Bernard",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100",
      rating: 4.9,
      rate: 70
    }
  ];

  const services = [
    "Développement de sites web sur mesure",
    "Applications web React/Vue/Angular",
    "Backend Node.js, PHP, Python",
    "E-commerce avec Shopify, WooCommerce",
    "APIs REST et GraphQL",
    "Maintenance et optimisation"
  ];

  const technologies = [
    { name: "React", icon: "⚛️" },
    { name: "Node.js", icon: "🟢" },
    { name: "Vue.js", icon: "💚" },
    { name: "Angular", icon: "🔴" },
    { name: "PHP", icon: "🐘" },
    { name: "Python", icon: "🐍" },
    { name: "MongoDB", icon: "🍃" },
    { name: "PostgreSQL", icon: "🐘" }
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <h1 className="text-6xl font-bold mb-6">Développement Web Professionnel</h1>
            <p className="text-xl mb-8">
              Créez des sites web et applications modernes avec nos développeurs experts full-stack.
            </p>
            <Link to="/recherche-freelances">
              <button className="px-8 py-4 bg-white text-blue-600 rounded-xl hover:bg-gray-100 transition font-semibold flex items-center gap-2">
                <Code size={20} />
                Trouver un développeur
              </button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-4xl font-bold mb-6">Services de développement web</h2>
              <p className="text-gray-700 mb-6 text-lg">
                Nos développeurs web maîtrisent les dernières technologies pour créer des solutions web performantes, sécurisées et évolutives.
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
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800"
                alt="Développement Web"
                className="rounded-3xl shadow-2xl"
              />
            </div>
          </div>

          <div className="mb-20">
            <h2 className="text-4xl font-bold mb-8 text-center">Technologies maîtrisées</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {technologies.map((tech, idx) => (
                <div key={idx} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-6 text-center hover:shadow-xl transition">
                  <div className="text-5xl mb-4">{tech.icon}</div>
                  <h3 className="font-bold text-lg">{tech.name}</h3>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-4xl font-bold mb-8">Développeurs web recommandés</h2>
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

export default DeveloppementWeb;
