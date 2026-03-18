// Boba Bliss - Smooth Animations & Effects
const drinkCards = document.querySelectorAll('.drink-card');
const ctaBtn = document.querySelector('.cta-btn');

// Create floating bubbles
function createBubbles() {
    const bubblesContainer = document.getElementById('bubbles');
    for (let i = 0; i < 30; i++) {
        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        bubble.style.left = Math.random() * 100 + '%';
        bubble.style.top = Math.random() * 100 + '%';
        bubble.style.width = bubble.style.height = (Math.random() * 40 + 20) + 'px';
        bubble.style.animationDelay = Math.random() * 6 + 's';
        bubble.style.animationDuration = (Math.random() * 3 + 4) + 's';
        bubblesContainer.appendChild(bubble);
    }
}

// Scroll animations
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('animate');
            }, index * 100);
        }
    });
});

drinkCards.forEach(card => observer.observe(card));



// CTA smooth scroll
ctaBtn.addEventListener('click', () => {
    document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
});

// Navbar smooth scroll
document.querySelectorAll('a[href^=\"#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});



// Init
createBubbles();

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 248, 231, 0.98)';
        navbar.style.boxShadow = '0 5px 25px rgba(247, 200, 217, 0.3)';
    } else {
        navbar.style.background = 'rgba(255, 248, 231, 0.95)';
        navbar.style.boxShadow = '0 2px 15px rgba(247, 200, 217, 0.2)';
    }
});
