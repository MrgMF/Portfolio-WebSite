// Données du portfolio - Configuration centralisée
const portfolioData = {
    // Informations personnelles
    profile: {
        nom: "Fodie Marega",
        titre: "Digital Workplace Specialist & Développeur",
        email: "contact@fodiemarega.com",
        telephone: "+33 X XX XX XX XX",
        localisation: "Paris, France",
        description: "Spécialiste Digital Workplace chez Louis Vuitton et étudiant en développement d'applications. Expert en Microsoft 365, automatisation PowerShell et développement logiciel moderne."
    },

    // Liste des compétences techniques
    competences: [
        { nom: "Microsoft 365 (Exchange, Teams, SharePoint, Intune)", niveau: 90, icon: "☁️" },
        { nom: "PowerShell / Automatisation", niveau: 85, icon: "⚡" },
        { nom: "Power BI / Dashboards", niveau: 80, icon: "📊" },
        { nom: "Nexthink / Monitoring", niveau: 75, icon: "🔍" },
        { nom: "JavaScript / Node.js", niveau: 85, icon: "🟨" },
        { nom: "Java", niveau: 80, icon: "☕" },
        { nom: "HTML5 / CSS3", niveau: 90, icon: "🎨" },
        { nom: "Git / GitHub", niveau: 85, icon: "📦" }
    ],

    // Projets réalisés (utilisés aussi dans le jeu)
    projects: [
        {
            id: 1,
            titre: "E-Commerce Platform",
            description: "Plateforme de vente en ligne complète avec panier, paiement Stripe et gestion des commandes. Interface moderne et responsive.",
            technologies: ["Node.js", "React", "MongoDB", "Stripe"],
            position: 300,      // Position dans le jeu (axe X)
            couleur: "#3498db",
            icon: "🛒",
            details: "Application full-stack permettant aux utilisateurs de parcourir des produits, gérer leur panier et effectuer des paiements sécurisés."
        },
        {
            id: 2,
            titre: "Application de Gestion",
            description: "Système de gestion d'entreprise avec tableau de bord interactif, analytics en temps réel et rapports personnalisables.",
            technologies: ["Vue.js", "Express", "PostgreSQL", "Chart.js"],
            position: 700,
            couleur: "#e74c3c",
            icon: "📊",
            details: "Dashboard complet pour la gestion des ressources, employés et projets avec visualisation de données avancée."
        },
        {
            id: 3,
            titre: "Réseau Social",
            description: "Plateforme sociale avec messagerie en temps réel, partage de contenu multimédia et système de notifications.",
            technologies: ["React", "Node.js", "Socket.io", "Redis"],
            position: 1100,
            couleur: "#2ecc71",
            icon: "💬",
            details: "Application de réseau social moderne avec chat instantané, fil d'actualités et système d'amis."
        },
        {
            id: 4,
            titre: "API de Géolocalisation",
            description: "Service REST pour la gestion de points d'intérêt géolocalisés avec recherche par proximité et filtres avancés.",
            technologies: ["Express", "MongoDB", "Google Maps API"],
            position: 1500,
            couleur: "#f39c12",
            icon: "📍",
            details: "API robuste permettant de gérer des lieux, calculer des distances et effectuer des recherches géographiques."
        },
        {
            id: 5,
            titre: "Portfolio Interactif",
            description: "Site portfolio avec jeu de plateforme intégré permettant de découvrir les projets de manière ludique et interactive.",
            technologies: ["HTML5", "CSS3", "Canvas API", "JavaScript"],
            position: 1900,
            couleur: "#9b59b6",
            icon: "🎮",
            details: "Portfolio créatif mêlant présentation professionnelle et expérience de jeu immersive."
        }
    ],

    // Expérience professionnelle
    experience: [
        {
            poste: "Membre de l'équipe Digital Workplace",
            entreprise: "Louis Vuitton",
            periode: "Juillet 2025 - Présent",
            description: "Contribution à l'amélioration de l'expérience numérique des employés via le déploiement et l'administration de Microsoft 365 (Exchange, Teams, SharePoint, Intune). Automatisation des processus avec PowerShell, création de tableaux de bord avec Power BI, et utilisation de Nexthink pour surveiller et optimiser les performances du poste de travail.",
            competences: ["Microsoft 365", "PowerShell", "Power BI", "Nexthink", "Exchange", "Teams", "SharePoint", "Intune"]
        },
        {
            poste: "Étudiant en Développement d'Applications",
            entreprise: "Bachelor - Développement Logiciel & Apps",
            periode: "En cours",
            description: "Formation en développement de solutions logicielles avec des technologies modernes comme Node.js, Java et autres frameworks. Cette double expertise me permet de faire le lien entre l'infrastructure du poste de travail et les pratiques de développement modernes pour fournir des solutions numériques percutantes.",
            competences: ["Node.js", "Java", "JavaScript", "Architecture logicielle", "Développement full-stack"]
        }
    ],

    // Formation
    formation: [
        {
            diplome: "Bachelor en Développement d'Applications & Apps",
            specialite: "Développement Logiciel Full-Stack",
            ecole: "École Supérieure",
            annee: "En cours - 2025",
            mention: "Formation axée sur Node.js, Java et architectures modernes"
        }
    ]
};

// Export des données pour utilisation dans d'autres fichiers
if (typeof module !== 'undefined' && module.exports) {
    module.exports = portfolioData;
}
