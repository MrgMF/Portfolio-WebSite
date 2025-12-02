// JEU DE PLATEFORME - Portfolio Interactif
// Le joueur se déplace pour découvrir les projets

// ========================================
// CONFIGURATION DU CANVAS ET VARIABLES GLOBALES
// ========================================
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Taille du canvas (monde du jeu)
const GAME_WIDTH = 2400;  // Largeur totale du monde
const GAME_HEIGHT = 600;

canvas.width = Math.min(window.innerWidth - 40, 1200);
canvas.height = Math.min(window.innerHeight - 250, 600);

// État du jeu
let gameStarted = false;
let gamePaused = false;
let projectsDiscovered = [];  // Projets déjà découverts
let score = 0;

// Caméra (pour suivre le joueur)
let camera = {
    x: 0,
    y: 0
};

// ========================================
// CLASSE JOUEUR
// ========================================
class Player {
    constructor() {
        this.width = 40;
        this.height = 50;
        this.x = 100;
        this.y = GAME_HEIGHT - 150;
        this.velocityX = 0;
        this.velocityY = 0;
        this.speed = 5;
        this.jumpPower = 15;
        this.gravity = 0.6;
        this.onGround = false;
        this.direction = 'right';  // Direction du personnage
    }
    
    // Mettre à jour la position du joueur
    update() {
        // Appliquer la gravité
        this.velocityY += this.gravity;
        
        // Mettre à jour la position
        this.x += this.velocityX;
        this.y += this.velocityY;
        
        // Vérifier la collision avec le sol
        const groundY = GAME_HEIGHT - 100;
        if (this.y + this.height >= groundY) {
            this.y = groundY - this.height;
            this.velocityY = 0;
            this.onGround = true;
        } else {
            this.onGround = false;
        }
        
        // Limites du monde
        if (this.x < 0) this.x = 0;
        if (this.x > GAME_WIDTH - this.width) this.x = GAME_WIDTH - this.width;
        
        // Mettre à jour la caméra pour suivre le joueur
        updateCamera();
    }
    
    // Dessiner le joueur (bonhomme simple)
    draw() {
        const screenX = this.x - camera.x;
        const screenY = this.y - camera.y;
        
        // Corps (rectangle)
        ctx.fillStyle = '#3498db';
        ctx.fillRect(screenX + 10, screenY + 15, 20, 25);
        
        // Tête (cercle)
        ctx.fillStyle = '#f39c12';
        ctx.beginPath();
        ctx.arc(screenX + 20, screenY + 10, 10, 0, Math.PI * 2);
        ctx.fill();
        
        // Bras
        ctx.strokeStyle = '#3498db';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(screenX + 10, screenY + 20);
        ctx.lineTo(screenX + 5, screenY + 30);
        ctx.stroke();
        
        ctx.beginPath();
        ctx.moveTo(screenX + 30, screenY + 20);
        ctx.lineTo(screenX + 35, screenY + 30);
        ctx.stroke();
        
        // Jambes
        ctx.beginPath();
        ctx.moveTo(screenX + 15, screenY + 40);
        ctx.lineTo(screenX + 10, screenY + 50);
        ctx.stroke();
        
        ctx.beginPath();
        ctx.moveTo(screenX + 25, screenY + 40);
        ctx.lineTo(screenX + 30, screenY + 50);
        ctx.stroke();
        
        // Yeux
        ctx.fillStyle = '#000';
        ctx.beginPath();
        ctx.arc(screenX + 17, screenY + 9, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(screenX + 23, screenY + 9, 2, 0, Math.PI * 2);
        ctx.fill();
    }
    
    // Faire sauter le joueur
    jump() {
        if (this.onGround) {
            this.velocityY = -this.jumpPower;
            this.onGround = false;
        }
    }
    
    // Déplacer vers la gauche
    moveLeft() {
        this.velocityX = -this.speed;
        this.direction = 'left';
    }
    
    // Déplacer vers la droite
    moveRight() {
        this.velocityX = this.speed;
        this.direction = 'right';
    }
    
    // Arrêter le mouvement horizontal
    stop() {
        this.velocityX = 0;
    }
}

// ========================================
// CLASSE PROJET (Objets à découvrir)
// ========================================
class ProjectObject {
    constructor(projectData) {
        this.data = projectData;
        this.x = projectData.position;
        this.y = GAME_HEIGHT - 200;
        this.width = 80;
        this.height = 80;
        this.discovered = false;
        this.pulseAnimation = 0;
    }
    
