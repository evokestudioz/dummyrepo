// Aneesh Upasana Studio - Enhanced Interactive Functionality

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initMobileMenu();
    initSmoothScrolling();
    initTestimonialsSlider();
    initContactForm();
    initHeaderScrollEffect();
    initPortfolioEffects();
    initServiceCards();
    initHeroCarousel();
    initPortfolioPage();
    initLightbox();
    addMobileMenuStyles();
});

// Portfolio data for the portfolio page
const portfolioData = [
    {
        url: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop",
        title: "Traditional Wedding Ceremony",
        category: "wedding"
    },
    {
        url: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&h=600&fit=crop",
        title: "Elegant Wedding Portrait",
        category: "wedding"
    },
    {
        url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&h=600&fit=crop",
        title: "Wedding Reception Moments",
        category: "wedding"
    },
    {
        url: "https://images.unsplash.com/photo-1554774853-aae0a22c8aa4?w=800&h=600&fit=crop",
        title: "Professional Headshot",
        category: "portrait"
    },
    {
        url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop",
        title: "Corporate Portrait Session",
        category: "portrait"
    },
    {
        url: "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=800&h=600&fit=crop",
        title: "Artistic Portrait",
        category: "portrait"
    },
    {
        url: "https://images.unsplash.com/photo-1582810011649-5ad5b3ece4b8?w=800&h=600&fit=crop",
        title: "Product Photography",
        category: "commercial"
    },
    {
        url: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
        title: "Brand Photography",
        category: "commercial"
    },
    {
        url: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=800&h=600&fit=crop",
        title: "Family Portrait Session",
        category: "family"
    },
    {
        url: "https://images.unsplash.com/photo-1609220136736-443140cffec6?w=800&h=600&fit=crop",
        title: "Children Photography",
        category: "family"
    },
    {
        url: "https://images.unsplash.com/photo-1489367874814-f5d040621dd8?w=800&h=600&fit=crop",
        title: "Fashion Photography",
        category: "fashion"
    },
    {
        url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&h=600&fit=crop",
        title: "Editorial Fashion",
        category: "fashion"
    }
];

// Hero Carousel Functionality
function initHeroCarousel() {
    const carousel = document.getElementById('heroCarousel');
    const slides = carousel ? carousel.querySelectorAll('.carousel__slide') : [];
    const dots = document.querySelectorAll('.carousel__dot');
    
    if (slides.length === 0 || dots.length === 0) return;
    
    let currentSlide = 0;
    let autoPlayInterval;
    
    // Auto-play functionality
    function startAutoPlay() {
        autoPlayInterval = setInterval(() => {
            nextSlide();
        }, 4000);
    }
    
    function stopAutoPlay() {
        if (autoPlayInterval) {
            clearInterval(autoPlayInterval);
        }
    }
    
    function showSlide(index) {
        // Remove active class from all slides and dots
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
        currentSlide = index;
    }
    
    function nextSlide() {
        const nextIndex = (currentSlide + 1) % slides.length;
        showSlide(nextIndex);
    }
    
    function prevSlide() {
        const prevIndex = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(prevIndex);
    }
    
    // Add click handlers to dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            showSlide(index);
            stopAutoPlay();
            setTimeout(startAutoPlay, 2000); // Restart auto-play after 2 seconds
        });
    });
    
    // Pause auto-play on hover
    carousel.addEventListener('mouseenter', stopAutoPlay);
    carousel.addEventListener('mouseleave', startAutoPlay);
    
    // Start auto-play
    startAutoPlay();
}

// Page Navigation - Global functions
window.showPortfolioPage = function() {
    const mainPage = document.getElementById('mainPage');
    const portfolioPage = document.getElementById('portfolioPage');
    
    if (mainPage && portfolioPage) {
        mainPage.classList.remove('active');
        portfolioPage.classList.add('active');
        window.scrollTo(0, 0);
        populatePortfolioPage();
    }
}

