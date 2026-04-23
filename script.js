// GSAP Animation Timeline
const tl = gsap.timeline();

// Intro Animation
tl.to('#logoContainer', {
    opacity: 1,
    duration: 1,
    ease: 'power2.out'
})
.to('#tagline', {
    opacity: 1,
    duration: 0.8,
    ease: 'power2.out'
}, '-=0.3')
.to('#intro', {
    opacity: 0,
    duration: 0.8,
    delay: 1.2,
    ease: 'power2.inOut',
    onComplete: () => {
        document.getElementById('intro').style.display = 'none';
        document.getElementById('mainContent').style.visibility = 'visible';
        initMainAnimations();
    }
});

function initMainAnimations() {
    // Fade in main content
    gsap.to('#mainContent', {
        opacity: 1,
        duration: 0.5
    });

    // Navigation slide down
    gsap.to('#navbar', {
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.2
    });

    // Hero elements stagger
    gsap.to('.hero-anim', {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        delay: 0.4
    });
}

// Scroll animations
gsap.registerPlugin(ScrollTrigger);

// Animate service cards on scroll
gsap.utils.toArray('.service-card').forEach((card, i) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        delay: i * 0.1,
        ease: 'power3.out'
    });
});

// Animate gallery items
gsap.utils.toArray('.gallery-item').forEach((item, i) => {
    gsap.from(item, {
        scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        scale: 0.8,
        opacity: 0,
        duration: 0.8,
        delay: i * 0.1,
        ease: 'back.out(1.7)'
    });
});

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Interactive before/after effect on gallery hover
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('mousemove', (e) => {
        const rect = item.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const beforeDiv = item.querySelector('.bg-gray-700').parentElement;
        if (beforeDiv) {
            beforeDiv.style.clipPath = `inset(0 ${100 - x}% 0 0)`;
        }
    });
    
    item.addEventListener('mouseleave', () => {
        const beforeDiv = item.querySelector('.bg-gray-700').parentElement;
        if (beforeDiv) {
            beforeDiv.style.clipPath = 'inset(0 50% 0 0)';
        }
    });
});
