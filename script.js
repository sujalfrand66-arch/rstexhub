// ============================================
// R/S Finance - Master Professional JS Engine
// Ultra-Clean Corporate Functionality
// ============================================

document.addEventListener('DOMContentLoaded', initMasterProfessional);

function initMasterProfessional() {
    initPreloader();
    initNavigation();
    initCounters();
    initScrollEffects();
    initSmoothScroll();
    initHoverInteractions();
    initMobileOptimization();
}

// ============================================
// ELEGANT PRELOADER (2s Perfect Timing)
function initPreloader() {
    const preloader = document.querySelector('.preloader-modern');
    const progress = document.querySelector('.preloader-progress');
    
    const tl = {
        progress: 0,
        startTime: Date.now()
    };
    
    function updateProgress() {
        const elapsed = Date.now() - tl.startTime;
        tl.progress = Math.min(elapsed / 2000, 1);
        progress.style.width = (tl.progress * 100) + '%';
        
        if (tl.progress < 1) {
            requestAnimationFrame(updateProgress);
        } else {
            setTimeout(() => {
                preloader.style.opacity = '0';
                setTimeout(() => {
                    preloader.style.display = 'none';
                }, 800);
            }, 200);
        }
    }
    
    updateProgress();
}

// ============================================
// MASTER NAVIGATION SYSTEM
function initNavigation() {
    const toggle = document.querySelector('.mobile-menu-toggle');
    const navList = document.querySelector('.nav-list');
    
    if (toggle && navList) {
        toggle.addEventListener('click', () => {
            toggle.classList.toggle('active');
            navList.classList.toggle('active');
        });
    }
    
    // Close mobile menu on link click
    document.querySelectorAll('.nav-item').forEach(link => {
        link.addEventListener('click', () => {
            toggle.classList.remove('active');
            navList.classList.remove('active');
        });
    });
    
    // Active link highlighting
    window.addEventListener('scroll', updateActiveLink);
}

function updateActiveLink() {
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-item');
    let currentSection = '';
    
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top < 150 && rect.bottom > 150) {
            currentSection = section.getAttribute('id') || '';
        }
    });
    
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href').includes(currentSection)) {
            item.classList.add('active');
        }
    });
}

// ============================================
// PROFESSIONAL COUNTER ANIMATION
function initCounters() {
    const stats = document.querySelectorAll('.stat-value');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const stat = entry.target;
                const targetValue = parseInt(stat.textContent.replace(/[^\d]/g, ''));
                animateStatCounter(stat, targetValue);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.8 });
    
    stats.forEach(stat => observer.observe(stat));
}

function animateStatCounter(element, target) {
    let current = 0;
    const duration = 2500;
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = target / steps;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + (target > 99 ? '+' : '');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + (target > 99 ? '+' : '');
        }
    }, stepTime);
}

// ============================================
// SCROLL EFFECTS (Enterprise Grade)
function initScrollEffects() {
    const header = document.querySelector('.header-modern');
    const scrollTop = document.querySelector('.scroll-top-btn'); // Add if needed
    
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        
        // Header enhancement on scroll
        if (scrollY > 100) {
            header.style.background = 'rgba(15, 23, 42, 0.98)';
            header.style.backdropFilter = 'blur(30px)';
            header.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.3)';
        } else {
            header.style.background = 'rgba(15, 23, 42, 0.95)';
            header.style.backdropFilter = 'blur(25px)';
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.2)';
        }
    });
}

// ============================================
// ULTRA-SMOOTH SCROLLING
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ============================================
// PROFESSIONAL HOVER INTERACTIONS
function initHoverInteractions() {
    // Service cards
    document.querySelectorAll('.service-modern').forEach((service, index) => {
        service.addEventListener('mouseenter', () => {
            service.style.transform = 'translateY(-12px) scale(1.02)';
        });
        
        service.addEventListener('mouseleave', () => {
            service.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // CTA buttons
    document.querySelectorAll('.cta-main-modern, .cta-call-modern, .contact-master, .call-master').forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Trust metrics
    document.querySelectorAll('.trust-metric').forEach(metric => {
        metric.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-6px)';
        });
        
        metric.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// ============================================
// MOBILE PERFECTION
function initMobileOptimization() {
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            const navList = document.querySelector('.nav-list');
            const toggle = document.querySelector('.mobile-menu-toggle');
            if (navList && toggle) {
                navList.classList.remove('active');
                toggle.classList.remove('active');
            }
        }
    });
}

// ============================================
// PERFORMANCE ENHANCEMENTS
// Intersection Observer for lazy animations
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

// Observe all sections for smooth entrance
document.querySelectorAll('.services-excellence, .trust-signals-modern, .final-cta').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(40px)';
    sectionObserver.observe(section);
});

// ============================================
// CONTACT NUMBER TRACKING (Analytics Ready)
document.querySelectorAll('a[href^="tel:"]').forEach(link => {
    link.addEventListener('click', function() {
        const number = this.getAttribute('href').replace('tel:+91', '');
        console.log(`📞 Call clicked: ${number}`);
        // gtag('event', 'phone_click', { 'number': number });
    });
});

document.querySelectorAll('a[href^="https://wa.me/"]').forEach(link => {
    link.addEventListener('click', function() {
        console.log('📱 WhatsApp clicked: 8505095004');
        // gtag('event', 'whatsapp_click');
    });
});

// ============================================
// PERFECT RESPONSIVE HANDLING
window.addEventListener('orientationchange', () => {
    setTimeout(() => {
        window.scrollTo(0, 0);
    }, 100);
});

// Prevent zoom on iOS inputs (if forms added later)
document.addEventListener('touchstart', function(event) {
    if (event.target.tagName === 'INPUT') {
        document.body.style.zoom = '0.99';
        setTimeout(() => document.body.style.zoom = '1', 100);
    }
}, true);

// ============================================
// SEO & PERFORMANCE OPTIMIZATION
document.documentElement.classList.add('js-loaded');

// PWA Ready (if needed later)
if ('serviceWorker' in navigator) {
    // navigator.serviceWorker.register('/sw.js');
}

// Final console log for professional status
console.log('✅ R/S Finance Master Professional Site - Fully Loaded');
console.log('📞 Primary: 9983853091 | Secondary: 9257007044');
console.log('📱 WhatsApp: 8505095004');
console.log('🏢 Suratgarh | Near Purni Aabadi School');
console.log('🎯 Enterprise Ready - All Features Active');
