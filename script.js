// Fonction pour imprimer le CV
document.getElementById('printBtn').addEventListener('click', function() {
    window.print();
});

// Navigation fluide
document.querySelectorAll('.nav-list a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Fonction pour ajouter une nouvelle expérience
function addExperience() {
    const timeline = document.querySelector('#experience .timeline');
    const newItem = document.createElement('div');
    newItem.className = 'timeline-item';
    newItem.setAttribute('data-editable', '');
    newItem.innerHTML = `
        <div class="timeline-date" contenteditable="true">Année - Année</div>
        <div class="timeline-content">
            <h3 contenteditable="true">Titre du poste</h3>
            <h4 contenteditable="true">Nom de l'entreprise - Ville</h4>
            <ul>
                <li contenteditable="true">Responsabilité 1</li>
                <li contenteditable="true">Responsabilité 2</li>
                <li contenteditable="true">Responsabilité 3</li>
            </ul>
            <button class="delete-btn" onclick="deleteItem(this)">
                <i class="fas fa-trash"></i> Supprimer
            </button>
        </div>
    `;
    timeline.appendChild(newItem);
    
    // Animation d'apparition
    newItem.style.opacity = '0';
    newItem.style.transform = 'translateY(20px)';
    setTimeout(() => {
        newItem.style.transition = 'all 0.3s ease';
        newItem.style.opacity = '1';
        newItem.style.transform = 'translateY(0)';
    }, 10);
}

// Fonction pour ajouter une nouvelle formation
function addEducation() {
    const timeline = document.querySelector('#education .timeline');
    const newItem = document.createElement('div');
    newItem.className = 'timeline-item';
    newItem.setAttribute('data-editable', '');
    newItem.innerHTML = `
        <div class="timeline-date" contenteditable="true">Année - Année</div>
        <div class="timeline-content">
            <h3 contenteditable="true">Diplôme obtenu</h3>
            <h4 contenteditable="true">Nom de l'établissement</h4>
            <p contenteditable="true">Description de la formation</p>
            <button class="delete-btn" onclick="deleteItem(this)">
                <i class="fas fa-trash"></i> Supprimer
            </button>
        </div>
    `;
    timeline.appendChild(newItem);
    
    // Animation d'apparition
    newItem.style.opacity = '0';
    newItem.style.transform = 'translateY(20px)';
    setTimeout(() => {
        newItem.style.transition = 'all 0.3s ease';
        newItem.style.opacity = '1';
        newItem.style.transform = 'translateY(0)';
    }, 10);
}

// Fonction pour ajouter un nouveau projet
function addProject() {
    const projectsGrid = document.querySelector('.projects-grid');
    const newProject = document.createElement('div');
    newProject.className = 'project-card';
    newProject.setAttribute('data-editable', '');
    newProject.innerHTML = `
        <h3 contenteditable="true">Nom du projet</h3>
        <p contenteditable="true">Description du projet et des technologies utilisées.</p>
        <div class="project-tags">
            <span class="tag" contenteditable="true">Technologie 1</span>
            <span class="tag" contenteditable="true">Technologie 2</span>
            <span class="tag" contenteditable="true">Technologie 3</span>
        </div>
        <button class="delete-btn" onclick="deleteItem(this)" style="margin-top: 15px;">
            <i class="fas fa-trash"></i> Supprimer
        </button>
    `;
    projectsGrid.appendChild(newProject);
    
    // Animation d'apparition
    newProject.style.opacity = '0';
    newProject.style.transform = 'scale(0.9)';
    setTimeout(() => {
        newProject.style.transition = 'all 0.3s ease';
        newProject.style.opacity = '1';
        newProject.style.transform = 'scale(1)';
    }, 10);
}

// Fonction pour supprimer un élément
function deleteItem(button) {
    const item = button.closest('[data-editable]');
    if (item && confirm('Êtes-vous sûr de vouloir supprimer cet élément ?')) {
        item.style.transition = 'all 0.3s ease';
        item.style.opacity = '0';
        item.style.transform = 'scale(0.9)';
        setTimeout(() => {
            item.remove();
        }, 300);
    }
}

// Gestion du changement de photo de profil
document.getElementById('profileImg').addEventListener('click', function() {
    const newUrl = prompt('Entrez l\'URL de votre nouvelle photo de profil:', this.src);
    if (newUrl && newUrl.trim() !== '') {
        this.src = newUrl;
    }
});

// Animation des barres de compétences au scroll
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const skillBars = entry.target.querySelectorAll('.skill-progress');
            skillBars.forEach(bar => {
                const width = bar.style.width;
                bar.style.width = '0';
                setTimeout(() => {
                    bar.style.width = width;
                }, 100);
            });
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

const skillsSection = document.querySelector('#skills');
if (skillsSection) {
    observer.observe(skillsSection);
}

// Sauvegarde automatique dans le localStorage
let saveTimeout;
document.addEventListener('input', function(e) {
    if (e.target.hasAttribute('contenteditable')) {
        clearTimeout(saveTimeout);
        saveTimeout = setTimeout(() => {
            saveToLocalStorage();
        }, 1000);
    }
});

// Fonction pour sauvegarder dans le localStorage
function saveToLocalStorage() {
    const cvData = {
        name: document.querySelector('.name').textContent,
        title: document.querySelector('.title').textContent,
        bio: document.querySelector('.bio').textContent,
        contacts: Array.from(document.querySelectorAll('.contact-item span')).map(span => span.textContent),
        lastSaved: new Date().toISOString()
    };
    localStorage.setItem('cvData', JSON.stringify(cvData));
    showSaveNotification();
}

// Fonction pour charger depuis le localStorage
function loadFromLocalStorage() {
    const savedData = localStorage.getItem('cvData');
    if (savedData) {
        const cvData = JSON.parse(savedData);
        document.querySelector('.name').textContent = cvData.name;
        document.querySelector('.title').textContent = cvData.title;
        document.querySelector('.bio').textContent = cvData.bio;
        
        const contactSpans = document.querySelectorAll('.contact-item span');
        cvData.contacts.forEach((contact, index) => {
            if (contactSpans[index]) {
                contactSpans[index].textContent = contact;
            }
        });
    }
}

// Notification de sauvegarde
function showSaveNotification() {
    let notification = document.querySelector('.save-notification');
    if (!notification) {
        notification = document.createElement('div');
        notification.className = 'save-notification';
        notification.innerHTML = '<i class="fas fa-check-circle"></i> Sauvegardé automatiquement';
        document.body.appendChild(notification);
        
        // Ajouter les styles
        const style = document.createElement('style');
        style.textContent = `
            .save-notification {
                position: fixed;
                bottom: 20px;
                right: 20px;
                background-color: #27ae60;
                color: white;
                padding: 15px 25px;
                border-radius: 5px;
                box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
                display: flex;
                align-items: center;
                gap: 10px;
                opacity: 0;
                transform: translateY(20px);
                transition: all 0.3s ease;
                z-index: 1000;
            }
            .save-notification.show {
                opacity: 1;
                transform: translateY(0);
            }
        `;
        document.head.appendChild(style);
    }
    
    notification.classList.add('show');
    setTimeout(() => {
        notification.classList.remove('show');
    }, 2000);
}

// Charger les données au chargement de la page
window.addEventListener('load', function() {
    loadFromLocalStorage();
});

// Bouton pour réinitialiser le CV
function resetCV() {
    if (confirm('Êtes-vous sûr de vouloir réinitialiser toutes les données du CV ?')) {
        localStorage.removeItem('cvData');
        location.reload();
    }
}

// Bouton pour exporter en JSON
function exportCV() {
    const cvData = {
        personalInfo: {
            name: document.querySelector('.name').textContent,
            title: document.querySelector('.title').textContent,
            bio: document.querySelector('.bio').textContent,
            contacts: Array.from(document.querySelectorAll('.contact-item span')).map(span => span.textContent)
        },
        experience: Array.from(document.querySelectorAll('#experience .timeline-item')).map(item => ({
            date: item.querySelector('.timeline-date').textContent,
            position: item.querySelector('h3').textContent,
            company: item.querySelector('h4').textContent,
            responsibilities: Array.from(item.querySelectorAll('li')).map(li => li.textContent)
        })),
        education: Array.from(document.querySelectorAll('#education .timeline-item')).map(item => ({
            date: item.querySelector('.timeline-date').textContent,
            degree: item.querySelector('h3').textContent,
            institution: item.querySelector('h4').textContent,
            description: item.querySelector('p') ? item.querySelector('p').textContent : ''
        })),
        projects: Array.from(document.querySelectorAll('.project-card')).map(card => ({
            name: card.querySelector('h3').textContent,
            description: card.querySelector('p').textContent,
            tags: Array.from(card.querySelectorAll('.tag')).map(tag => tag.textContent)
        }))
    };
    
    const dataStr = JSON.stringify(cvData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'mon-cv.json';
    link.click();
    URL.revokeObjectURL(url);
}

// Ajouter un bouton d'export dans le footer
window.addEventListener('load', function() {
    const footer = document.querySelector('.footer .container');
    const exportBtn = document.createElement('button');
    exportBtn.innerHTML = '<i class="fas fa-download"></i> Exporter en JSON';
    exportBtn.style.cssText = `
        background-color: #3498db;
        color: white;
        border: none;
        padding: 10px 20px;
        border-radius: 5px;
        cursor: pointer;
        font-size: 1em;
        margin-top: 20px;
        transition: all 0.3s ease;
    `;
    exportBtn.addEventListener('click', exportCV);
    exportBtn.addEventListener('mouseenter', function() {
        this.style.backgroundColor = '#2980b9';
        this.style.transform = 'translateY(-2px)';
    });
    exportBtn.addEventListener('mouseleave', function() {
        this.style.backgroundColor = '#3498db';
        this.style.transform = 'translateY(0)';
    });
    footer.insertBefore(exportBtn, footer.querySelector('p'));
});

// Effet de parallaxe sur le header
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    const scrolled = window.pageYOffset;
    if (header) {
        header.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Highlight de la section active dans la navigation
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-list a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.style.backgroundColor = '';
        link.style.color = '';
        if (link.getAttribute('href') === `#${current}`) {
            link.style.backgroundColor = '#3498db';
            link.style.color = 'white';
        }
    });
});

console.log('CV interactif chargé avec succès! 🎉');
console.log('Fonctionnalités disponibles:');
console.log('- Édition en ligne (cliquez sur les textes)');
console.log('- Sauvegarde automatique');
console.log('- Ajout/suppression d\'éléments');
console.log('- Export en JSON');
console.log('- Impression optimisée');
