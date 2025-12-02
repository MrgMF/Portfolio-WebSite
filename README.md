# 🎮 Portfolio Interactif - Fodie Marega

Portfolio personnel avec un jeu de plateforme intégré permettant de découvrir mes projets de manière ludique et interactive.

## 📋 Description

Ce portfolio est entièrement développé en **HTML, CSS et JavaScript pur** (pas de framework). Il comprend :

- ✨ **Page d'accueil** avec présentation, compétences, projets et expériences
- 🎮 **Jeu interactif** : déplacez un personnage pour découvrir tous les projets
- 📱 **Design responsive** compatible mobile, tablette et desktop
- 🎨 **Animations fluides** et interface moderne

## 🚀 Installation et Utilisation

### Option 1 : Ouverture directe (Recommandé)

1. Ouvrez simplement le fichier `index.html` dans votre navigateur
2. Naviguez dans le portfolio ou cliquez sur "🎮 Jeu Portfolio" pour jouer

### Option 2 : Serveur local

Si vous préférez utiliser un serveur local :

```bash
# Avec Python 3
python -m http.server 8000

# Avec Python 2
python -m SimpleHTTPServer 8000

# Avec Node.js (si vous avez http-server installé)
npx http-server

# Avec PHP
php -S localhost:8000
```

Puis ouvrez votre navigateur à l'adresse : `http://localhost:8000`

## 🎮 Comment Jouer

### Contrôles Clavier
- **← →** : Déplacer le personnage à gauche/droite
- **ESPACE** ou **↑** : Sauter

### Contrôles Tactiles (Mobile)
- Utilisez les boutons à l'écran pour vous déplacer

### Objectif
Déplacez-vous dans le monde du jeu pour découvrir tous les projets. Chaque fois que vous approchez d'un projet, une fenêtre d'information s'affiche avec les détails.

## 📁 Structure du Projet

```
Portfolio/
│
├── index.html              # Page principale du portfolio
├── game.html               # Page du jeu interactif
│
├── css/
│   ├── style.css          # Styles du portfolio
│   └── game.css           # Styles du jeu
│
├── js/
│   ├── data.js            # Données du portfolio (projets, compétences, etc.)
│   ├── main.js            # Script principal du portfolio
│   └── game.js            # Logique du jeu (moteur de jeu)
│
└── README.md              # Ce fichier
```

## 🛠️ Technologies Utilisées

- **HTML5** : Structure et Canvas pour le jeu
- **CSS3** : Animations, flexbox, grid
- **JavaScript (ES6+)** : Logique interactive et moteur de jeu
- **Canvas API** : Rendu du jeu 2D

## ✨ Fonctionnalités

### Portfolio
- ✅ Section À propos avec informations personnelles
- ✅ Compétences avec barres de progression animées
- ✅ Projets avec modales détaillées
- ✅ Timeline d'expérience professionnelle
- ✅ Section contact avec liens
- ✅ Navigation smooth scroll
- ✅ Animations au scroll

### Jeu
- ✅ Moteur de jeu 2D avec physique (gravité, collisions)
- ✅ Personnage animé contrôlable
- ✅ Caméra qui suit le joueur
- ✅ 5 projets à découvrir dans le monde
- ✅ Système de score
- ✅ Barre de progression
- ✅ Panneau d'information pour chaque projet
- ✅ Message de félicitations à la fin
- ✅ Support mobile avec contrôles tactiles

## 🎨 Personnalisation

### Modifier les données du portfolio

Éditez le fichier `js/data.js` pour personnaliser :

```javascript
const portfolioData = {
    profile: {
        nom: "Votre Nom",
        titre: "Votre Titre",
        email: "votre@email.com",
        // ...
    },
    competences: [
        { nom: "Compétence", niveau: 90, icon: "🔥" },
        // ...
    ],
    projects: [
        {
            titre: "Nom du Projet",
            description: "Description",
            technologies: ["Tech1", "Tech2"],
            position: 300,  // Position dans le jeu
            couleur: "#3498db",
            icon: "🚀"
        },
        // ...
    ]
};
```

### Modifier les couleurs

Éditez les variables CSS dans `css/style.css` :

```css
:root {
    --primary-color: #3498db;
    --secondary-color: #2ecc71;
    --accent-color: #e74c3c;
    --dark-color: #2c3e50;
    --light-color: #ecf0f1;
}
```

### Ajuster la difficulté du jeu

Dans `js/game.js`, modifiez ces paramètres :

```javascript
// Vitesse du personnage
this.speed = 5;  // Augmentez pour aller plus vite

// Puissance du saut
this.jumpPower = 15;  // Augmentez pour sauter plus haut

// Largeur du monde
const GAME_WIDTH = 2400;  // Agrandissez le monde
```

## 📱 Responsive Design

Le portfolio s'adapte automatiquement à tous les types d'écrans :
- 📱 Mobile (< 480px)
- 📱 Tablette (< 768px)
- 💻 Desktop (> 768px)

## 🌐 Déploiement

### GitHub Pages
1. Créez un repository GitHub
2. Uploadez tous les fichiers
3. Allez dans Settings > Pages
4. Sélectionnez la branche principale
5. Votre site sera disponible à : `https://votrenom.github.io/portfolio`

### Netlify
1. Créez un compte sur Netlify
2. Glissez-déposez le dossier Portfolio
3. Votre site est en ligne !

### Vercel
```bash
npm i -g vercel
vercel
```

## 📝 Notes de Code

Le code contient des commentaires en français pour faciliter la compréhension :

```javascript
// Classe Joueur - Gère le personnage du jeu
class Player {
    // Constructeur - Initialise les propriétés du joueur
    constructor() {
        // Position et dimensions
        this.x = 100;
        this.y = GAME_HEIGHT - 150;
        // ...
    }
}
```

## 🐛 Dépannage

### Le jeu ne s'affiche pas
- Vérifiez que JavaScript est activé dans votre navigateur
- Ouvrez la console développeur (F12) pour voir les erreurs
- Assurez-vous que tous les fichiers sont bien chargés

### Les animations sont saccadées
- Fermez les autres onglets pour libérer de la mémoire
- Vérifiez que votre navigateur est à jour
- Essayez dans un autre navigateur (Chrome recommandé)

## 📄 Licence

Ce projet est libre d'utilisation. N'hésitez pas à le personnaliser !

## 👤 Auteur

**Fodie Marega**
- Email : contact@fodiemarega.com
- Portfolio : [Voir le site]

---

Fait avec ❤️ et JavaScript
