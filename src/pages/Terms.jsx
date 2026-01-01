// ========================================
// FICHIER: src/pages/Terms.jsx
// ========================================
import React from 'react';
import { FileText } from 'lucide-react';

function Terms() {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-blue-800 to-indigo-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <FileText size={64} className="mb-6" />
          <h1 className="text-6xl font-bold mb-6">Conditions d'Utilisation</h1>
          <p className="text-xl">Dernière mise à jour : 27 Décembre 2024</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-3xl font-bold mb-4">1. Acceptation des Conditions</h2>
            <p className="text-gray-700 mb-6">
              En utilisant CONNNECT, vous acceptez d'être lié par ces conditions d'utilisation. Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser notre plateforme.
            </p>

            <h2 className="text-3xl font-bold mb-4 mt-12">2. Services Fournis</h2>
            <p className="text-gray-700 mb-6">
              CONNNECT fournit une plateforme en ligne permettant aux freelances et aux clients de se connecter pour des projets professionnels.
            </p>

            <h2 className="text-3xl font-bold mb-4 mt-12">3. Responsabilités des Utilisateurs</h2>
            <p className="text-gray-700 mb-4">Les utilisateurs s'engagent à :</p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
              <li>Fournir des informations exactes et à jour</li>
              <li>Respecter les lois applicables</li>
              <li>Ne pas utiliser la plateforme à des fins illégales</li>
              <li>Maintenir la confidentialité de leur compte</li>
            </ul>

            <h2 className="text-3xl font-bold mb-4 mt-12">4. Paiements et Frais</h2>
            <p className="text-gray-700 mb-6">
              CONNNECT facture des frais de service sur les transactions effectuées via la plateforme. Les tarifs sont disponibles sur notre page Tarifs.
            </p>

            <h2 className="text-3xl font-bold mb-4 mt-12">5. Propriété Intellectuelle</h2>
            <p className="text-gray-700 mb-6">
              Tous les contenus de la plateforme sont protégés par des droits d'auteur et autres droits de propriété intellectuelle.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Terms;