    // Dessiner le projet
    draw() {
        const screenX = this.x - camera.x;
        const screenY = this.y - camera.y;
        
        // Animation de pulsation
        this.pulseAnimation += 0.1;
        const pulse = Math.sin(this.pulseAnimation) * 5;
        
        // Dessiner une plateforme sous le projet
        ctx.fillStyle = this.data.couleur + '40';
        ctx.fillRect(screenX - 10, screenY + this.height, this.width + 20, 10);
        
        // Dessiner le cadre du projet
        if (!this.discovered) {
            ctx.strokeStyle = this.data.couleur;
            ctx.lineWidth = 3;
            ctx.strokeRect(screenX, screenY + pulse, this.width, this.height);
            
            // Effet de brillance
            ctx.fillStyle = this.data.couleur + '20';
            ctx.fillRect(screenX, screenY + pulse, this.width, this.height);
        }
        
        // Icône du projet (grande taille)
        ctx.font = 'bold 40px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.data.icon, screenX + this.width / 2, screenY + this.height / 2 + pulse);
        
        // Nom du projet (au-dessus)
        ctx.font = 'bold 14px Arial';
        ctx.fillStyle = this.discovered ? '#7f8c8d' : '#2c3e50';
        ctx.fillText(this.data.titre, screenX + this.width / 2, screenY - 15);
        
        // Indicateur si découvert
        if (this.discovered) {
            ctx.font = 'bold 20px Arial';
            ctx.fillText('✓', screenX + this.width - 15, screenY + 15);
        }
    }
    
    // Vérifier la collision avec le joueur
    checkCollision(player) {
        return player.x < this.x + this.width &&
               player.x + player.width > this.x &&
               player.y < this.y + this.height &&
               player.y + player.height > this.y;
    }
}

// ========================================
// INITIALISATION
// ========================================
const player = new Player();
const projectObjects = portfolioData.projects.map(p => new ProjectObject(p));

// Mettre à jour le total de projets
document.getElementById('totalProjects').textContent = projectObjects.length;

// ========================================
// GESTION DE LA CAMÉRA
// ========================================
function updateCamera() {
    // Centrer la caméra sur le joueur
    camera.x = player.x - canvas.width / 2 + player.width / 2;
    camera.y = 0;
    
    // Limiter la caméra aux bords du monde
    if (camera.x < 0) camera.x = 0;
    if (camera.x > GAME_WIDTH - canvas.width) camera.x = GAME_WIDTH - canvas.width;
}

// ========================================
// DESSINER L'ENVIRONNEMENT
// ========================================
function drawEnvironment() {
    // Ciel (dégradé)
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, '#87CEEB');
    gradient.addColorStop(1, '#E0F6FF');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Nuages (décor)
    drawClouds();
    
    // Sol
    const groundY = GAME_HEIGHT - 100 - camera.y;
    ctx.fillStyle = '#2ecc71';
    ctx.fillRect(0, groundY, canvas.width, 100);
    
    // Herbe (détails)
    ctx.fillStyle = '#27ae60';
    for (let i = 0; i < canvas.width; i += 20) {
        ctx.fillRect(i, groundY, 10, 5);
    }
    
    // Lignes de grille (aide visuelle)
    ctx.strokeStyle = '#bdc3c7';
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]);
    for (let i = 0; i < GAME_WIDTH; i += 200) {
        const screenX = i - camera.x;
        if (screenX >= 0 && screenX <= canvas.width) {
            ctx.beginPath();
            ctx.moveTo(screenX, 0);
            ctx.lineTo(screenX, canvas.height);
            ctx.stroke();
        }
    }
    ctx.setLineDash([]);
}

// Dessiner des nuages décoratifs
function drawClouds() {
    ctx.fillStyle = '#ffffff';
    const clouds = [
        { x: 100, y: 50, size: 40 },
        { x: 400, y: 80, size: 50 },
        { x: 700, y: 60, size: 35 },
        { x: 1000, y: 70, size: 45 }
    ];
    
    clouds.forEach(cloud => {
        const screenX = (cloud.x - camera.x * 0.5) % (canvas.width + 200);
        ctx.beginPath();
        ctx.arc(screenX, cloud.y, cloud.size, 0, Math.PI * 2);
        ctx.arc(screenX + cloud.size * 0.8, cloud.y, cloud.size * 0.8, 0, Math.PI * 2);
        ctx.arc(screenX + cloud.size * 1.5, cloud.y, cloud.size * 0.9, 0, Math.PI * 2);
        ctx.fill();
    });
}

