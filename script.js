// ==================== GLOBAL STATE ====================
let currentGalleryEvent = null;
let currentGalleryIndex = 0;
const eventGalleries = {
    'wealth-retreat': [
        { img: 'assets/events/wealth-retreat-1.jpg', title: 'Wealth Mastery Retreat' },
        { img: 'assets/events/wealth-retreat-2.jpg', title: 'Wealth Mastery Retreat' },
        { img: 'assets/events/wealth-retreat-3.jpg', title: 'Wealth Mastery Retreat' }
    ],
    'meetups': [
        { img: 'assets/events/meetups-1.jpg', title: 'CryptoTrybe Meetups' },
        { img: 'assets/events/meetups-2.jpg', title: 'CryptoTrybe Meetups' },
        { img: 'assets/events/meetups-3.jpg', title: 'CryptoTrybe Meetups' }
    ],
    'crypto-city': [
        { img: 'assets/events/crypto-city-1.jpg', title: 'Crypto In The City' },
        { img: 'assets/events/crypto-city-2.jpg', title: 'Crypto In The City' },
        { img: 'assets/events/crypto-city-3.jpg', title: 'Crypto In The City' }
    ],
    'training': [
        { img: 'assets/events/training-1.jpg', title: 'CryptoTrybe Intensive Training' },
        { img: 'assets/events/training-2.jpg', title: 'CryptoTrybe Intensive Training' },
        { img: 'assets/events/training-3.jpg', title: 'CryptoTrybe Intensive Training' }
    ],
    'popcorn': [
        { img: 'assets/events/popcorn-1.jpg', title: 'Popcorn & Protocol' },
        { img: 'assets/events/popcorn-2.jpg', title: 'Popcorn & Protocol' },
        { img: 'assets/events/popcorn-3.jpg', title: 'Popcorn & Protocol' }
    ],
    'moon-mission': [
        { img: 'assets/events/crypto-city-1.jpg', title: 'Moon Mission' },
        { img: 'assets/events/crypto-city-2.jpg', title: 'Moon Mission' },
        { img: 'assets/events/crypto-city-3.jpg', title: 'Moon Mission' }
    ]
};

// ==================== DOM ELEMENTS ====================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const galleryModal = document.getElementById('eventGallery');
const contactForm = document.getElementById('contactForm');
const heroImages = document.querySelectorAll('.hero-bg-image');

// ==================== HAMBURGER MENU ==================== 
if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// ==================== SMOOTH SCROLLING ====================
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            scrollToSection(href.substring(1));
        }
    });
});

// ==================== ACTIVE NAV LINK HIGHLIGHTING ====================
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ==================== HERO BACKGROUND IMAGE ROTATION ====================
let currentImageIndex = 0;

function rotateHeroImages() {
    heroImages.forEach(img => img.classList.remove('active'));
    currentImageIndex = (currentImageIndex + 1) % heroImages.length;
    heroImages[currentImageIndex].classList.add('active');
}

setInterval(rotateHeroImages, 5000);

// Expose toggleFaq function globally
function toggleFaq(button) {
    const faqItem = button.closest('.faq-item');
    faqItem.classList.toggle('active');
}

// ==================== EVENT GALLERY MODAL ====================
function openEventGallery(eventId) {
    currentGalleryEvent = eventId;
    currentGalleryIndex = 0;

    const gallery = eventGalleries[eventId];
    if (!gallery) return;

    galleryModal.classList.add('active');
    displayGalleryImage();
    displayGalleryThumbnails();
}

function closeEventGallery() {
    galleryModal.classList.remove('active');
    currentGalleryEvent = null;
}

