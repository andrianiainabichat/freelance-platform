// ========================================
// FICHIER: src/pages/Forum.jsx
// ========================================
import React from 'react';
import { MessageSquare, ThumbsUp, Eye, Clock } from 'lucide-react';

function Forum() {
  const topics = [
    {
      title: "Comment négocier ses tarifs avec un client ?",
      author: "Sophie M.",
      category: "Business",
      replies: 23,
      views: 456,
      lastActivity: "Il y a 2h"
    },
    {
      title: "Meilleurs outils pour la gestion de projet freelance",
      author: "Pierre D.",
      category: "Outils",
      replies: 45,
      views: 892,
      lastActivity: "Il y a 5h"
    },
    {
      title: "Fiscalité freelance : ce qu'il faut savoir",
      author: "Marie L.",
      category: "Juridique",
      replies: 67,
      views: 1234,
      lastActivity: "Il y a 1j"
    }
  ];

  const categories = [
    { name: "Business", count: 234 },
    { name: "Technique", count: 456 },
    { name: "Design", count: 189 },
    { name: "Marketing", count: 123 },
    { name: "Juridique", count: 98 }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-orange-600 to-red-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-6xl font-bold mb-6">Forum Communautaire</h1>
          <p className="text-xl">Échangez avec d'autres freelances et partagez vos expériences</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="md:col-span-1">
              <div className="bg-white rounded-3xl p-6 shadow-lg mb-6">
                <h3 className="font-bold text-lg mb-4">Catégories</h3>
                <ul className="space-y-3">
                  {categories.map((cat, idx) => (
                    <li key={idx} className="flex items-center justify-between text-sm hover:text-orange-600 cursor-pointer transition">
                      <span>{cat.name}</span>
                      <span className="bg-gray-100 px-2 py-1 rounded-full text-xs">{cat.count}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button className="w-full bg-orange-600 text-white py-3 rounded-xl hover:bg-orange-700 transition font-semibold">
                Nouveau sujet
              </button>
            </div>

            {/* Topics List */}
            <div className="md:col-span-3">
              <div className="space-y-4">
                {topics.map((topic, idx) => (
                  <div key={idx} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <span className="text-sm text-orange-600 font-semibold">{topic.category}</span>
                        <h3 className="text-xl font-bold mt-1 mb-2 hover:text-orange-600 cursor-pointer transition">
                          {topic.title}
                        </h3>
                        <p className="text-sm text-gray-600">Par {topic.author}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-6 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <MessageSquare size={16} />
                        <span>{topic.replies} réponses</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Eye size={16} />
                        <span>{topic.views} vues</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock size={16} />
                        <span>{topic.lastActivity}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Forum;