// Smooth scrolling for navigation links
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

// Mobile navigation toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Animate hamburger icon
        const spans = navToggle.querySelectorAll('span');
        if (navMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translateY(8px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translateY(-8px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = navToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// Navbar background on scroll
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(0, 0, 0, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.5)';
    } else {
        navbar.style.background = 'rgba(0, 0, 0, 0.9)';
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe product cards and sections
document.querySelectorAll('.product-card, .about-text, .feature').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Form submission handler
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const message = contactForm.querySelector('textarea').value;
        
        // Simple validation
        if (name && email && message) {
            // In a real application, you would send this data to a server
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        }
    });
}

// Add to cart button handlers
document.querySelectorAll('.btn-secondary').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const productCard = this.closest('.product-card');
        const productName = productCard.querySelector('h3').textContent;
        
        // Add animation effect
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
        
        // In a real application, you would add the item to a cart
        alert(`${productName} added to cart!`);
    });
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const bottle = document.querySelector('.perfume-bottle-img');
    
    if (hero && bottle && scrolled < window.innerHeight) {
        const parallaxSpeed = scrolled * 0.5;
        bottle.style.transform = `translateY(${parallaxSpeed}px)`;
    }
});

// Add hover effect to product cards
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        const bottle = this.querySelector('.product-bottle-img');
        if (bottle) {
            bottle.style.transform = 'scale(1.1) rotate(5deg)';
            bottle.style.transition = 'transform 0.3s ease';
        }
    });
    
    card.addEventListener('mouseleave', function() {
        const bottle = this.querySelector('.product-bottle-img');
        if (bottle) {
            bottle.style.transform = 'scale(1) rotate(0deg)';
        }
    });
});

// Background Music Control
const backgroundMusic = document.getElementById('backgroundMusic');
const musicToggle = document.getElementById('musicToggle');
let musicStarted = false;

// Function to start music
function startMusic() {
    if (backgroundMusic && !musicStarted) {
        backgroundMusic.volume = 0.5; // Set volume to 50% for pleasant background level
        const playPromise = backgroundMusic.play();
        
        if (playPromise !== undefined) {
            playPromise.then(() => {
                musicStarted = true;
                if (musicToggle) {
                    musicToggle.classList.remove('paused');
                }
            }).catch(error => {
                console.log('Autoplay prevented. Will try on user interaction.');
                // Music will start when user interacts with the page
            });
        }
    }
}

// Initialize music on page load
if (backgroundMusic) {
    // Set volume first
    backgroundMusic.volume = 0.5;
    
    // Try to autoplay immediately
    window.addEventListener('DOMContentLoaded', () => {
        startMusic();
    });
    
    // Also try when page is fully loaded
    window.addEventListener('load', () => {
        if (!musicStarted) {
            startMusic();
        }
    });
    
    // Try after a short delay (some browsers need this)
    setTimeout(() => {
        if (!musicStarted && backgroundMusic.paused) {
            startMusic();
        }
    }, 500);
}

// Toggle music play/pause
if (musicToggle && backgroundMusic) {
    musicToggle.addEventListener('click', function() {
        if (backgroundMusic.paused) {
            if (!musicStarted) {
                backgroundMusic.volume = 0.5;
                musicStarted = true;
            }
            backgroundMusic.play();
            musicToggle.classList.remove('paused');
        } else {
            backgroundMusic.pause();
            musicToggle.classList.add('paused');
        }
    });
    
    // Update button state based on audio state
    backgroundMusic.addEventListener('play', () => {
        musicToggle.classList.remove('paused');
        musicStarted = true;
    });
    
    backgroundMusic.addEventListener('pause', () => {
        musicToggle.classList.add('paused');
    });
    
    // Try to start music on any user interaction (fallback for browsers that block autoplay)
    const interactionEvents = ['click', 'touchstart', 'keydown', 'scroll'];
    interactionEvents.forEach(eventType => {
        document.addEventListener(eventType, function() {
            if (!musicStarted && backgroundMusic.paused) {
                startMusic();
            }
        }, { once: true, passive: true });
    });
}