function displayGalleryImage() {
    if (!currentGalleryEvent) return;

    const gallery = eventGalleries[currentGalleryEvent];
    const image = gallery[currentGalleryIndex];

    document.getElementById('galleryImage').src = image.img;
    document.getElementById('galleryTitle').textContent = image.title;
    document.getElementById('galleryCounter').textContent = 
        `${currentGalleryIndex + 1} / ${gallery.length}`;

    // Update thumbnail highlighting
    document.querySelectorAll('.gallery-thumbnail').forEach((thumb, index) => {
        thumb.classList.toggle('active', index === currentGalleryIndex);
    });
}

function displayGalleryThumbnails() {
    const gallery = eventGalleries[currentGalleryEvent];
    const thumbnailContainer = document.getElementById('galleryThumbnails');
    thumbnailContainer.innerHTML = '';

    gallery.forEach((image, index) => {
        const thumb = document.createElement('img');
        thumb.src = image.img;
        thumb.alt = `Thumbnail ${index + 1}`;
        thumb.className = 'gallery-thumbnail' + (index === currentGalleryIndex ? ' active' : '');
        thumb.addEventListener('click', () => {
            currentGalleryIndex = index;
            displayGalleryImage();
        });
        thumbnailContainer.appendChild(thumb);
    });
}

function nextGalleryImage() {
    if (!currentGalleryEvent) return;
    const gallery = eventGalleries[currentGalleryEvent];
    currentGalleryIndex = (currentGalleryIndex + 1) % gallery.length;
    displayGalleryImage();
}

function prevGalleryImage() {
    if (!currentGalleryEvent) return;
    const gallery = eventGalleries[currentGalleryEvent];
    currentGalleryIndex = (currentGalleryIndex - 1 + gallery.length) % gallery.length;
    displayGalleryImage();
}

// Close gallery on outside click
galleryModal.addEventListener('click', (e) => {
    if (e.target === galleryModal) {
        closeEventGallery();
    }
});

// Keyboard navigation for gallery
document.addEventListener('keydown', (e) => {
    if (!galleryModal.classList.contains('active')) return;

    if (e.key === 'ArrowRight') nextGalleryImage();
    if (e.key === 'ArrowLeft') prevGalleryImage();
    if (e.key === 'Escape') closeEventGallery();
});

// ==================== FORM HANDLING ====================
function handleFormSubmit(e) {
    e.preventDefault();

    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);

    // Simulate form submission
    console.log('Form submitted:', data);

    // Show success message
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.style.cssText = `
        position: fixed;
        top: 100px;
        right: 40px;
        background: var(--primary-green);
        color: #000;
        padding: 20px 30px;
        border-radius: 50px;
        font-weight: 600;
        z-index: 9999;
        animation: slideUp 0.5s ease;
    `;
    successMessage.textContent = 'Message sent successfully! We\'ll get back to you soon. 🚀';
    document.body.appendChild(successMessage);

    // Clear form
    contactForm.reset();

    // Remove success message after 4 seconds
    setTimeout(() => {
        successMessage.style.animation = 'fadeOut 0.5s ease';
        setTimeout(() => successMessage.remove(), 500);
    }, 4000);
}

if (contactForm) {
    contactForm.addEventListener('submit', handleFormSubmit);
}

// ==================== SCROLL ANIMATIONS ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe cards for animation
document.querySelectorAll('.glass-card').forEach(card => {
    card.style.opacity = '0';
    observer.observe(card);
});

// ==================== RESPONSIVE ADJUSTMENTS ====================
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        navMenu.classList.remove('active');
        hamburger?.classList.remove('active');
    }
});

// ==================== INITIALIZATION ====================
function initFaqAccordion() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', (e) => {
            e.preventDefault();
            const faqItem = question.closest('.faq-item');
            const isActive = faqItem.classList.contains('active');

            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
            });

            if (!isActive) {
                faqItem.classList.add('active');
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    console.log('CryptoTrybe website loaded successfully! 🚀');
    initFaqAccordion();
    if (heroImages.length > 0) {
        heroImages[0].classList.add('active');
    }
});

if (document.readyState !== 'loading') {
    initFaqAccordion();
}
