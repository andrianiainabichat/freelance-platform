// ========================================
// FICHIER: src/pages/Search.jsx
// ========================================
import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search as SearchIcon } from 'lucide-react';

function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const results = [
    {
      type: 'freelance',
      name: 'Sophie Martin',
      title: 'Designer UI/UX',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
      link: '/freelances/1'
    },
    {
      type: 'service',
      name: 'Développement Web',
      description: 'Services de développement web professionnel',
      link: '/services/developpement-web'
    },
    {
      type: 'skill',
      name: 'React',
      description: 'Développeurs React disponibles',
      link: '/competences/react'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-4xl font-bold mb-4">Résultats pour "{query}"</h1>
        <p className="text-gray-600 mb-8">{results.length} résultats trouvés</p>

        <div className="space-y-4">
          {results.map((result, idx) => (
            <Link
              key={idx}
              to={result.link}
              className="block bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition"
            >
              <div className="flex items-center gap-4">
                {result.image && (
                  <img src={result.image} alt={result.name} className="w-16 h-16 rounded-full object-cover" />
                )}
                <div>
                  <div className="text-xs text-gray-500 uppercase mb-1">{result.type}</div>
                  <h3 className="font-bold text-xl">{result.name}</h3>
                  <p className="text-gray-600">{result.title || result.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Search;