window.showMainPage = function() {
    const mainPage = document.getElementById('mainPage');
    const portfolioPage = document.getElementById('portfolioPage');
    
    if (mainPage && portfolioPage) {
        portfolioPage.classList.remove('active');
        mainPage.classList.add('active');
        window.scrollTo(0, 0);
    }
}

// Global lightbox functions
window.openLightbox = function(imageSrc, title) {
    const lightbox = document.getElementById('lightboxModal');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxTitle = document.getElementById('lightboxTitle');
    
    if (lightbox && lightboxImage && lightboxTitle) {
        lightboxImage.src = imageSrc;
        lightboxImage.alt = title;
        lightboxTitle.textContent = title;
        
        lightbox.classList.remove('hidden');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
}

window.closeLightbox = function() {
    const lightbox = document.getElementById('lightboxModal');
    
    if (lightbox) {
        lightbox.classList.add('hidden');
        document.body.style.overflow = ''; // Restore scrolling
    }
}

// Portfolio Page Functionality
function initPortfolioPage() {
    // This will be called when portfolio page is shown
    setTimeout(() => {
        const filterButtons = document.querySelectorAll('.filter-btn');
        
        filterButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Add active class to clicked button
                this.classList.add('active');
                
                const category = this.dataset.category;
                filterPortfolioItems(category);
            });
        });
    }, 100);
}

function populatePortfolioPage() {
    const grid = document.getElementById('portfolioPageGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    portfolioData.forEach(item => {
        const portfolioItem = document.createElement('div');
        portfolioItem.className = `portfolio-page__item`;
        portfolioItem.dataset.category = item.category;
        
        portfolioItem.innerHTML = `
            <img src="${item.url}" alt="${item.title}" loading="lazy">
            <div class="portfolio-page__overlay">
                <h4 class="portfolio-page__item-title">${item.title}</h4>
                <span class="portfolio-page__item-category">${item.category}</span>
            </div>
        `;
        
        // Add click handler
        portfolioItem.addEventListener('click', () => {
            openLightbox(item.url, item.title);
        });
        
        grid.appendChild(portfolioItem);
    });
    
    // Reinitialize filter buttons
    initPortfolioPageFilters();
}

function initPortfolioPageFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        // Remove existing listeners
        const newButton = button.cloneNode(true);
        button.parentNode.replaceChild(newButton, button);
        
        newButton.addEventListener('click', function(e) {
            e.preventDefault();
            // Remove active class from all buttons
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const category = this.dataset.category;
            filterPortfolioItems(category);
        });
    });
}

function filterPortfolioItems(category) {
    const items = document.querySelectorAll('.portfolio-page__item');
    
    items.forEach(item => {
        if (category === 'all' || item.dataset.category === category) {
            item.style.display = 'block';
            // Add fade-in animation
            item.style.opacity = '0';
            setTimeout(() => {
                item.style.opacity = '1';
            }, 50);
        } else {
            item.style.display = 'none';
        }
    });
}

// Lightbox Functionality
function initLightbox() {
    const lightbox = document.getElementById('lightboxModal');
    
    // Close lightbox when clicking outside image
    if (lightbox) {
        lightbox.addEventListener('click', function(e) {
            if (e.target === this || e.target.classList.contains('lightbox__overlay')) {
                closeLightbox();
            }
        });
        
        // Close lightbox with Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && !lightbox.classList.contains('hidden')) {
                closeLightbox();
            }
        });
    }
}

// Mobile Menu Functionality
function initMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const nav = document.getElementById('nav');
    
    if (mobileMenuToggle && nav) {
        mobileMenuToggle.addEventListener('click', function() {
            nav.classList.toggle('nav--open');
            mobileMenuToggle.classList.toggle('mobile-menu-toggle--open');
        });
        
        // Close menu when clicking on nav links (mobile)
        const navLinks = nav.querySelectorAll('.nav__link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                nav.classList.remove('nav--open');
                mobileMenuToggle.classList.remove('mobile-menu-toggle--open');
            });
        });
    }
}

