// ========================================
// FICHIER: src/pages/Countries.jsx
// ========================================
import React from 'react';
import { MapPin } from 'lucide-react';

function Countries() {
  const countries = [
    { name: "France", freelancers: 4560, flag: "🇫🇷" },
    { name: "Belgique", freelancers: 890, flag: "🇧🇪" },
    { name: "Suisse", freelancers: 1234, flag: "🇨🇭" },
    { name: "Canada", freelancers: 2340, flag: "🇨🇦" },
    { name: "Luxembourg", freelancers: 456, flag: "🇱🇺" },
    { name: "Maroc", freelancers: 678, flag: "🇲🇦" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-green-600 to-emerald-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <MapPin size={64} className="mx-auto mb-6" />
          <h1 className="text-6xl font-bold mb-6">Services par Pays</h1>
          <p className="text-xl">Trouvez des freelances dans votre région</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {countries.map((country, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition cursor-pointer"
              >
                <div className="text-center">
                  <div className="text-6xl mb-4">{country.flag}</div>
                  <h3 className="text-2xl font-bold mb-2">{country.name}</h3>
                  <p className="text-gray-600">{country.freelancers} freelances disponibles</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Countries;