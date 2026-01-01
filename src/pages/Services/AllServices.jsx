// ========================================
// FICHIER: src/pages/Services/AllServices.jsx
// ========================================
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

function AllServices() {
  const allServices = [
    {
      title: "ARTISTE 3D",
      category: "Design & Création",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800",
      link: "/services/artiste-3d"
    },
    {
      title: "VIDÉO EXPLICATIVE",
      category: "Vidéo & Animation",
      image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=800",
      link: "/services/video-explicative"
    },
    {
      title: "DESIGN GRAPHIQUE",
      category: "Design & Création",
      image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800",
      link: "/services/design-graphique"
    },
    {
      title: "MARKETING DIGITAL",
      category: "Marketing & Communication",
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800",
      link: "/services/marketing-digital"
    },
    {
      title: "DÉVELOPPEMENT WEB",
      category: "Développement",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
      link: "/services/developpement-web"
    },
    {
      title: "RÉDACTION",
      category: "Contenu & Écriture",
      image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800",
      link: "/services/redaction"
    }
  ];

  const categories = ["Tous", "Design & Création", "Développement", "Marketing & Communication", "Vidéo & Animation"];

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-teal-600 to-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-6xl font-bold mb-6">Tous nos Services</h1>
          <p className="text-xl">Découvrez toute notre gamme de services professionnels</p>
        </div>
      </section>

      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-4 overflow-x-auto">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                className="px-6 py-2 bg-gray-100 rounded-full hover:bg-gray-200 transition whitespace-nowrap"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allServices.map((service, idx) => (
              <Link
                key={idx}
                to={service.link}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition group"
              >
                <div className="h-64 overflow-hidden">
                  <img 
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <span className="text-sm text-teal-600 font-semibold">{service.category}</span>
                  <h3 className="text-2xl font-bold mt-2 mb-4">{service.title}</h3>
                  <div className="flex items-center gap-2 text-gray-600 group-hover:text-black transition">
                    <span>Explorer</span>
                    <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default AllServices;