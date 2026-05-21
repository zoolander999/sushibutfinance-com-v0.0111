// Smooth scrolling and active state — sync both desktop and mobile menus
function handleNavClick(e) {
    const link = e.currentTarget;
    const href = link.getAttribute('href');
    if (!href || !href.startsWith('#')) return;
    e.preventDefault();

    document.querySelectorAll('.nav-menu-desktop .nav-link, .nav-menu-mobile .nav-link').forEach(l => {
        l.classList.remove('active', 'nav-pill');
        if (l.getAttribute('href') === href) l.classList.add('active', 'nav-pill');
    });

    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });

    closeMobileMenu();
}

document.querySelectorAll('.nav-menu-desktop .nav-link, .nav-menu-mobile .nav-link').forEach(anchor => {
    anchor.addEventListener('click', handleNavClick);
});

const navbar = document.querySelector('.navbar');
const menuToggle = document.getElementById('menu-toggle');
const overlay = document.getElementById('nav-menu-overlay');

function closeMobileMenu() {
    if (overlay) {
        overlay.classList.remove('is-open');
        overlay.setAttribute('aria-hidden', 'true');
    }
    if (navbar) navbar.classList.remove('is-open');
    if (menuToggle) {
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open menu');
    }
    document.body.classList.remove('menu-open');
}

if (menuToggle && overlay && navbar) {
    menuToggle.addEventListener('click', () => {
        const isOpen = overlay.classList.toggle('is-open');
        navbar.classList.toggle('is-open', isOpen);
        overlay.setAttribute('aria-hidden', !isOpen);
        menuToggle.setAttribute('aria-expanded', isOpen);
        menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
        document.body.classList.toggle('menu-open', isOpen);
    });
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay && overlay.classList.contains('is-open')) {
        closeMobileMenu();
    }
});

window.addEventListener('resize', () => {
    if (window.innerWidth >= 769) closeMobileMenu();
});

// Navbar scroll state (CSS class only — no inline z-index / background fights)
if (navbar) {
    const onScroll = () => {
        navbar.classList.toggle('is-scrolled', window.pageYOffset > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
}

// Fade-in sections — skip hero (opacity/transform breaks fixed nav stacking)
const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            fadeObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('section:not(.hero-section)').forEach(section => {
    section.classList.add('fade-in-section');
    fadeObserver.observe(section);
});

// Subtle hero parallax on the image only (not the wrapper — avoids layer traps)
const heroSection = document.querySelector('.hero-section');
const heroMedia = heroSection?.querySelector('.hero-video.is-playing') || heroSection?.querySelector('.hero-fallback-img:not(.is-hidden)');
if (heroMedia && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    window.addEventListener('scroll', () => {
        const rect = heroSection.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;
        const progress = Math.min(window.pageYOffset / (heroSection.offsetHeight || 1), 1);
        heroMedia.style.transform = `translate3d(0, ${progress * 40}px, 0)`;
    }, { passive: true });
}

// Scroll-spy: highlight nav for visible section
const sectionIds = ['home', 'story', 'benefits', 'resources', 'starling-foundry', 'shop'];
const navLinks = document.querySelectorAll('.nav-menu-desktop .nav-link, .nav-menu-mobile .nav-link');
if (navLinks.length && 'IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            navLinks.forEach((l) => {
                const match = l.getAttribute('href') === `#${id}`;
                l.classList.toggle('active', match);
                l.classList.toggle('nav-pill', match);
            });
        });
    }, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });
    sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el) spy.observe(el);
    });
}

// Counter animation for stats
const animateCounter = (element, target, duration = 2000) => {
    let start = 0;
    const increment = target / (duration / 16);

    const updateCounter = () => {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start).toLocaleString() + '+';
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target.toLocaleString() + '+';
        }
    };

    updateCounter();
};

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            entry.target.classList.add('animated');
            const value = entry.target.textContent;
            const number = parseInt(value.replace(/[^0-9]/g, ''), 10);
            if (!Number.isNaN(number)) animateCounter(entry.target, number);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-value').forEach(stat => {
    statsObserver.observe(stat);
});

// Lazy fade for images (except hero)
const imageObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('img-loaded');
            obs.unobserve(entry.target);
        }
    });
});

document.querySelectorAll('img').forEach(img => {
    if (img.closest('.hero-section')) return;
    img.classList.add('img-lazy');
    imageObserver.observe(img);
});
