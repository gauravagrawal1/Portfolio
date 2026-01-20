// Smooth scrolling for navigation
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});

// Animate stats counters on scroll
function animateCounters() {
    const counters = [
        { id: 'projects-count', target: 15 }, // Replace with your actual numbers
        { id: 'clients-count', target: 50 },
        { id: 'awards-count', target: 5 }
    ];
    counters.forEach(counter => {
        const element = document.getElementById(counter.id);
        let count = 0;
        const increment = counter.target / 100;
        const timer = setInterval(() => {
            count += increment;
            element.textContent = Math.floor(count);
            if (count >= counter.target) {
                element.textContent = counter.target;
                clearInterval(timer);
            }
        }, 30);
    });
}

// Trigger animation when hero section is in view
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            observer.unobserve(entry.target);
        }
    });
});
observer.observe(document.getElementById('hero'));

// Form submission
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Message sent! (Demo: Integrate with EmailJS or a backend for real functionality.)');
    this.reset();
});