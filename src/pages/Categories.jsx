// ========================================
// FICHIER: src/pages/Categories.jsx
// ========================================
import React from 'react';
import { Link } from 'react-router-dom';
import { Code, Palette, TrendingUp, Video, FileText, Megaphone } from 'lucide-react';

function Categories() {
  const categories = [
    {
      icon: Code,
      name: "Développement",
      count: 2450,
      subcategories: ["Web", "Mobile", "Backend", "Frontend"],
      color: "blue"
    },
    {
      icon: Palette,
      name: "Design",
      count: 1890,
      subcategories: ["UI/UX", "Graphique", "3D", "Illustration"],
      color: "pink"
    },
    {
      icon: TrendingUp,
      name: "Marketing",
      count: 1234,
      subcategories: ["SEO", "Social Media", "Email", "Analytics"],
      color: "green"
    },
    {
      icon: Video,
      name: "Vidéo & Animation",
      count: 876,
      subcategories: ["Montage", "Animation", "Motion Design", "3D"],
      color: "purple"
    },
    {
      icon: FileText,
      name: "Rédaction",
      count: 1567,
      subcategories: ["Contenu", "Copywriting", "Traduction", "Technique"],
      color: "orange"
    },
    {
      icon: Megaphone,
      name: "Communication",
      count: 543,
      subcategories: ["Relations publiques", "Community", "Brand", "Event"],
      color: "teal"
    }
  ];

  const colorClasses = {
    blue: "from-blue-600 to-cyan-600",
    pink: "from-pink-600 to-rose-600",
    green: "from-green-600 to-teal-600",
    purple: "from-purple-600 to-pink-600",
    orange: "from-orange-600 to-red-600",
    teal: "from-teal-600 to-blue-600"
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-6xl font-bold mb-6">Toutes les Catégories</h1>
          <p className="text-xl">Explorez nos services par catégorie</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category, idx) => (
              <Link
                key={idx}
                to={`/categories/${category.name.toLowerCase()}`}
                className="group"
              >
                <div className={`bg-gradient-to-br ${colorClasses[category.color]} text-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition hover:-translate-y-2`}>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                      <category.icon size={32} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">{category.name}</h3>
                      <p className="text-white/80">{category.count} freelances</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.subcategories.map((sub, i) => (
                      <span key={i} className="px-3 py-1 bg-white/20 rounded-full text-sm">
                        {sub}
                      </span>
                    ))}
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

export default Categories;