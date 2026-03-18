// Preloader functionality
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        // Fade out
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
            
            // Initialize AOS after preloader happens so elements animate in smoothly
            AOS.init({
                duration: 800,
                easing: 'ease-out-cubic',
                once: true,
                offset: 50
            });
        }, 500); // Wait for opacity transition to finish
    }
});

// Sticky Navbar Logic
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const closeMenu = document.querySelector('.close-menu');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-menu a');
const menuBackdrop = document.querySelector('.mobile-menu-backdrop');

const openMobileMenu = () => {
    mobileMenu.classList.add('active');
    if (menuBackdrop) menuBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
};

const closeMobileMenu = () => {
    mobileMenu.classList.remove('active');
    if (menuBackdrop) menuBackdrop.classList.remove('active');
    document.body.style.overflow = '';
};

if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', openMobileMenu);
}

if (closeMenu && mobileMenu) {
    closeMenu.addEventListener('click', closeMobileMenu);
}

if (menuBackdrop) {
    menuBackdrop.addEventListener('click', closeMobileMenu);
}

mobileLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
});

// Set current year in footer dynamically
const yearSpan = document.getElementById('year');
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

// Sticky Bottom Bar Visibility Logic
const stickyBottom = document.querySelector('.mobile-sticky-bottom');
const reviewsSection = document.getElementById('reviews');

window.addEventListener('scroll', () => {
    if (stickyBottom && reviewsSection) {
        // Show the sticky bar only after the user scrolls past the reviews section
        const reviewsBottom = reviewsSection.getBoundingClientRect().bottom;
        if (reviewsBottom < window.innerHeight) {
            stickyBottom.classList.add('visible');
        } else {
            stickyBottom.classList.remove('visible');
        }
    }
});
