// ========================================
// FICHIER: src/pages/Sitemap.jsx
// ========================================
import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

function Sitemap() {
  const sections = [
    {
      title: "Principal",
      links: [
        { name: "Accueil", path: "/" },
        { name: "À Propos", path: "/a-propos" },
        { name: "Contact", path: "/contact" }
      ]
    },
    {
      title: "Pour Freelances",
      links: [
        { name: "Trouver des Projets", path: "/projets" },
        { name: "Devenir Freelance", path: "/devenir-freelance" },
        { name: "Tarifs", path: "/tarifs" }
      ]
    },
    {
      title: "Pour Clients",
      links: [
        { name: "Trouver des Freelances", path: "/freelances" },
        { name: "Services", path: "/services" },
        { name: "Solutions", path: "/solutions" }
      ]
    },
    {
      title: "Ressources",
      links: [
        { name: "Blog", path: "/blog" },
        { name: "Guides", path: "/guides" },
        { name: "Forum", path: "/forum" },
        { name: "Centre d'Aide", path: "/aide" }
      ]
    },
    {
      title: "Légal",
      links: [
        { name: "Confidentialité", path: "/confidentialite" },
        { name: "Conditions d'Utilisation", path: "/conditions" },
        { name: "Sécurité", path: "/securite" }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-gray-800 to-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-6xl font-bold mb-6">Plan du Site</h1>
          <p className="text-xl">Navigation complète de CONNNECT</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {sections.map((section, idx) => (
              <div key={idx} className="bg-white rounded-3xl p-8 shadow-lg">
                <h2 className="text-2xl font-bold mb-6">{section.title}</h2>
                <ul className="space-y-3">
                  {section.links.map((link, i) => (
                    <li key={i}>
                      <Link
                        to={link.path}
                        className="flex items-center gap-2 text-gray-700 hover:text-indigo-600 transition group"
                      >
                        <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Sitemap;