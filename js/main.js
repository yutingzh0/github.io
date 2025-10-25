// Main JavaScript for Academic Personal Website
// Handles smooth scrolling, animations, and interactive features

class AcademicWebsite {
    constructor() {
        this.init();
    }

    init() {
        this.setupSmoothScrolling();
        this.setupBackToTop();
        this.setupFadeInAnimations();
        this.setupMobileMenu();
        this.setupActiveNavigation();
        this.setupContactForm();
        this.setupPublicationFilters();
        this.setupBlogFilters();
        this.setupSearch();
        this.setupCopyEmail();
        this.setupCollapsibleAbstracts();
        this.initTypedEffect();
    }

    // Smooth scrolling for anchor links
    setupSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // Back to top button functionality
    setupBackToTop() {
        const backToTopBtn = document.querySelector('.back-to-top');
        if (!backToTopBtn) return;

        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Fade in animations on scroll
    setupFadeInAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.fade-in').forEach(el => {
            observer.observe(el);
        });
    }

    // Mobile menu toggle
    setupMobileMenu() {
        const mobileToggle = document.querySelector('.mobile-menu-toggle');
        const navbarNav = document.querySelector('.navbar-nav');
        
        if (!mobileToggle || !navbarNav) return;

        mobileToggle.addEventListener('click', () => {
            navbarNav.classList.toggle('active');
            mobileToggle.innerHTML = navbarNav.classList.contains('active') ? '✕' : '☰';
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navbarNav.contains(e.target) && !mobileToggle.contains(e.target)) {
                navbarNav.classList.remove('active');
                mobileToggle.innerHTML = '☰';
            }
        });
    }

    // Active navigation highlighting
    setupActiveNavigation() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.navbar-nav a');

        window.addEventListener('scroll', () => {
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 100;
                const sectionHeight = section.clientHeight;
                if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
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
    }

    // Contact form handling
    setupContactForm() {
        const contactForm = document.querySelector('.contact-form');
        if (!contactForm) return;

        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            // Show loading state
            submitBtn.innerHTML = '<span class="loading"></span> Sending...';
            submitBtn.disabled = true;

            // Simulate form submission (replace with actual endpoint)
            setTimeout(() => {
                this.showNotification('Message sent successfully!', 'success');
                contactForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }

    // Publication filters
    setupPublicationFilters() {
        const filterBtns = document.querySelectorAll('.publication-filter');
        const publicationItems = document.querySelectorAll('.publication-item');

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;
                
                // Update active button
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Filter publications
                publicationItems.forEach(item => {
                    if (filter === 'all' || item.dataset.category === filter) {
                        item.style.display = 'block';
                        item.classList.add('fade-in');
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }

    // Blog post filters
    setupBlogFilters() {
        const filterBtns = document.querySelectorAll('.filter-btn');
        const blogPosts = document.querySelectorAll('.blog-post-card');

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;
                
                // Update active button
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Filter blog posts
                blogPosts.forEach(post => {
                    if (filter === 'all' || post.dataset.category === filter) {
                        post.style.display = 'block';
                        post.classList.add('fade-in');
                    } else {
                        post.style.display = 'none';
                    }
                });
            });
        });
    }

    // Search functionality
    setupSearch() {
        const searchInput = document.querySelector('.search-input');
        const searchableItems = document.querySelectorAll('[data-searchable]');

        if (!searchInput) return;

        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            
            searchableItems.forEach(item => {
                const text = item.textContent.toLowerCase();
                if (text.includes(searchTerm)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    }

    // Copy email to clipboard
    setupCopyEmail() {
        const copyEmailBtn = document.querySelector('.copy-email');
        if (!copyEmailBtn) return;

        copyEmailBtn.addEventListener('click', async () => {
            const email = copyEmailBtn.dataset.email;
            
            try {
                await navigator.clipboard.writeText(email);
                this.showNotification('Email copied to clipboard!', 'success');
            } catch (err) {
                // Fallback for older browsers
                const textArea = document.createElement('textarea');
                textArea.value = email;
                document.body.appendChild(textArea);
                textArea.select();
                document.execCommand('copy');
                document.body.removeChild(textArea);
                this.showNotification('Email copied to clipboard!', 'success');
            }
        });
    }

    // Collapsible abstracts for publications
    setupCollapsibleAbstracts() {
        const abstractToggles = document.querySelectorAll('.abstract-toggle');
        
        abstractToggles.forEach(toggle => {
            toggle.addEventListener('click', (e) => {
                e.preventDefault();
                const abstract = toggle.nextElementSibling;
                const isVisible = abstract.style.display === 'block';
                
                if (isVisible) {
                    abstract.style.display = 'none';
                    toggle.textContent = 'Show Abstract';
                } else {
                    abstract.style.display = 'block';
                    toggle.textContent = 'Hide Abstract';
                }
            });
        });
    }

    // Initialize typed effect for hero subtitle
    initTypedEffect() {
        const typedElement = document.querySelector('.typed-text');
        if (!typedElement) return;

        const texts = [
            'PhD Student at University of Washington',
            'Psycholinguistics & Neurolinguistics Researcher',
            'Sign Language Linguistics Specialist',
            'Neuroimaging & MEG Researcher'
        ];

        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        const typeText = () => {
            const currentText = texts[textIndex];
            
            if (isDeleting) {
                typedElement.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typedElement.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
            }

            let typeSpeed = isDeleting ? 50 : 100;

            if (!isDeleting && charIndex === currentText.length) {
                typeSpeed = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                typeSpeed = 500;
            }

            setTimeout(typeText, typeSpeed);
        };

        typeText();
    }

    // Utility function to show notifications
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Style the notification
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '1rem 1.5rem',
            borderRadius: '8px',
            color: 'white',
            fontWeight: '500',
            zIndex: '10000',
            transform: 'translateX(100%)',
            transition: 'transform 0.3s ease'
        });

        // Set background color based on type
        const colors = {
            success: '#48BB78',
            error: '#F56565',
            warning: '#ED8936',
            info: '#4299E1'
        };
        notification.style.backgroundColor = colors[type] || colors.info;

        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new AcademicWebsite();
});

// Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Preload critical images
function preloadImages() {
    const criticalImages = [
        'images/profile-photo-placeholder.jpg',
        'images/og-image.png'
    ];

    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// Initialize preloading
preloadImages();

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Page is hidden, pause any animations or heavy operations
        console.log('Page hidden - pausing animations');
    } else {
        // Page is visible, resume operations
        console.log('Page visible - resuming animations');
    }
});

// Error handling for missing images
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', () => {
        img.style.display = 'none';
        console.warn(`Failed to load image: ${img.src}`);
    });
});

// Console welcome message
console.log('%c👋 Welcome to Yuting Zhang\'s Academic Website!', 'color: #4C51BF; font-size: 16px; font-weight: bold;');
console.log('Built with modern web technologies and optimized for performance.');
console.log('Feel free to explore the code and reach out with any questions!');