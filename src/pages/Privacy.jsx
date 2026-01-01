// ========================================
// FICHIER: src/pages/Privacy.jsx
// ========================================
import React from 'react';
import { Shield } from 'lucide-react';

function Privacy() {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-gray-800 to-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <Shield size={64} className="mb-6" />
          <h1 className="text-6xl font-bold mb-6">Politique de Confidentialité</h1>
          <p className="text-xl">Dernière mise à jour : 27 Décembre 2024</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-3xl font-bold mb-4">1. Introduction</h2>
            <p className="text-gray-700 mb-6">
              CONNNECT SAS ("nous", "notre", "nos") s'engage à protéger la confidentialité de vos données personnelles. Cette politique explique comment nous collectons, utilisons et protégeons vos informations.
            </p>

            <h2 className="text-3xl font-bold mb-4 mt-12">2. Données Collectées</h2>
            <p className="text-gray-700 mb-4">Nous collectons les types de données suivants :</p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
              <li>Informations d'identification (nom, email, téléphone)</li>
              <li>Données de profil professionnel</li>
              <li>Informations de paiement</li>
              <li>Données d'utilisation de la plateforme</li>
            </ul>

            <h2 className="text-3xl font-bold mb-4 mt-12">3. Utilisation des Données</h2>
            <p className="text-gray-700 mb-6">
              Vos données sont utilisées pour fournir et améliorer nos services, faciliter les transactions, et communiquer avec vous concernant votre compte.
            </p>

            <h2 className="text-3xl font-bold mb-4 mt-12">4. Protection des Données</h2>
            <p className="text-gray-700 mb-6">
              Nous utilisons des mesures de sécurité techniques et organisationnelles appropriées pour protéger vos données contre tout accès non autorisé, modification, divulgation ou destruction.
            </p>

            <h2 className="text-3xl font-bold mb-4 mt-12">5. Vos Droits</h2>
            <p className="text-gray-700 mb-4">Conformément au RGPD, vous avez le droit de :</p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
              <li>Accéder à vos données personnelles</li>
              <li>Rectifier vos données inexactes</li>
              <li>Supprimer vos données</li>
              <li>Vous opposer au traitement de vos données</li>
              <li>Demander la portabilité de vos données</li>
            </ul>

            <h2 className="text-3xl font-bold mb-4 mt-12">6. Contact</h2>
            <p className="text-gray-700 mb-6">
              Pour toute question concernant cette politique, contactez-nous à privacy@connnect.fr
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Privacy;