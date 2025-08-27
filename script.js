// Back to top button
const backToTopButton = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopButton.classList.add('active');
    } else {
        backToTopButton.classList.remove('active');
    }
});

backToTopButton.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Form submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    this.reset();
});

// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        window.scrollTo({
            top: targetElement.offsetTop - 70,
            behavior: 'smooth'
        });
    });
});

// Scroll animations
function checkVisibility() {
    const cards = document.querySelectorAll('.card, .course-card, .contact-form, .contact-info');
    const windowHeight = window.innerHeight;
    
    cards.forEach(card => {
        const position = card.getBoundingClientRect().top;
        
        if (position < windowHeight - 100) {
            card.classList.add('visible');
        }
    });
}

// Initial check
checkVisibility();

// Check on scroll
window.addEventListener('scroll', checkVisibility);