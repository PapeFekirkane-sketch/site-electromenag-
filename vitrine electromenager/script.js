// ============================================
// NAVIGATION MOBILE
// ============================================
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = menuToggle.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
}

// ============================================
// SPA ROUTING
// ============================================
const navBtns = document.querySelectorAll('.nav-btn');
const spaPages = document.querySelectorAll('.spa-page');

navBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const targetId = btn.getAttribute('href');
        if (targetId && targetId.startsWith('#')) {
            e.preventDefault();
            spaPages.forEach(page => {
                page.style.display = 'none';
                page.classList.remove('active-page');
            });
            const targetPage = document.querySelector(targetId);
            if (targetPage) {
                targetPage.style.display = 'block';
                setTimeout(() => {
                    targetPage.classList.add('active-page');
                    reveal();
                }, 50);
            }
            document.querySelectorAll('.nav-links .nav-btn').forEach(navA => {
                navA.classList.remove('active');
            });
            if (btn.classList.contains('nav-btn') && btn.closest('.nav-links')) {
                btn.classList.add('active');
            } else {
                const matchedNavLink = document.querySelector(`.nav-links a[href="${targetId}"]`);
                if (matchedNavLink) {
                    matchedNavLink.classList.add('active');
                }
            }
            window.scrollTo(0, 0);
            navLinks.classList.remove('active');
            if (menuToggle && menuToggle.querySelector('i')) {
                menuToggle.querySelector('i').classList.remove('fa-times');
                menuToggle.querySelector('i').classList.add('fa-bars');
            }
        }
    });
});

// Scroll Effects (Navbar style)
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Scroll Reveal Animations
function reveal() {
    var reveals = document.querySelectorAll(".reveal");
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 50; 
        
        if (reveals[i].offsetParent !== null) {
            if (elementTop < windowHeight - elementVisible) {
                reveals[i].classList.add("active");
            }
        }
    }
}

window.addEventListener("scroll", reveal);
reveal();

// Number Counter Animation
const counters = document.querySelectorAll('.counter');
let started = false;

function countUp() {
    const statsSection = document.querySelector('.experience');
    if(statsSection && statsSection.offsetParent !== null && !started) {
        const top = statsSection.getBoundingClientRect().top;
        if(top < window.innerHeight + 150) {
            started = true;
            counters.forEach(counter => {
                const target = +counter.getAttribute('data-target');
                const duration = 2500;
                const increment = target / (duration / 16); 
                
                let current = 0;
                const updateCounter = () => {
                    current += increment;
                    if(current < target) {
                        counter.innerText = Math.ceil(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.innerText = target;
                    }
                };
                updateCounter();
            });
        }
    }
}

window.addEventListener('scroll', countUp);
countUp();

// Blog Articles Data Logic
const articlesData = {
    '1': {
        title: 'Comment bien choisir son réfrigérateur pour le climat sénégalais ?',
        date: '10 Avril 2026',
        img: 'assets/images/category_fridge_1775838051310.png',
        content: `
            <p style="margin-bottom: 1rem;">Le choix d'un réfrigérateur au Sénégal est crucial en raison des fortes chaleurs et des variations de tension. Voici nos conseils :</p>
            <h4 style="color: var(--primary-color); margin: 1.5rem 0 0.5rem;">1. La classe climatique</h4>
            <p style="margin-bottom: 1rem;">Assurez-vous que l'appareil est conçu pour les climats Tropicaux (T). Il doit pouvoir fonctionner de manière optimale même lorsque la température ambiante dépasse les 40°C sans fatiguer le moteur.</p>
            <h4 style="color: var(--primary-color); margin: 1.5rem 0 0.5rem;">2. L'onduleur (Inverter)</h4>
            <p style="margin-bottom: 1rem;">Privilégiez les réfrigérateurs équipés de la technologie "Digital Inverter". Ils résistent mieux aux coupures et consomment jusqu'à 40% d'énergie en moins sur vos factures de Senelec.</p>
        `
    },
    '2': {
        title: '5 astuces pour prolonger la durée de vie de votre climatiseur',
        date: '25 Mars 2026',
        img: 'assets/images/category_ac_1775838069338.png',
        content: `<p>Entretien régulier très important...</p>`
    },
    '3': {
        title: 'MegaElectro : Les tendances électroménager à Thiès',
        date: '12 Février 2026',
        img: 'assets/images/hero_banner_1775838017557.png',
        content: `<p>Tendances cette année...</p>`
    }
};

document.querySelectorAll('.article-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
        const id = trigger.getAttribute('data-article');
        const data = articlesData[id];
        
        if (data) {
            document.getElementById('article-title').innerHTML = data.title;
            document.getElementById('article-date').innerHTML = '<i class="fa-regular fa-calendar"></i> ' + data.date;
            document.getElementById('article-img').src = data.img;
            document.getElementById('article-content').innerHTML = data.content;
        }
    });
});

// Services Data Logic
const servicesData = {
    'delivery': {
        title: 'Livraison à Domicile',
        icon: '<i class="fa-solid fa-truck"></i>',
        content: `<p>Nous livrons en toute sécurité à Thiès et partout au Sénégal.</p>`
    },
    'install': {
        title: 'Installation Professionnelle',
        icon: '<i class="fa-solid fa-wrench"></i>',
        content: `<p>Nos experts installent climatiseurs, TV murales et équipements.</p>`
    },
    'warranty': {
        title: 'Garantie Produit',
        icon: '<i class="fa-solid fa-shield-halved"></i>',
        content: `<p>Garantie constructeur 1 an minimum. Produits officiels seulement.</p>`
    },
    'sav': {
        title: 'Service Après-Vente',
        icon: '<i class="fa-solid fa-headset"></i>',
        content: `<p>Équipe réactive 6j/7 pour assistance et réparation.</p>`
    }
};

document.querySelectorAll('.service-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
        const id = trigger.getAttribute('data-service');
        const data = servicesData[id];
        
        if (data) {
            document.getElementById('service-title').innerHTML = data.title;
            document.getElementById('service-icon-display').innerHTML = data.icon;
            document.getElementById('service-content').innerHTML = data.content;
        }
    });
});
