// ========================================
// FICHIER: src/pages/Projects.jsx
// ========================================
import React from 'react';
import { Briefcase, Clock, DollarSign, MapPin } from 'lucide-react';

function Projects() {
  const projects = [
    {
      id: 1,
      title: "Développement d'une application mobile e-commerce",
      company: "TechStore SAS",
      budget: "5000-8000€",
      duration: "3 mois",
      location: "Remote",
      description: "Nous recherchons un développeur expérimenté pour créer une application mobile e-commerce complète avec React Native.",
      skills: ["React Native", "Node.js", "MongoDB", "Stripe"],
      postedDate: "Il y a 2 jours",
      proposals: 12,
      category: "Développement"
    },
    {
      id: 2,
      title: "Refonte complète d'un site web corporate",
      company: "Innovation Group",
      budget: "3000-5000€",
      duration: "2 mois",
      location: "Paris, France",
      description: "Refonte graphique et technique d'un site vitrine avec intégration CMS.",
      skills: ["UI/UX Design", "WordPress", "PHP", "CSS"],
      postedDate: "Il y a 5 jours",
      proposals: 23,
      category: "Design"
    },
    {
      id: 3,
      title: "Création de vidéos explicatives animées",
      company: "EduTech Solutions",
      budget: "2000-3000€",
      duration: "1 mois",
      location: "Remote",
      description: "Besoin de 5 vidéos explicatives animées pour nos formations en ligne.",
      skills: ["After Effects", "Animation 2D", "Motion Design"],
      postedDate: "Il y a 1 semaine",
      proposals: 18,
      category: "Vidéo"
    },
    {
      id: 4,
      title: "Campagne SEO et content marketing",
      company: "Digital Growth",
      budget: "1500-2500€",
      duration: "6 mois",
      location: "Remote",
      description: "Recherche expert SEO pour améliorer notre visibilité et créer du contenu optimisé.",
      skills: ["SEO", "Content Marketing", "Google Analytics", "Rédaction"],
      postedDate: "Il y a 3 jours",
      proposals: 31,
      category: "Marketing"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-5xl font-bold mb-6">Trouvez Votre Prochain Projet</h1>
          <p className="text-xl opacity-90">
            Des centaines de projets disponibles chaque jour
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="space-y-6">
            {projects.map((project) => (
              <div key={project.id} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="text-2xl font-bold">{project.title}</h2>
                      <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold">
                        {project.category}
                      </span>
                    </div>
                    <p className="text-gray-600">{project.company}</p>
                  </div>
                  <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold whitespace-nowrap">
                    {project.postedDate}
                  </span>
                </div>

                <p className="text-gray-700 mb-6">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.skills.map((skill, idx) => (
                    <span key={idx} className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    <DollarSign size={20} className="text-gray-400" />
                    <div>
                      <div className="text-xs text-gray-500">Budget</div>
                      <div className="font-semibold">{project.budget}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={20} className="text-gray-400" />
                    <div>
                      <div className="text-xs text-gray-500">Durée</div>
                      <div className="font-semibold">{project.duration}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={20} className="text-gray-400" />
                    <div>
                      <div className="text-xs text-gray-500">Localisation</div>
                      <div className="font-semibold">{project.location}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Briefcase size={20} className="text-gray-400" />
                    <div>
                      <div className="text-xs text-gray-500">Propositions</div>
                      <div className="font-semibold">{project.proposals}</div>
                    </div>
                  </div>
                </div>

                <button className="w-full md:w-auto px-8 py-3 bg-black text-white rounded-xl hover:bg-gray-800 transition font-semibold">
                  Postuler maintenant
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Projects;