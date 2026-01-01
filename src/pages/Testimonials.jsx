// ========================================
// FICHIER: src/pages/Testimonials.jsx
// ========================================
import React from 'react';
import { Star, Quote } from 'lucide-react';

function Testimonials() {
  const testimonials = [
    {
      text: "CONNNECT a transformé ma carrière de freelance. J'ai trouvé des clients incroyables et des projets passionnants.",
      author: "Sophie Martin",
      role: "Designer UI/UX",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100"
    },
    {
      text: "La meilleure plateforme pour trouver des développeurs talentueux. Service client excellent!",
      author: "Jean Dupont",
      role: "CEO, TechStart",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100"
    },
    {
      text: "Interface intuitive et processus de paiement sécurisé. Je recommande à 100%!",
      author: "Marie Lambert",
      role: "Chef de Projet",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-pink-600 to-rose-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <Quote size={64} className="mx-auto mb-6" />
          <h1 className="text-6xl font-bold mb-6">Témoignages</h1>
          <p className="text-xl">Ce que nos utilisateurs disent de nous</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="bg-white rounded-3xl p-8 shadow-xl">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={20} fill="#FFA500" stroke="#FFA500" />
                  ))}
                </div>
                <p className="text-gray-700 text-lg mb-6 italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <img 
                    src={testimonial.avatar}
                    alt={testimonial.author}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-bold">{testimonial.author}</div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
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

export default Testimonials;