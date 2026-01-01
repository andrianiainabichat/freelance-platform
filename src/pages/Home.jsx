import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

function Home() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const navigate = useNavigate();

  const services = [
    {
      title: "ARTISTE 3D",
      tags: ["Design de Jeu", "Artiste 3D"],
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800",
      link: "/services/artiste-3d"
    },
    {
      title: "VIDÉO EXPLICATIVE",
      tags: ["Vidéo Animée", "3D"],
      image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=800",
      link: "/services/video-explicative"
    },
    {
      title: "DESIGN GRAPHIQUE",
      tags: ["Illustration", "Logo"],
      image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800",
      link: "/services/design-graphique"
    },
    {
      title: "MARKETING DIGITAL",
      tags: ["SEO", "Email"],
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800",
      link: "/services/marketing-digital"
    }
  ];

  const testimonials = [
    {
      text: "Excellente plateforme ! J'ai trouvé des clients incroyables.",
      author: "Sophie Martin",
      role: "Designer UI/UX"
    },
    {
      text: "Service de qualité, je recommande vivement.",
      author: "Thomas Dubois",
      role: "Développeur"
    }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    const q = e.target.elements.q.value;
    if (q.trim()) {
      navigate(`/recherche?q=${encodeURIComponent(q)}`);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-teal-100 via-teal-50 to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-7xl md:text-8xl font-bold mb-6">FREELANCE</h1>
            
            <form onSubmit={handleSearch} className="bg-white rounded-2xl p-4 mb-6 shadow-lg flex items-center gap-3">
              <Search className="text-gray-400" size={20} />
              <input 
                type="text" 
                name="q"
                placeholder="Rechercher un service..." 
                className="outline-none flex-1"
              />
              <button type="submit" className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800">
                <Search size={18} />
              </button>
            </form>

            <div className="flex gap-2 mb-6 flex-wrap">
              <Link to="/competences/design-web" className="px-4 py-2 bg-white rounded-full text-sm border hover:bg-teal-50">
                design web
              </Link>
              <Link to="/competences/php-laravel" className="px-4 py-2 bg-white rounded-full text-sm border hover:bg-teal-50">
                php laravel
              </Link>
              <Link to="/competences/seo" className="px-4 py-2 bg-white rounded-full text-sm border hover:bg-teal-50">
                SEO
              </Link>
            </div>

            <p className="text-gray-600 mb-8 text-lg">
              Un portail de services freelance connecte les entreprises avec des freelances.
            </p>
          </div>

          <div>
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800" 
              alt="Freelance"
              className="rounded-3xl shadow-2xl w-full"
            />
          </div>
        </div>
      </section>

      {/* Services Populaires */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold mb-12">SERVICES POPULAIRES</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, idx) => (
              <Link key={idx} to={service.link} className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition block">
                <div className="grid grid-cols-2 h-80">
                  <div className="p-8 flex flex-col justify-between">
                    <div>
                      <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                      <div className="flex flex-wrap gap-2">
                        {service.tags.map((tag, i) => (
                          <span key={i} className="px-3 py-1 bg-gray-100 rounded-full text-xs">{tag}</span>
                        ))}
                      </div>
                    </div>
                    <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center">
                      <ArrowRight size={20} />
                    </div>
                  </div>
                  <div className="bg-cover bg-center" style={{ backgroundImage: `url(${service.image})` }}></div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Témoignages */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold mb-12">TÉMOIGNAGES</h2>
          
          <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-3xl p-12">
            <div className="flex gap-4 mb-8">
              <button 
                onClick={() => setCurrentTestimonial(Math.max(0, currentTestimonial - 1))}
                className="w-12 h-12 border-2 border-gray-300 rounded-full flex items-center justify-center hover:bg-white transition"
              >
                <ChevronLeft size={20} />
              </button>
              <button 
                onClick={() => setCurrentTestimonial(Math.min(testimonials.length - 1, currentTestimonial + 1))}
                className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 transition"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            <div className="max-w-2xl">
              <p className="text-xl mb-6 italic">"{testimonials[currentTestimonial].text}"</p>
              <div>
                <div className="font-bold text-lg">{testimonials[currentTestimonial].author}</div>
                <div className="text-gray-600">{testimonials[currentTestimonial].role}</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;