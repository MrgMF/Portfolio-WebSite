// Serveur Node.js pour le portfolio interactif
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Configuration du moteur de templates EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware pour servir les fichiers statiques (CSS, JS, images)
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// Charger les données du portfolio
const portfolioData = require('./data/portfolio.json');

// Route principale - Page d'accueil
app.get('/', (req, res) => {
    res.render('index', { 
        title: 'Portfolio - Fodie Marega',
        data: portfolioData 
    });
});

// Route pour le jeu interactif
app.get('/game', (req, res) => {
    res.render('game', { 
        title: 'Jeu Portfolio - Découvrez mes projets',
        projects: portfolioData.projects 
    });
});

// API pour récupérer les projets (utilisé par le jeu)
app.get('/api/projects', (req, res) => {
    res.json(portfolioData.projects);
});

// Démarrage du serveur
app.listen(PORT, () => {
    console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
    console.log(`🎮 Jeu disponible sur http://localhost:${PORT}/game`);
});
