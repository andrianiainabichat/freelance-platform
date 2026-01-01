// ========================================
// FICHIER: src/pages/Skills/PhpLaravel.jsx
// ========================================
import React from 'react';
import { Code } from 'lucide-react';

function PhpLaravel() {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-red-600 to-orange-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-4 mb-6">
            <Code size={48} />
            <h1 className="text-6xl font-bold">PHP Laravel</h1>
          </div>
          <p className="text-xl max-w-3xl">
            Développeurs PHP Laravel experts pour vos applications web robustes et évolutives.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-8">540 développeurs Laravel disponibles</h2>
          <p className="text-gray-700 text-lg mb-12">
            Laravel est le framework PHP le plus populaire pour créer des applications web modernes. Nos développeurs maîtrisent les meilleures pratiques du développement Laravel.
          </p>
        </div>
      </section>
    </div>
  );
}

export default PhpLaravel;