// Smooth Scrolling for Navigation Links
function initSmoothScrolling() {
    // Get all navigation links that start with #
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // Only prevent default for anchor links, not for page navigation
            if (targetId && targetId.startsWith('#')) {
                e.preventDefault();
                
                // Handle special case for #home - scroll to top and show main page
                if (targetId === '#home') {
                    showMainPage();
                    setTimeout(() => {
                        window.scrollTo({
                            top: 0,
                            behavior: 'smooth'
                        });
                    }, 100);
                    return;
                }
                
                // Make sure we're on the main page
                const mainPage = document.getElementById('mainPage');
                const portfolioPage = document.getElementById('portfolioPage');
                
                if (portfolioPage && portfolioPage.classList.contains('active')) {
                    showMainPage();
                    setTimeout(() => {
                        scrollToSection(targetId);
                    }, 100);
                } else {
                    scrollToSection(targetId);
                }
            }
        });
    });
}

function scrollToSection(targetId) {
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
        const header = document.querySelector('.header');
        const headerHeight = header ? header.offsetHeight : 80;
        const targetPosition = targetSection.offsetTop - headerHeight - 20;
        
        window.scrollTo({
            top: Math.max(0, targetPosition),
            behavior: 'smooth'
        });
    }
}

// Testimonials Slider
function initTestimonialsSlider() {
    const slider = document.getElementById('testimonialsSlider');
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');
    const testimonials = slider ? slider.querySelectorAll('.testimonial') : [];
    
    if (!slider || !prevBtn || !nextBtn || testimonials.length === 0) {
        return;
    }
    
    let currentIndex = 0;
    
    // Show first testimonial
    showTestimonial(currentIndex);
    
    // Previous button
    prevBtn.addEventListener('click', function() {
        currentIndex = currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1;
        showTestimonial(currentIndex);
    });
    
    // Next button
    nextBtn.addEventListener('click', function() {
        currentIndex = currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1;
        showTestimonial(currentIndex);
    });
    
    // Auto-slide every 6 seconds
    setInterval(function() {
        currentIndex = currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1;
        showTestimonial(currentIndex);
    }, 6000);
    
    function showTestimonial(index) {
        testimonials.forEach((testimonial, i) => {
            if (i === index) {
                testimonial.classList.add('active');
            } else {
                testimonial.classList.remove('active');
            }
        });
    }
}

// Contact Form Handling
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form elements
        const nameField = document.getElementById('name');
        const emailField = document.getElementById('email');
        const messageField = document.getElementById('message');
        
        // Get values
        const name = nameField ? nameField.value.trim() : '';
        const email = emailField ? emailField.value.trim() : '';
        const message = messageField ? messageField.value.trim() : '';
        
        // Clear previous error states
        clearFieldErrors();
        
        let hasErrors = false;
        
        // Validate required fields
        if (!name) {
            showFieldError(nameField, 'Name is required');
            hasErrors = true;
        }
        
        if (!email) {
            showFieldError(emailField, 'Email is required');
            hasErrors = true;
        } else if (!isValidEmail(email)) {
            showFieldError(emailField, 'Please enter a valid email address');
            hasErrors = true;
        }
        
        if (!message) {
            showFieldError(messageField, 'Message is required');
            hasErrors = true;
        }
        
        if (hasErrors) {
            showNotification('Please fix the errors in the form.', 'error');
            return;
        }
        
        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        // Simulate form submission
        setTimeout(function() {
            showNotification('Thank you for your message! We\'ll get back to you soon.', 'success');
            contactForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });
}

// Header Scroll Effect
function initHeaderScrollEffect() {
    const header = document.querySelector('.header');
    
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                header.classList.add('header--scrolled');
            } else {
                header.classList.remove('header--scrolled');
            }
        });
    }
}

// Portfolio Hover Effects
function initPortfolioEffects() {
    const portfolioItems = document.querySelectorAll('.portfolio__item');
    
    portfolioItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.classList.add('portfolio__item--hovered');
        });
        
        item.addEventListener('mouseleave', function() {
            this.classList.remove('portfolio__item--hovered');
        });
    });
}

