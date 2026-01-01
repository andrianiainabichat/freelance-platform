// ========================================
// FICHIER: src/pages/Freelances.jsx
// ========================================
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Star, MapPin, Clock } from 'lucide-react';

function Freelances() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const freelancers = [
    {
      id: 1,
      name: "Sophie Martin",
      title: "Designer UI/UX",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200",
      rating: 4.9,
      reviews: 127,
      hourlyRate: 45,
      location: "Paris, France",
      skills: ["Figma", "Adobe XD", "UI Design"],
      completedProjects: 89,
      responseTime: "2h"
    },
    {
      id: 2,
      name: "Alexandre Dubois",
      title: "Développeur Full Stack",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200",
      rating: 5.0,
      reviews: 203,
      hourlyRate: 60,
      location: "Lyon, France",
      skills: ["React", "Node.js", "MongoDB"],
      completedProjects: 156,
      responseTime: "1h"
    },
    {
      id: 3,
      name: "Camille Laurent",
      title: "Artiste 3D",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200",
      rating: 4.8,
      reviews: 94,
      hourlyRate: 50,
      location: "Marseille, France",
      skills: ["3ds Max", "Blender", "Unity"],
      completedProjects: 67,
      responseTime: "3h"
    },
    {
      id: 4,
      name: "Lucas Moreau",
      title: "Expert SEO",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200",
      rating: 4.7,
      reviews: 81,
      hourlyRate: 40,
      location: "Toulouse, France",
      skills: ["SEO", "Google Analytics", "Content Marketing"],
      completedProjects: 112,
      responseTime: "4h"
    },
    {
      id: 5,
      name: "Emma Rousseau",
      title: "Rédactrice Web",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200",
      rating: 4.9,
      reviews: 145,
      hourlyRate: 35,
      location: "Bordeaux, France",
      skills: ["Copywriting", "SEO", "Rédaction"],
      completedProjects: 201,
      responseTime: "2h"
    },
    {
      id: 6,
      name: "Thomas Bernard",
      title: "Chef de Projet Digital",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200",
      rating: 5.0,
      reviews: 98,
      hourlyRate: 55,
      location: "Nantes, France",
      skills: ["Gestion de projet", "Scrum", "Agile"],
      completedProjects: 76,
      responseTime: "1h"
    }
  ];

  const categories = [
    "Tous",
    "Design",
    "Développement",
    "Marketing",
    "Vidéo",
    "Rédaction"
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-teal-600 to-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-5xl font-bold mb-6">Trouvez le Freelance Parfait</h1>
          <p className="text-xl mb-8 opacity-90">
            Des milliers de professionnels talentueux prêts à réaliser votre projet
          </p>

          {/* Search Bar */}
          <div className="bg-white rounded-2xl p-2 flex items-center shadow-xl max-w-3xl">
            <Search className="text-gray-400 ml-4" size={24} />
            <input
              type="text"
              placeholder="Rechercher un freelance ou une compétence..."
              className="flex-1 px-4 py-3 outline-none text-gray-800"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="bg-black text-white px-8 py-3 rounded-xl hover:bg-gray-800 transition font-semibold">
              Rechercher
            </button>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-4 overflow-x-auto">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedCategory(cat.toLowerCase())}
                className={`px-6 py-2 rounded-full whitespace-nowrap transition ${
                  selectedCategory === cat.toLowerCase()
                    ? 'bg-black text-white'
                    : 'bg-gray-100 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Freelancers Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {freelancers.map((freelancer) => (
              <Link
                key={freelancer.id}
                to={`/freelances/${freelancer.id}`}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition group"
              >
                <div className="flex items-start gap-4 mb-4">
                  <img
                    src={freelancer.avatar}
                    alt={freelancer.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-lg group-hover:text-teal-600 transition">
                      {freelancer.name}
                    </h3>
                    <p className="text-gray-600 text-sm">{freelancer.title}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex items-center gap-1">
                        <Star size={16} fill="#FFA500" stroke="#FFA500" />
                        <span className="font-semibold">{freelancer.rating}</span>
                      </div>
                      <span className="text-gray-500 text-sm">({freelancer.reviews} avis)</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-gray-600 text-sm mb-3">
                  <MapPin size={16} />
                  <span>{freelancer.location}</span>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {freelancer.skills.map((skill, idx) => (
                    <span key={idx} className="px-3 py-1 bg-gray-100 rounded-full text-xs">
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <div>
                    <div className="text-2xl font-bold">{freelancer.hourlyRate}€<span className="text-sm font-normal text-gray-500">/h</span></div>
                    <div className="text-xs text-gray-500">{freelancer.completedProjects} projets</div>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <Clock size={16} />
                    <span>{freelancer.responseTime}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center gap-2 mt-12">
            <button className="px-4 py-2 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition">
              Précédent
            </button>
            <button className="px-4 py-2 bg-black text-white rounded-lg">1</button>
            <button className="px-4 py-2 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition">2</button>
            <button className="px-4 py-2 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition">3</button>
            <button className="px-4 py-2 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition">
              Suivant
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Freelances;
