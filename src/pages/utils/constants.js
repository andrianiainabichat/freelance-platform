/* ========================================
   FICHIER JAVASCRIPT: src/utils/constants.js
   ======================================== */
   export const SITE_NAME = 'CONNNECT';
   export const SITE_TAGLINE = 'La plateforme qui connecte les talents avec les opportunités';
   
   export const CONTACT_EMAIL = 'contact@connnect.fr';
   export const SUPPORT_EMAIL = 'support@connnect.fr';
   export const PRIVACY_EMAIL = 'privacy@connnect.fr';
   
   export const SOCIAL_LINKS = {
     facebook: 'https://facebook.com/connnect',
     linkedin: 'https://linkedin.com/company/connnect',
     twitter: 'https://twitter.com/connnect',
     instagram: 'https://instagram.com/connnect'
   };
   
   export const CATEGORIES = [
     'Développement',
     'Design',
     'Marketing',
     'Vidéo & Animation',
     'Rédaction',
     'Communication'
   ];
   
   export const SKILLS = [
     'React',
     'Node.js',
     'Python',
     'UI/UX Design',
     'WordPress',
     'SEO',
     'PHP Laravel',
     'Design Web'
   ];
   
   export const SERVICES = [
     {
       id: 1,
       name: 'Artiste 3D',
       slug: 'artiste-3d',
       category: 'Design'
     },
     {
       id: 2,
       name: 'Vidéo Explicative',
       slug: 'video-explicative',
       category: 'Vidéo & Animation'
     },
     {
       id: 3,
       name: 'Design Graphique',
       slug: 'design-graphique',
       category: 'Design'
     },
     {
       id: 4,
       name: 'Marketing Digital',
       slug: 'marketing-digital',
       category: 'Marketing'
     }
   ];
   
   export const PRICING_PLANS = [
     {
       name: 'Gratuit',
       price: 0,
       features: [
         '5 propositions par mois',
         'Profil basique',
         'Support par email',
         'Commission 15%'
       ]
     },
     {
       name: 'Pro',
       price: 29,
       features: [
         'Propositions illimitées',
         'Profil premium',
         'Support prioritaire',
         'Commission 10%',
         'Badge vérifié',
         'Analytics avancés'
       ],
       popular: true
     },
     {
       name: 'Business',
       price: 99,
       features: [
         'Tout du plan Pro',
         'Multi-utilisateurs',
         'API Access',
         'Commission 5%',
         'Account manager dédié',
         'Formation personnalisée'
       ]
     }
   ];