function toggleMenu() {
    const nav = document.getElementById("navMenu");
    nav.classList.toggle("show");
}

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

const cardContainers = ['services-wrapper', 'team-cards', 'testimonial-container', 'steps-container'];

document.querySelectorAll('.scroll-reveal').forEach(el => {
    const parent = el.parentElement;
    if (cardContainers.some(cls => parent.classList.contains(cls))) {
        const siblings = Array.from(parent.children).filter(c => c.classList.contains('scroll-reveal'));
        const index = siblings.indexOf(el);
        if (index > 0) el.style.transitionDelay = `${index * 0.15}s`;
    }
    revealObserver.observe(el);
});
