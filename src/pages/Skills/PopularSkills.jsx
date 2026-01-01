// ========================================
// FICHIER: src/pages/Skills/PopularSkills.jsx
// ========================================
import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp } from 'lucide-react';

function PopularSkills() {
  const skills = [
    { name: "React", count: 1250, trend: "+15%" },
    { name: "Node.js", count: 980, trend: "+12%" },
    { name: "Python", count: 1450, trend: "+20%" },
    { name: "UI/UX Design", count: 850, trend: "+18%" },
    { name: "WordPress", count: 1120, trend: "+8%" },
    { name: "SEO", count: 670, trend: "+25%" },
    { name: "PHP Laravel", count: 540, trend: "+10%" },
    { name: "Design Web", count: 920, trend: "+14%" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-6xl font-bold mb-6">Compétences Populaires</h1>
          <p className="text-xl">Les compétences les plus recherchées du moment</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, idx) => (
              <Link
                key={idx}
                to={`/competences/${skill.name.toLowerCase().replace(' ', '-')}`}
                className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition group"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-2xl font-bold group-hover:text-indigo-600 transition">{skill.name}</h3>
                  <div className="flex items-center gap-1 text-green-600 text-sm font-semibold">
                    <TrendingUp size={16} />
                    {skill.trend}
                  </div>
                </div>
                <div className="text-gray-600">{skill.count} freelances</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default PopularSkills;