// ========================================
// BOUCLE PRINCIPALE DU JEU
// ========================================
function gameLoop() {
    if (!gameStarted || gamePaused) return;
    
    // Effacer le canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Dessiner l'environnement
    drawEnvironment();
    
    // Mettre à jour et dessiner les projets
    projectObjects.forEach(project => {
        project.draw();
        
        // Vérifier la collision avec le joueur
        if (project.checkCollision(player) && !project.discovered) {
            discoverProject(project);
        }
    });
    
    // Mettre à jour et dessiner le joueur
    player.update();
    player.draw();
    
    // Indicateur de position
    drawPositionIndicator();
    
    // Continuer la boucle
    requestAnimationFrame(gameLoop);
}

// Indicateur de position du joueur
function drawPositionIndicator() {
    const progress = (player.x / GAME_WIDTH) * 100;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.fillRect(10, 10, 200, 30);
    ctx.fillStyle = '#3498db';
    ctx.fillRect(10, 10, progress * 2, 30);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 14px Arial';
    ctx.textAlign = 'left';
    ctx.fillText(`Position: ${Math.round(player.x)}m`, 20, 30);
}

// ========================================
// DÉCOUVERTE DE PROJET
// ========================================
function discoverProject(project) {
    project.discovered = true;
    projectsDiscovered.push(project.data.id);
    
    // Augmenter le score
    score += 100;
    updateScore();
    
    // Mettre à jour la barre de progression
    updateProgress();
    
    // Afficher les informations du projet
    showProjectInfo(project.data);
    
    // Vérifier si tous les projets sont découverts
    if (projectsDiscovered.length === projectObjects.length) {
        setTimeout(showCompletionMessage, 2000);
    }
}

// Afficher les informations d'un projet
function showProjectInfo(project) {
    const projectInfo = document.getElementById('projectInfo');
    const title = document.getElementById('projectTitle');
    const description = document.getElementById('projectDescription');
    const tech = document.getElementById('projectTech');
    
    title.textContent = `${project.icon} ${project.titre}`;
    description.textContent = project.description;
    tech.innerHTML = project.technologies.map(t => 
        `<span class="tech-badge" style="background-color: ${project.couleur}30; color: ${project.couleur}">${t}</span>`
    ).join('');
    
    projectInfo.style.display = 'block';
    gamePaused = true;
}

// Fermer le panneau d'information
document.getElementById('closeProjectInfo').addEventListener('click', () => {
    document.getElementById('projectInfo').style.display = 'none';
    gamePaused = false;
    gameLoop();
});

// ========================================
// MISE À JOUR DE L'INTERFACE
// ========================================
function updateScore() {
    document.getElementById('scoreValue').textContent = score;
}

function updateProgress() {
    const found = projectsDiscovered.length;
    const total = projectObjects.length;
    const percentage = (found / total) * 100;
    
    document.getElementById('projectsFound').textContent = found;
    document.getElementById('progressFill').style.width = percentage + '%';
}

// ========================================
// MESSAGE DE FÉLICITATIONS
// ========================================
function showCompletionMessage() {
    document.getElementById('finalScore').textContent = score;
    document.getElementById('completionMessage').style.display = 'flex';
    gamePaused = true;
}

// ========================================
// CONTRÔLES CLAVIER
// ========================================
const keys = {};

window.addEventListener('keydown', (e) => {
    keys[e.key] = true;
    
    if (e.key === 'ArrowLeft') {
        player.moveLeft();
    } else if (e.key === 'ArrowRight') {
        player.moveRight();
    } else if (e.key === ' ' || e.key === 'ArrowUp') {
        e.preventDefault();
        player.jump();
    }
});

window.addEventListener('keyup', (e) => {
    keys[e.key] = false;
    
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        if (!keys['ArrowLeft'] && !keys['ArrowRight']) {
            player.stop();
        }
    }
});

// ========================================
// CONTRÔLES MOBILES
// ========================================
document.getElementById('btnLeft').addEventListener('touchstart', (e) => {
    e.preventDefault();
    player.moveLeft();
});

document.getElementById('btnRight').addEventListener('touchstart', (e) => {
    e.preventDefault();
    player.moveRight();
});

document.getElementById('btnJump').addEventListener('touchstart', (e) => {
    e.preventDefault();
    player.jump();
});

['btnLeft', 'btnRight'].forEach(id => {
    document.getElementById(id).addEventListener('touchend', () => {
        player.stop();
    });
});

// ========================================
// DÉMARRAGE DU JEU
// ========================================
document.getElementById('btnStart').addEventListener('click', () => {
    document.getElementById('instructions').style.display = 'none';
    gameStarted = true;
    gameLoop();
});

// Bouton rejouer
document.getElementById('btnRestart').addEventListener('click', () => {
    location.reload();
});

// ========================================
// RESPONSIVE
// ========================================
window.addEventListener('resize', () => {
    canvas.width = Math.min(window.innerWidth - 40, 1200);
    canvas.height = Math.min(window.innerHeight - 250, 600);
});
