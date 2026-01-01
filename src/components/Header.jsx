// ========================================
// FICHIER: src/components/Header.jsx
// ========================================
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-effect shadow-sm">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-black rounded grid grid-cols-3 gap-0.5 p-1 group-hover:bg-gray-800 transition-colors">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="bg-white rounded-sm"></div>
            ))}
          </div>
          <span className="text-xl font-bold">CONNNECT</span>
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link to="/freelances" className="hover:text-teal-600 transition-colors">
            Trouver des Freelances
          </Link>
          <Link to="/projets" className="hover:text-teal-600 transition-colors">
            Trouver des Projets
          </Link>
          <Link to="/a-propos" className="hover:text-teal-600 transition-colors">
            À Propos
          </Link>
          <Link to="/solutions" className="hover:text-teal-600 transition-colors">
            Solutions
          </Link>
        </div>

        {/* Desktop Auth Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link 
            to="/connexion"
            className="px-5 py-2 border border-gray-300 rounded-full hover:bg-gray-50 transition-all text-sm font-medium"
          >
            Connexion
          </Link>
          <Link 
            to="/inscription"
            className="btn-primary px-5 py-2 bg-black text-white rounded-full hover:bg-gray-800 transition-all text-sm font-medium"
          >
            Nous Rejoindre
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="flex flex-col p-6 space-y-4">
            <Link to="/freelances" className="text-lg hover:text-teal-600 transition-colors" onClick={() => setIsMenuOpen(false)}>
              Trouver des Freelances
            </Link>
            <Link to="/projets" className="text-lg hover:text-teal-600 transition-colors" onClick={() => setIsMenuOpen(false)}>
              Trouver des Projets
            </Link>
            <Link to="/a-propos" className="text-lg hover:text-teal-600 transition-colors" onClick={() => setIsMenuOpen(false)}>
              À Propos
            </Link>
            <Link to="/solutions" className="text-lg hover:text-teal-600 transition-colors" onClick={() => setIsMenuOpen(false)}>
              Solutions
            </Link>
            <div className="flex flex-col gap-3 pt-4 border-t">
              <Link 
                to="/connexion"
                className="px-5 py-2 border border-gray-300 rounded-full hover:bg-gray-50 transition-all text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Connexion
              </Link>
              <Link 
                to="/inscription"
                className="px-5 py-2 bg-black text-white rounded-full hover:bg-gray-800 transition-all text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Nous Rejoindre
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
