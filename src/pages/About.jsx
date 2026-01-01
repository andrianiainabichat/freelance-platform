// ========================================
// FICHIER: src/pages/About.jsx
// ========================================
import React from 'react';
import { Users, Target, Award, TrendingUp } from 'lucide-react';

function About() {
  const stats = [
    { icon: Users, label: "Freelances actifs", value: "10,000+" },
    { icon: Target, label: "Projets réalisés", value: "50,000+" },
    { icon: Award, label: "Taux de satisfaction", value: "98%" },
    { icon: TrendingUp, label: "Croissance annuelle", value: "+150%" }
  ];

  const team = [
    {
      name: "Pierre Durand",
      role: "CEO & Fondateur",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300"
    },
    {
      name: "Marie Lambert",
      role: "CTO",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300"
    },
    {
      name: "Thomas Bernard",
      role: "Head of Operations",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-teal-600 to-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-6xl font-bold mb-6">À Propos de CONNNECT</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Nous connectons les meilleurs freelances avec les projets qui correspondent à leurs compétences depuis 2020.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon size={32} className="text-teal-600" />
                </div>
                <div className="text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Notre Mission</h2>
              <p className="text-gray-700 mb-4 text-lg leading-relaxed">
                Chez CONNNECT, nous croyons que chaque projet mérite les meilleurs talents. Notre plateforme a été conçue pour faciliter la rencontre entre entreprises et freelances qualifiés.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                Nous nous engageons à créer un écosystème transparent, sécurisé et efficace où la collaboration prospère naturellement.
              </p>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800" 
                alt="Team collaboration"
                className="rounded-3xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">Notre Équipe</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                <p className="text-gray-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
