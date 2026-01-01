// ========================================
// FICHIER: src/pages/Team.jsx
// ========================================
import React from 'react';
import { Linkedin, Mail } from 'lucide-react';

function Team() {
  const team = [
    {
      name: "Pierre Durand",
      role: "CEO & Fondateur",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
      bio: "Entrepreneur passionné avec 15 ans d'expérience dans la tech"
    },
    {
      name: "Marie Lambert",
      role: "CTO",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
      bio: "Experte en architecture logicielle et innovation"
    },
    {
      name: "Thomas Bernard",
      role: "Head of Operations",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
      bio: "Spécialiste en optimisation de processus"
    },
    {
      name: "Sophie Petit",
      role: "Head of Design",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
      bio: "Designer award-winning avec une vision créative unique"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-6xl font-bold mb-6">Notre Équipe</h1>
          <p className="text-xl">Des passionnés qui construisent l'avenir du freelancing</p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {team.map((member, idx) => (
              <div key={idx} className="bg-gray-50 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-80 object-cover"
                />
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-1">{member.name}</h3>
                  <p className="text-indigo-600 font-semibold mb-4">{member.role}</p>
                  <p className="text-gray-700 mb-6">{member.bio}</p>
                  <div className="flex gap-4">
                    <a href="#" className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center hover:bg-indigo-200 transition">
                      <Linkedin size={20} className="text-indigo-600" />
                    </a>
                    <a href="#" className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center hover:bg-indigo-200 transition">
                      <Mail size={20} className="text-indigo-600" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Team;