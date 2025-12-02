// Script principal du portfolio - Gestion de l'interface et des animations

// Attendre que le DOM soit complètement chargé
document.addEventListener('DOMContentLoaded', function() {
    
    // Initialisation de toutes les sections
    initCompetences();
    initProjets();
    initExperience();
    initScrollAnimations();
    initNavigation();
    
});

// ========================================
// SECTION COMPÉTENCES
// ========================================
function initCompetences() {
    const competencesGrid = document.getElementById('competencesGrid');
    
    if (!competencesGrid) return;
    
    // Créer une carte pour chaque compétence
    portfolioData.competences.forEach((competence, index) => {
        const competenceCard = document.createElement('div');
        competenceCard.className = 'competence-card';
        competenceCard.style.animationDelay = `${index * 0.1}s`;
        
        competenceCard.innerHTML = `
            <div class="competence-icon">${competence.icon}</div>
            <h3>${competence.nom}</h3>
            <div class="competence-bar">
                <div class="competence-fill" style="width: 0%" data-width="${competence.niveau}%"></div>
            </div>
            <span class="competence-niveau">${competence.niveau}%</span>
        `;
        
        competencesGrid.appendChild(competenceCard);
    });
    
    // Animer les barres de compétences lors du scroll
    animateSkillBars();
}

// Animer les barres de progression des compétences
function animateSkillBars() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const fills = entry.target.querySelectorAll('.competence-fill');
                fills.forEach(fill => {
                    const width = fill.getAttribute('data-width');
                    setTimeout(() => {
                        fill.style.width = width;
                    }, 200);
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    const competencesSection = document.querySelector('.section-competences');
    if (competencesSection) {
        observer.observe(competencesSection);
    }
}

// ========================================
// SECTION PROJETS
// ========================================
function initProjets() {
    const projetsGrid = document.getElementById('projetsGrid');
    
    if (!projetsGrid) return;
    
    // Créer une carte pour chaque projet
    portfolioData.projects.forEach((projet, index) => {
        const projetCard = document.createElement('div');
        projetCard.className = 'projet-card';
        projetCard.style.animationDelay = `${index * 0.15}s`;
        
        // Générer les badges de technologies
        const techBadges = projet.technologies.map(tech => 
            `<span class="tech-badge">${tech}</span>`
        ).join('');
        
        projetCard.innerHTML = `
            <div class="projet-icon" style="background-color: ${projet.couleur}">
                ${projet.icon}
            </div>
            <h3>${projet.titre}</h3>
            <p>${projet.description}</p>
            <div class="projet-tech">
                ${techBadges}
            </div>
            <div class="projet-actions">
                <button class="btn-details" data-projet-id="${projet.id}">
                    Voir les détails
                </button>
            </div>
        `;
        
        projetsGrid.appendChild(projetCard);
    });
    
    // Ajouter les événements aux boutons
    document.querySelectorAll('.btn-details').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const projetId = parseInt(e.target.getAttribute('data-projet-id'));
            afficherDetailsProjet(projetId);
        });
    });
}

// Afficher les détails d'un projet dans une modale
function afficherDetailsProjet(projetId) {
    const projet = portfolioData.projects.find(p => p.id === projetId);
    
    if (!projet) return;
    
    // Créer la modale
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close">✕</button>
            <div class="modal-header" style="background-color: ${projet.couleur}">
                <span class="modal-icon">${projet.icon}</span>
                <h2>${projet.titre}</h2>
            </div>
            <div class="modal-body">
                <p class="modal-description">${projet.details || projet.description}</p>
                <h4>Technologies utilisées:</h4>
                <div class="modal-tech">
                    ${projet.technologies.map(tech => `<span class="tech-badge">${tech}</span>`).join('')}
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Fermer la modale
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', () => {
        modal.remove();
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// ========================================
// SECTION EXPÉRIENCE
// ========================================
function initExperience() {
    const timeline = document.getElementById('experienceTimeline');
    
    if (!timeline) return;
    
    // Créer un élément de timeline pour chaque expérience
    portfolioData.experience.forEach((exp, index) => {
        const timelineItem = document.createElement('div');
        timelineItem.className = 'timeline-item';
        timelineItem.style.animationDelay = `${index * 0.2}s`;
        
        const competencesBadges = exp.competences.map(comp => 
            `<span class="comp-badge">${comp}</span>`
        ).join('');
        
        timelineItem.innerHTML = `
            <div class="timeline-marker"></div>
            <div class="timeline-content">
                <span class="timeline-periode">${exp.periode}</span>
                <h3>${exp.poste}</h3>
                <h4>${exp.entreprise}</h4>
                <p>${exp.description}</p>
                <div class="timeline-competences">
                    ${competencesBadges}
                </div>
            </div>
        `;
        
        timeline.appendChild(timelineItem);
    });
}

// ========================================
// NAVIGATION & SCROLL
// ========================================
function initNavigation() {
    // Smooth scroll pour les liens d'ancrage
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Changer le style de la navbar au scroll
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ========================================
// ANIMATIONS AU SCROLL
// ========================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observer toutes les sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
    
    // Observer les cartes de projets et compétences
    document.querySelectorAll('.projet-card, .competence-card, .timeline-item').forEach(card => {
        observer.observe(card);
    });
}

// ========================================
// ANIMATION DU CODE DANS LE HERO
// ========================================
const codeLines = document.querySelectorAll('.code-line');
if (codeLines.length > 0) {
    codeLines.forEach((line, index) => {
        line.style.animationDelay = `${index * 0.3}s`;
    });
}
