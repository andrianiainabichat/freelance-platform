// ========================================
// FICHIER: src/pages/Blog.jsx
// ========================================
import React from 'react';
import { Calendar, User, ArrowRight } from 'lucide-react';

function Blog() {
  const posts = [
    {
      title: "10 Conseils pour Réussir en tant que Freelance",
      excerpt: "Découvrez les meilleures pratiques pour développer votre activité freelance et attirer plus de clients.",
      image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800",
      author: "Marie Dupont",
      date: "15 Déc 2024",
      category: "Carrière"
    },
    {
      title: "Les Tendances du Design Web en 2024",
      excerpt: "Explorez les dernières tendances qui vont façonner le design web dans les mois à venir.",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800",
      author: "Pierre Martin",
      date: "12 Déc 2024",
      category: "Design"
    },
    {
      title: "Comment Fixer vos Tarifs Freelance",
      excerpt: "Guide complet pour déterminer vos tarifs et les négocier avec vos clients.",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800",
      author: "Sophie Bernard",
      date: "8 Déc 2024",
      category: "Business"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-purple-600 to-pink-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-6xl font-bold mb-6">Notre Blog</h1>
          <p className="text-xl">Conseils, astuces et actualités pour freelances</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {posts.map((post, idx) => (
              <article key={idx} className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition group">
                <div className="h-64 overflow-hidden">
                  <img 
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <span className="text-sm text-purple-600 font-semibold">{post.category}</span>
                  <h2 className="text-2xl font-bold mt-2 mb-3 group-hover:text-purple-600 transition">{post.title}</h2>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-2">
                      <User size={16} />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar size={16} />
                      <span>{post.date}</span>
                    </div>
                  </div>
                  <button className="flex items-center gap-2 text-purple-600 font-semibold group-hover:gap-4 transition-all">
                    Lire la suite
                    <ArrowRight size={20} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Blog;
