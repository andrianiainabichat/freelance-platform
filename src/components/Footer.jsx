// ========================================
// FICHIER: src/components/Footer.jsx
// ========================================
import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="bg-black text-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-6 group">
              <div className="w-8 h-8 bg-white rounded grid grid-cols-3 gap-0.5 p-1 group-hover:bg-gray-200 transition-colors">
                {[...Array(9)].map((_, i) => (
                  <div key={i} className="bg-black rounded-sm"></div>
                ))}
              </div>
              <span className="text-xl font-bold">CONNNECT</span>
            </Link>
            <p className="text-gray-400 text-sm">
              Libérez votre potentiel et connectez-vous<br />
              avec des opportunités sur notre plateforme<br />
              freelance.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-sm">PRODUIT</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/" className="hover:text-white transition-colors">Accueil</Link></li>
              <li><Link to="/a-propos" className="hover:text-white transition-colors">À Propos</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/tarifs" className="hover:text-white transition-colors">Tarifs</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-sm">SUPPORT</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/aide" className="hover:text-white transition-colors">Centre d'Aide</Link></li>
              <li><Link to="/securite" className="hover:text-white transition-colors">Confiance & Sécurité</Link></li>
              <li><Link to="/conditions" className="hover:text-white transition-colors">Conditions d'Utilisation</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-sm">RESSOURCES</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/blog" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link to="/guides" className="hover:text-white transition-colors">Guides</Link></li>
              <li><Link to="/calculateur-cout" className="hover:text-white transition-colors">Calculateur de Coût</Link></li>
              <li><Link to="/forum" className="hover:text-white transition-colors">Forum</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-sm">FREELANCE</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/devenir-freelance" className="hover:text-white transition-colors">Devenir Freelance</Link></li>
              <li><Link to="/categories" className="hover:text-white transition-colors">Catégories</Link></li>
              <li><Link to="/pays" className="hover:text-white transition-colors">Services par Pays</Link></li>
              <li><Link to="/freelances-top" className="hover:text-white transition-colors">Freelances Top</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-gray-400">
            © 2024 Connnect SAS. Tous droits réservés.
          </div>
          <div className="flex gap-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-all hover:scale-110">
              <span className="text-xl">f</span>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-all hover:scale-110">
              <span className="text-xl">in</span>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-all hover:scale-110">
              <span className="text-xl">𝕏</span>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-all hover:scale-110">
              <span className="text-xl">📷</span>
            </a>
          </div>
          <div className="flex gap-6 text-sm text-gray-400">
            <Link to="/equipe" className="hover:text-white transition-colors">Équipe</Link>
            <Link to="/confidentialite" className="hover:text-white transition-colors">Confidentialité</Link>
            <Link to="/plan-site" className="hover:text-white transition-colors">Plan du Site</Link>
            <Link to="/entreprise" className="hover:text-white transition-colors">Entreprise</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;