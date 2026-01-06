// Tab switching functionality
const tabButtons = document.querySelectorAll('.tab-button');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      
        tabButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
         tabContents.forEach(content => content.classList.remove('active'));
         const tabId = button.getAttribute('data-tab');
        document.getElementById(tabId).classList.add('active');
    });
});

// Testimonial slider functionality with auto-scroll and indicators
const testimonialCards = document.querySelector('.testimonial-cards');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
let currentIndex = 0;
const totalCards = document.querySelectorAll('.testimonial-card').length;
let autoScrollInterval;

// Create indicators
const sliderIndicators = document.createElement('div');
sliderIndicators.className = 'slider-indicators';
for (let i = 0; i < totalCards; i++) {
    const indicator = document.createElement('div');
    indicator.className = 'slider-indicator';
    indicator.addEventListener('click', () => goToSlide(i));
    sliderIndicators.appendChild(indicator);
}
document.querySelector('.testimonial-slider').appendChild(sliderIndicators);

function updateSlider() {
    const cardWidth = document.querySelector('.testimonial-card').offsetWidth + 32; 
    testimonialCards.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
    
    document.querySelectorAll('.slider-indicator').forEach((indicator, index) => {
        indicator.classList.toggle('active', index === currentIndex);
    });
}

function goToSlide(index) {
    currentIndex = index;
    updateSlider();
    resetAutoScroll();
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % totalCards;
    updateSlider();
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + totalCards) % totalCards;
    updateSlider();
}

function startAutoScroll() {
    autoScrollInterval = setInterval(nextSlide, 5000); 
}

function resetAutoScroll() {
    clearInterval(autoScrollInterval);
    startAutoScroll();
}

prevBtn.addEventListener('click', () => {
    prevSlide();
    resetAutoScroll();
});

nextBtn.addEventListener('click', () => {
    nextSlide();
    resetAutoScroll();
});

// Initialize
updateSlider();
startAutoScroll();

// Pause auto-scroll on hover
document.querySelector('.testimonial-slider').addEventListener('mouseenter', () => {
    clearInterval(autoScrollInterval);
});

document.querySelector('.testimonial-slider').addEventListener('mouseleave', () => {
    startAutoScroll();
});

// FAQ toggle functionality
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const answer = question.nextElementSibling;
        const icon = question.querySelector('.faq-icon');
        
        // Toggle answer visibility
        if (answer.style.display === 'block') {
            answer.style.display = 'none';
            icon.style.transform = 'rotate(0deg)';
        } else {
            answer.style.display = 'block';
            icon.style.transform = 'rotate(45deg)';
        }
    });
});

// Contact form submission
const contactForm = document.getElementById('contactForm');
const successMessage = document.getElementById('successMessage');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // Simulate form submission (replace with actual submission logic)
    successMessage.style.display = 'block';
    contactForm.reset();
    setTimeout(() => {
        successMessage.style.display = 'none';
    }, 3000);
});

// Mobile menu toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');

mobileMenuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenuToggle.querySelector('i').classList.toggle('fa-times');
    mobileMenuToggle.querySelector('i').classList.toggle('fa-bars');
});

// Add hover effect for support cards (additional JS enhancement)
const supportCards = document.querySelectorAll('.support-card');

supportCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.05)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// Smooth scrolling for navigation links and CTA buttons
const navLinksAll = document.querySelectorAll('.nav-links a[href^="#"]');

navLinksAll.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        
        // Special handling for franchise sub-links
        if (targetId === '#pre-opening' || targetId === '#ongoing' || targetId === '#marketing') {
            // Scroll to franchise section
            const franchiseSection = document.getElementById('franchise');
            const offsetTop = franchiseSection.offsetTop - 70; // Account for fixed navbar
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            
            // Activate the corresponding tab
            const tabMap = {
                '#pre-opening': 'pre-opening',
                '#ongoing': 'ongoing',
                '#marketing': 'marketing'
            };
            const tabId = tabMap[targetId];
            
           
            tabButtons.forEach(btn => btn.classList.remove('active'));
        
            const targetButton = document.querySelector(`[data-tab="${tabId}"]`);
            if (targetButton) {
                targetButton.classList.add('active');
            }
            
            tabContents.forEach(content => content.classList.remove('active'));
            document.getElementById(tabId).classList.add('active');
        } else {
    
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
        
        // Close mobile menu if open
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            mobileMenuToggle.querySelector('i').classList.remove('fa-times');
            mobileMenuToggle.querySelector('i').classList.add('fa-bars');
        }
    });
});

// CTA button functionality
const learnMoreBtn = document.querySelector('.hero .cta-buttons button:first-child'); // Learn More
const getStartedBtn = document.querySelector('.hero .cta-buttons button:last-child'); // Get Started
const contactUsBtn = document.querySelector('.navbar .cta-buttons button:first-child'); // Contact Us
const applyNowBtn = document.querySelector('.navbar .cta-buttons button:last-child'); // Apply Now

// Learn More: Scroll to Franchise section
learnMoreBtn.addEventListener('click', () => {
    const franchiseSection = document.getElementById('franchise');
    const offsetTop = franchiseSection.offsetTop - 70;
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });
});

// Get Started and Apply Now: Scroll to Contact Form
getStartedBtn.addEventListener('click', () => {
    const contactSection = document.querySelector('.contact-form');
    const offsetTop = contactSection.offsetTop - 70;
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });
});

applyNowBtn.addEventListener('click', () => {
    const contactSection = document.querySelector('.contact-form');
    const offsetTop = contactSection.offsetTop - 70;
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });
});

// Contact Us: Scroll to Contact Form
contactUsBtn.addEventListener('click', () => {
    const contactSection = document.querySelector('.contact-form');
    const offsetTop = contactSection.offsetTop - 70;
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });
});