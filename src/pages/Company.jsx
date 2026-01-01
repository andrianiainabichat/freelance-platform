// ========================================
// FICHIER: src/pages/Company.jsx
// ========================================
import React from 'react';
import { Building, Calendar, Users, Award } from 'lucide-react';

function Company() {
  const milestones = [
    { year: "2020", event: "Création de CONNNECT" },
    { year: "2021", event: "10 000 freelances inscrits" },
    { year: "2022", event: "Expansion en Europe" },
    { year: "2023", event: "50 000 projets réalisés" },
    { year: "2024", event: "Prix de la meilleure plateforme freelance" }
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-gray-800 to-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <Building size={64} className="mb-6" />
          <h1 className="text-6xl font-bold mb-6">L'Entreprise</h1>
          <p className="text-xl max-w-3xl">
            CONNNECT révolutionne le monde du freelancing depuis 2020
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-4xl font-bold mb-6">Notre Histoire</h2>
              <p className="text-gray-700 text-lg mb-4">
                Fondée en 2020, CONNNECT est née de la vision de créer un écosystème où les talents et les opportunités se rencontrent naturellement.
              </p>
              <p className="text-gray-700 text-lg">
                Aujourd'hui, nous sommes fiers de connecter des milliers de freelances avec des entreprises du monde entier, facilitant des collaborations qui créent de la valeur pour tous.
              </p>
            </div>
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800"
              alt="Office"
              className="rounded-3xl shadow-2xl"
            />
          </div>

          <div className="bg-gray-50 rounded-3xl p-12">
            <h2 className="text-4xl font-bold mb-12 text-center">Notre Parcours</h2>
            <div className="space-y-6">
              {milestones.map((milestone, idx) => (
                <div key={idx} className="flex items-center gap-6">
                  <div className="w-24 h-24 bg-gradient-to-br from-indigo-600 to-purple-600 text-white rounded-full flex items-center justify-center flex-shrink-0">
                    <div className="text-center">
                      <Calendar size={20} className="mx-auto mb-1" />
                      <div className="font-bold">{milestone.year}</div>
                    </div>
                  </div>
                  <div className="flex-1 bg-white rounded-2xl p-6 shadow-lg">
                    <p className="text-lg font-semibold">{milestone.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Company;
