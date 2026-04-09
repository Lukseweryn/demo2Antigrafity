document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    // Add animation classes to elements that should animate on scroll
    const animatedElements = document.querySelectorAll('.section-title, .about-text, .glass-card, .project-card, .contact-card');
    
    animatedElements.forEach((el, index) => {
        el.classList.add('fade-in');
        
        if(el.classList.contains('project-card') || el.classList.contains('contact-card')) {
            el.style.transitionDelay = `${(index % 3) * 0.15}s`;
        }
        
        observer.observe(el);
    });
});
