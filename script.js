// --- Preloader ---
function hidePreloader() {
    const preloader = document.getElementById('preloader');
    if (preloader && preloader.style.display !== 'none') {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }
}
window.addEventListener('load', hidePreloader);
document.addEventListener('DOMContentLoaded', hidePreloader);
setTimeout(hidePreloader, 3000); // 3-second safety fallback

// --- Dynamic Year in Footer ---
document.getElementById('year').textContent = new Date().getFullYear();

// --- Theme Toggle (Dark/Light Mode) ---
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const themeIcon = themeToggle.querySelector('i');

// Check local storage for theme
const currentTheme = localStorage.getItem('theme');
if (currentTheme === 'light') {
    body.classList.remove('dark-mode');
    themeIcon.classList.remove('fa-sun');
    themeIcon.classList.add('fa-moon');
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    if(body.classList.contains('dark-mode')) {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
        localStorage.setItem('theme', 'dark');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
        localStorage.setItem('theme', 'light');
    }
});

// --- Hamburger Menu Options ---
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// --- Sticky Navbar & Back To Top Button ---
const navbar = document.querySelector('.navbar');
const backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('sticky');
    } else {
        navbar.classList.remove('sticky');
    }

    if (window.scrollY > 300) {
        backToTopBtn.classList.add('active');
    } else {
        backToTopBtn.classList.remove('active');
    }
});

// --- Scroll Spy (Active Links) ---
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// --- Typing Animation Effect ---
const words = ["Developer", "Programmer", "Tech Enthusiast"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingSpan = document.querySelector(".typing-text");

function type() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        typingSpan.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingSpan.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = 100;
    
    if (isDeleting) {
        typeSpeed /= 2;
    }

    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 2000; // pause at end of word
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500; // pause before next word
    }

    setTimeout(type, typeSpeed);
}

// Start typing animation on load safely
if(typingSpan) {
    setTimeout(type, 1000);
}

// --- Scroll Animations (Reveal & Skill Bars) ---
const reveals = document.querySelectorAll('.reveal');
const progressBars = document.querySelectorAll('.progress');
let skillsAnimated = false;

function revealElements() {
    const windowHeight = window.innerHeight;
    const elementVisible = 100;

    // Check reveals
    reveals.forEach(reveal => {
        const elementTop = reveal.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
            reveal.classList.add('active');
        }
    });

    // Check skills section to animate bars
    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
        const skillTop = skillsSection.getBoundingClientRect().top;
        if (skillTop < windowHeight - elementVisible && !skillsAnimated) {
            progressBars.forEach(bar => {
                bar.style.width = bar.getAttribute('data-width');
            });
            skillsAnimated = true;
        }
    }
}

window.addEventListener('scroll', revealElements);
// Trigger once on load
revealElements();

// --- Contact Form Validation ---
const contactForm = document.getElementById('contact-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const msgInput = document.getElementById('message');

const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const msgError = document.getElementById('msg-error');
const formSuccess = document.getElementById('form-success');

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

if(contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;
        
        // Validation Reset
        nameError.style.display = 'none';
        emailError.style.display = 'none';
        msgError.style.display = 'none';
        formSuccess.style.display = 'none';

        if (nameInput.value.trim() === '') {
            nameError.style.display = 'block';
            isValid = false;
        }

        if (emailInput.value.trim() === '') {
            emailError.textContent = "Email is required";
            emailError.style.display = 'block';
            isValid = false;
        } else if (!validateEmail(emailInput.value.trim())) {
            emailError.textContent = "Please enter a valid email";
            emailError.style.display = 'block';
            isValid = false;
        }

        if (msgInput.value.trim() === '') {
            msgError.style.display = 'block';
            isValid = false;
        }

        if (isValid) {
            // Simulate form submission here
            formSuccess.style.display = 'block';
            contactForm.reset();
            
            setTimeout(() => {
                formSuccess.style.display = 'none';
            }, 5000);
        }
    });
}

