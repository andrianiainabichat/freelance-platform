/* ========================================
   FICHIER JAVASCRIPT: src/utils/routes.js
   ======================================== */
   export const ROUTES = {
    // Main routes
    HOME: '/',
    FREELANCES: '/freelances',
    PROJECTS: '/projets',
    ABOUT: '/a-propos',
    SOLUTIONS: '/solutions',
    
    // Auth routes
    LOGIN: '/connexion',
    REGISTER: '/inscription',
    
    // Search
    SEARCH: '/recherche',
    
    // Services
    SERVICES: '/services',
    SERVICE_3D: '/services/artiste-3d',
    SERVICE_VIDEO: '/services/video-explicative',
    SERVICE_DESIGN: '/services/design-graphique',
    SERVICE_MARKETING: '/services/marketing-digital',
    
    // Skills
    SKILLS: '/competences',
    SKILL_POPULAR: '/competences/populaires',
    SKILL_WEB_DESIGN: '/competences/design-web',
    SKILL_PHP: '/competences/php-laravel',
    SKILL_SEO: '/competences/seo',
    SKILL_WORDPRESS: '/competences/wordpress',
    
    // Profile
    FREELANCER_PROFILE: '/freelances/:id',
    
    // Resources
    BLOG: '/blog',
    GUIDES: '/guides',
    FORUM: '/forum',
    HELP: '/aide',
    CALCULATOR: '/calculateur-cout',
    
    // Other
    CATEGORIES: '/categories',
    COUNTRIES: '/pays',
    TOP_FREELANCERS: '/freelances-top',
    BECOME_FREELANCER: '/devenir-freelance',
    COMMUNITY: '/communaute',
    COLLABORATION: '/collaboration',
    SUPPORT: '/support',
    SECURITY: '/securite',
    TESTIMONIALS: '/temoignages',
    SEARCH_FREELANCERS: '/recherche-freelances',
    PRICING: '/tarifs',
    
    // Legal
    PRIVACY: '/confidentialite',
    TERMS: '/conditions',
    SITEMAP: '/plan-site',
    TEAM: '/equipe',
    COMPANY: '/entreprise',
    CONTACT: '/contact'
  };
  
  export const getFreelancerProfileRoute = (id) => `/freelances/${id}`;
  export const getServiceRoute = (slug) => `/services/${slug}`;
  export const getSkillRoute = (slug) => `/competences/${slug}`;
  export const getCategoryRoute = (slug) => `/categories/${slug}`;
  