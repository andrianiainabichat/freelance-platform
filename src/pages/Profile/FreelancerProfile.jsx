// ========================================
// FICHIER: src/pages/Profile/FreelancerProfile.jsx
// ========================================
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Star, MapPin, Clock, Award, Briefcase, MessageCircle, Heart } from 'lucide-react';

function FreelancerProfile() {
  const { id } = useParams(); // id est maintenant utilisé dans le return
  const [activeTab, setActiveTab] = useState('about');

  const freelancer = {
    name: "Sophie Martin",
    title: "Designer UI/UX Senior",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    rating: 4.9,
    reviews: 127,
    hourlyRate: 45,
    location: "Paris, France",
    joinedDate: "Janvier 2022",
    completedProjects: 89,
    responseTime: "2h",
    description: "Designer UI/UX passionnée avec plus de 6 ans d'expérience dans la création d'interfaces utilisateur exceptionnelles. Spécialisée dans le design d'applications mobiles et web modernes.",
    skills: ["Figma", "Adobe XD", "UI Design", "UX Research", "Prototyping", "Design System", "Wireframing", "User Testing"],
    languages: [
      { name: "Français", level: "Natif" },
      { name: "Anglais", level: "Courant" },
      { name: "Espagnol", level: "Intermédiaire" }
    ],
    portfolio: [
      {
        title: "Application E-commerce Mobile",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400",
        category: "Mobile App"
      },
      {
        title: "Dashboard Analytics",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400",
        category: "Web Design"
      },
      {
        title: "Site Web Corporate",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400",
        category: "Website"
      }
    ],
    reviews: [
      {
        author: "Jean Dupont",
        rating: 5,
        date: "Il y a 1 semaine",
        comment: "Excellent travail ! Sophie a dépassé mes attentes. Communication claire et livraison dans les délais."
      },
      {
        author: "Marie Bernard",
        rating: 5,
        date: "Il y a 2 semaines",
        comment: "Designer très talentueuse. Je recommande vivement pour tout projet UI/UX."
      }
    ]
  };

  // Ajout : Utilisez l'ID pour des données dynamiques (optionnel)
  console.log("ID du freelance:", id); // Pour éviter le warning "unused variable"

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Petite indication de l'ID dans le header (optionnel) */}
      <div className="bg-gray-100 text-center text-sm text-gray-600 py-1">
        Profil du freelance #{id || "1"}
      </div>
      
      {/* Header Profile */}
      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Avatar & Basic Info */}
            <div className="flex-shrink-0">
              <img 
                src={freelancer.avatar} 
                alt={freelancer.name}
                className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-xl"
              />
            </div>

            {/* Main Info */}
            <div className="flex-1">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-4xl font-bold mb-2">{freelancer.name}</h1>
                  <p className="text-xl text-gray-600 mb-3">{freelancer.title}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-1">
                      <MapPin size={16} />
                      <span>{freelancer.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={16} />
                      <span>Répond en {freelancer.responseTime}</span>
                    </div>
                  </div>
                </div>
                <button className="p-3 border-2 border-gray-300 rounded-full hover:bg-gray-50 transition">
                  <Heart size={24} />
                </button>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <Star size={20} fill="#FFA500" stroke="#FFA500" />
                  <span className="font-bold text-lg">{freelancer.rating}</span>
                  <span className="text-gray-600">({freelancer.reviews} avis)</span>
                </div>
                <div className="h-6 w-px bg-gray-300"></div>
                <div className="flex items-center gap-2">
                  <Briefcase size={20} className="text-gray-600" />
                  <span className="font-semibold">{freelancer.completedProjects}</span>
                  <span className="text-gray-600">projets réalisés</span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex gap-4">
                <button className="px-8 py-3 bg-black text-white rounded-xl hover:bg-gray-800 transition font-semibold flex items-center gap-2">
                  <MessageCircle size={20} />
                  Contacter
                </button>
                <button className="px-8 py-3 border-2 border-black rounded-xl hover:bg-gray-50 transition font-semibold">
                  Voir le portfolio
                </button>
              </div>
            </div>

            {/* Pricing Card */}
            <div className="bg-teal-50 rounded-3xl p-6 w-full md:w-64">
              <div className="text-center mb-4">
                <div className="text-4xl font-bold mb-1">{freelancer.hourlyRate}€</div>
                <div className="text-gray-600">par heure</div>
              </div>
              <button className="w-full bg-teal-600 text-white py-3 rounded-xl hover:bg-teal-700 transition font-semibold">
                Embaucher
              </button>
              <div className="mt-4 text-sm text-gray-600 text-center">
                <Award className="inline mr-1" size={16} />
                Membre depuis {freelancer.joinedDate}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="bg-white border-b sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-8">
            {['about', 'portfolio', 'reviews'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 border-b-2 transition capitalize ${
                  activeTab === tab
                    ? 'border-black font-semibold'
                    : 'border-transparent text-gray-600 hover:text-black'
                }`}
              >
                {tab === 'about' ? 'À propos' : tab === 'portfolio' ? 'Portfolio' : 'Avis'}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="md:col-span-2">
              {activeTab === 'about' && (
                <div className="space-y-8">
                  <div className="bg-white rounded-3xl p-8 shadow-lg">
                    <h2 className="text-2xl font-bold mb-4">Description</h2>
                    <p className="text-gray-700 leading-relaxed">{freelancer.description}</p>
                  </div>

                  <div className="bg-white rounded-3xl p-8 shadow-lg">
                    <h2 className="text-2xl font-bold mb-4">Compétences</h2>
                    <div className="flex flex-wrap gap-3">
                      {freelancer.skills.map((skill, idx) => (
                        <span key={idx} className="px-4 py-2 bg-teal-100 text-teal-700 rounded-full font-medium">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-3xl p-8 shadow-lg">
                    <h2 className="text-2xl font-bold mb-4">Langues</h2>
                    <div className="space-y-3">
                      {freelancer.languages.map((lang, idx) => (
                        <div key={idx} className="flex justify-between items-center">
                          <span className="font-semibold">{lang.name}</span>
                          <span className="text-gray-600">{lang.level}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'portfolio' && (
                <div className="grid md:grid-cols-2 gap-6">
                  {freelancer.portfolio.map((item, idx) => (
                    <div key={idx} className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition">
                      <img src={item.image} alt={item.title} className="w-full h-64 object-cover" />
                      <div className="p-6">
                        <span className="text-sm text-teal-600 font-semibold">{item.category}</span>
                        <h3 className="text-xl font-bold mt-2">{item.title}</h3>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="space-y-6">
                  {freelancer.reviews.map((review, idx) => (
                    <div key={idx} className="bg-white rounded-3xl p-8 shadow-lg">
                      <div className="flex items-center gap-4 mb-4">
                        <img 
                          src={`https://images.unsplash.com/photo-${1472099645785 + idx}?w=100`}
                          alt={review.author}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div>
                          <h4 className="font-bold">{review.author}</h4>
                          <div className="flex items-center gap-2">
                            <div className="flex">
                              {[...Array(review.rating)].map((_, i) => (
                                <Star key={i} size={14} fill="#FFA500" stroke="#FFA500" />
                              ))}
                            </div>
                            <span className="text-sm text-gray-500">{review.date}</span>
                          </div>
                        </div>
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="bg-white rounded-3xl p-6 shadow-lg">
                <h3 className="font-bold text-lg mb-4">Freelances similaires</h3>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center gap-3">
                      <img 
                        src={`https://images.unsplash.com/photo-${1438761681033 + i}?w=100`}
                        alt="Freelance"
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <div className="font-semibold text-sm">Designer #{i}</div>
                        <div className="text-xs text-gray-500">UI/UX Designer</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default FreelancerProfile;