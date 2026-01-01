// ========================================
// FICHIER: src/App.jsx - VERSION FINALE COMPLÈTE
// ========================================
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';

// Pages principales
import Home from './pages/Home';
import Freelances from './pages/Freelances';
import Projects from './pages/Projects';
import About from './pages/About';
import Solutions from './pages/Solutions';
import Login from './pages/Login';
import Register from './pages/Register';
import Search from './pages/Search';

// Pages Services
import Artiste3D from './pages/Services/Artiste3D';
import VideoExplicative from './pages/Services/VideoExplicative';
import DesignGraphique from './pages/Services/DesignGraphique';
import MarketingDigital from './pages/Services/MarketingDigital';
import DeveloppementWeb from './pages/Services/DeveloppementWeb';
import Redaction from './pages/Services/Redaction';
import AllServices from './pages/Services/AllServices';

// Pages Compétences
import PopularSkills from './pages/Skills/PopularSkills';
import WebDesign from './pages/Skills/WebDesign';
import PhpLaravel from './pages/Skills/PhpLaravel';
import SEO from './pages/Skills/SEO';
import WordPress from './pages/Skills/WordPress';

// Pages Profil
import FreelancerProfile from './pages/Profile/FreelancerProfile';

// Autres pages
import Community from './pages/Community';
import BecomeFreelancer from './pages/BecomeFreelancer';
import Collaboration from './pages/Collaboration';
import Support from './pages/Support';
import Security from './pages/Security';
import Testimonials from './pages/Testimonials';
import SearchFreelancers from './pages/SearchFreelancers';
import Help from './pages/Help';
import Terms from './pages/Terms';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import Guides from './pages/Guides';
import CostCalculator from './pages/CostCalculator';
import Forum from './pages/Forum';
import Categories from './pages/Categories';
import Countries from './pages/Countries';
import TopFreelancers from './pages/TopFreelancers';
import Team from './pages/Team';
import Privacy from './pages/Privacy';
import Sitemap from './pages/Sitemap';
import Company from './pages/Company';
import Pricing from './pages/Pricing';

import './styles/App.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Header />
        <main className="pt-20">
          <Routes>
            {/* Routes principales */}
            <Route path="/" element={<Home />} />
            <Route path="/freelances" element={<Freelances />} />
            <Route path="/projets" element={<Projects />} />
            <Route path="/a-propos" element={<About />} />
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/connexion" element={<Login />} />
            <Route path="/inscription" element={<Register />} />
            <Route path="/recherche" element={<Search />} />

            {/* Routes Services */}
            <Route path="/services/artiste-3d" element={<Artiste3D />} />
            <Route path="/services/video-explicative" element={<VideoExplicative />} />
            <Route path="/services/design-graphique" element={<DesignGraphique />} />
            <Route path="/services/marketing-digital" element={<MarketingDigital />} />
            <Route path="/services/developpement-web" element={<DeveloppementWeb />} />
            <Route path="/services/redaction" element={<Redaction />} />
            <Route path="/services" element={<AllServices />} />

            {/* Routes Compétences */}
            <Route path="/competences/populaires" element={<PopularSkills />} />
            <Route path="/competences/design-web" element={<WebDesign />} />
            <Route path="/competences/php-laravel" element={<PhpLaravel />} />
            <Route path="/competences/seo" element={<SEO />} />
            <Route path="/competences/wordpress" element={<WordPress />} />

            {/* Routes Profil */}
            <Route path="/freelances/:id" element={<FreelancerProfile />} />

            {/* Autres routes */}
            <Route path="/communaute" element={<Community />} />
            <Route path="/devenir-freelance" element={<BecomeFreelancer />} />
            <Route path="/collaboration" element={<Collaboration />} />
            <Route path="/support" element={<Support />} />
            <Route path="/securite" element={<Security />} />
            <Route path="/temoignages" element={<Testimonials />} />
            <Route path="/recherche-freelances" element={<SearchFreelancers />} />
            <Route path="/aide" element={<Help />} />
            <Route path="/conditions" element={<Terms />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/guides" element={<Guides />} />
            <Route path="/calculateur-cout" element={<CostCalculator />} />
            <Route path="/forum" element={<Forum />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/pays" element={<Countries />} />
            <Route path="/freelances-top" element={<TopFreelancers />} />
            <Route path="/equipe" element={<Team />} />
            <Route path="/confidentialite" element={<Privacy />} />
            <Route path="/plan-site" element={<Sitemap />} />
            <Route path="/entreprise" element={<Company />} />
            <Route path="/tarifs" element={<Pricing />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;