// Service Card Click Handlers
function initServiceCards() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        const link = card.querySelector('.service-card__link');
        if (link) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                const titleElement = card.querySelector('.service-card__title');
                const serviceName = titleElement ? titleElement.textContent : 'this service';
                
                showNotification(`Interested in ${serviceName}? Please fill out the contact form below!`, 'info');
                
                // Make sure we're on main page first
                showMainPage();
                
                // Scroll to contact section
                setTimeout(() => {
                    const contactSection = document.getElementById('contact');
                    if (contactSection) {
                        const header = document.querySelector('.header');
                        const headerHeight = header ? header.offsetHeight : 80;
                        const targetPosition = contactSection.offsetTop - headerHeight - 20;
                        
                        window.scrollTo({
                            top: Math.max(0, targetPosition),
                            behavior: 'smooth'
                        });
                    }
                }, 500);
            });
        }
    });
}

// Form validation helper functions
function showFieldError(field, message) {
    if (!field) return;
    
    // Remove existing error
    const existingError = field.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
    
    // Add error class to field
    field.classList.add('form-control--error');
    
    // Create error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
        color: #ef4444;
        font-size: 12px;
        margin-top: 4px;
        display: block;
    `;
    
    // Insert after field
    field.parentNode.appendChild(errorDiv);
}

function clearFieldErrors() {
    // Remove error classes
    const errorFields = document.querySelectorAll('.form-control--error');
    errorFields.forEach(field => {
        field.classList.remove('form-control--error');
    });
    
    // Remove error messages
    const errorMessages = document.querySelectorAll('.field-error');
    errorMessages.forEach(error => {
        error.remove();
    });
}

// Utility Functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.innerHTML = `
        <div class="notification__content">
            <span class="notification__message">${message}</span>
            <button class="notification__close" onclick="this.parentElement.parentElement.remove()">&times;</button>
        </div>
    `;
    
    // Add styles for notification
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        z-index: 10000;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 16px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        max-width: 400px;
        animation: slideInRight 0.3s ease-out;
        font-family: var(--font-sans, 'Inter', sans-serif);
    `;
    
    // Add notification styles to head if not already added
    if (!document.querySelector('#notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            .notification__content {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 16px;
            }
            
            .notification__close {
                background: none;
                border: none;
                color: white;
                font-size: 20px;
                cursor: pointer;
                padding: 0;
                width: 24px;
                height: 24px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                transition: background-color 0.2s;
            }
            
            .notification__close:hover {
                background-color: rgba(255, 255, 255, 0.2);
            }
            
            .form-control--error {
                border-color: #ef4444 !important;
                box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important;
            }
        `;
        document.head.appendChild(styles);
    }
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(function() {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

function getNotificationColor(type) {
    switch (type) {
        case 'success':
            return '#22c55e';
        case 'error':
            return '#ef4444';
        case 'warning':
            return '#f59e0b';
        case 'info':
        default:
            return '#3b82f6';
    }
}

// Add mobile menu styles
function addMobileMenuStyles() {
    if (document.querySelector('#mobile-menu-styles')) return;
    
    const styles = document.createElement('style');
    styles.id = 'mobile-menu-styles';
    styles.textContent = `
        .nav--open {
            display: block !important;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: white;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            border-radius: 0 0 12px 12px;
        }
        
        .nav--open .nav__list {
            flex-direction: column;
            padding: 20px;
            gap: 16px;
        }
        
        .mobile-menu-toggle--open span:nth-child(1) {
            transform: rotate(45deg) translate(6px, 6px);
        }
        
        .mobile-menu-toggle--open span:nth-child(2) {
            opacity: 0;
        }
        
        .mobile-menu-toggle--open span:nth-child(3) {
            transform: rotate(-45deg) translate(6px, -6px);
        }
        
        .header--scrolled {
            background: rgba(255, 255, 255, 0.98) !important;
            box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
        }
        
        @media (max-width: 768px) {
            .nav {
                display: none;
            }
        }
    `;
    document.head.appendChild(styles);
}