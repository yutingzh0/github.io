// Navigation JavaScript for Academic Website
// Handles navbar behavior, scroll effects, and page transitions

class NavigationManager {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.lastScrollY = window.scrollY;
        this.scrollDirection = 'up';
        this.init();
    }

    init() {
        this.setupNavbarScroll();
        this.setupPageTransitions();
        this.setupKeyboardNavigation();
        this.setupFocusManagement();
        this.setupBreadcrumbs();
    }

    // Handle navbar behavior on scroll
    setupNavbarScroll() {
        let scrollTimeout;
        
        window.addEventListener('scroll', () => {
            if (!this.navbar) return;

            const currentScrollY = window.scrollY;
            
            // Determine scroll direction
            this.scrollDirection = currentScrollY > this.lastScrollY ? 'down' : 'up';
            this.lastScrollY = currentScrollY;

            // Add scrolled class for styling
            if (currentScrollY > 50) {
                this.navbar.classList.add('scrolled');
            } else {
                this.navbar.classList.remove('scrolled');
            }

            // Hide/show navbar based on scroll direction
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                if (this.scrollDirection === 'down' && currentScrollY > 200) {
                    this.navbar.classList.add('navbar-hidden');
                } else {
                    this.navbar.classList.remove('navbar-hidden');
                }
            }, 100);
        });
    }

    // Handle page transitions and loading states
    setupPageTransitions() {
        const pageLinks = document.querySelectorAll('a[href$=".html"]');
        
        pageLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                // Skip if it's an external link or has special handling
                if (link.hasAttribute('target') || link.classList.contains('no-transition')) {
                    return;
                }

                e.preventDefault();
                this.navigateToPage(link.href);
            });
        });
    }

    // Navigate to page with loading animation
    navigateToPage(url) {
        // Create loading overlay
        const loadingOverlay = document.createElement('div');
        loadingOverlay.className = 'page-loading-overlay';
        Object.assign(loadingOverlay.style, {
            position: 'fixed',
            top: '0',
            left: '0',
            width: '100%',
            height: '100%',
            background: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(5px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: '10000',
            opacity: '0',
            transition: 'opacity 0.3s ease'
        });

        const loadingContent = document.createElement('div');
        loadingContent.innerHTML = `
            <div style="text-align: center;">
                <div class="loading-spinner" style="width: 50px; height: 50px; border: 4px solid #E2E8F0; border-top: 4px solid #4C51BF; border-radius: 50%; animation: spin 1s linear infinite; margin: 0 auto 1rem;"></div>
                <p style="color: #4A5568; font-weight: 500;">Loading page...</p>
            </div>
        `;

        loadingOverlay.appendChild(loadingContent);
        document.body.appendChild(loadingOverlay);

        // Fade in loading overlay
        requestAnimationFrame(() => {
            loadingOverlay.style.opacity = '1';
        });

        // Navigate after short delay for smooth transition
        setTimeout(() => {
            window.location.href = url;
        }, 300);
    }

    // Keyboard navigation support
    setupKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            // Skip if user is typing in an input
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
                return;
            }

            // Keyboard shortcuts
            switch (e.key) {
                case 'ArrowUp':
                    if (e.ctrlKey || e.metaKey) {
                        e.preventDefault();
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                    break;
                case 'ArrowDown':
                    if (e.ctrlKey || e.metaKey) {
                        e.preventDefault();
                        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                    }
                    break;
                case 'Escape':
                    // Close mobile menu if open
                    const mobileMenu = document.querySelector('.navbar-nav.active');
                    if (mobileMenu) {
                        mobileMenu.classList.remove('active');
                        const toggle = document.querySelector('.mobile-menu-toggle');
                        if (toggle) toggle.innerHTML = '☰';
                    }
                    break;
            }
        });
    }

    // Focus management for accessibility
    setupFocusManagement() {
        // Add focus indicators for keyboard navigation
        const focusableElements = document.querySelectorAll(
            'a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
        );

        focusableElements.forEach(element => {
            element.addEventListener('focus', () => {
                element.classList.add('keyboard-focus');
            });

            element.addEventListener('blur', () => {
                element.classList.remove('keyboard-focus');
            });
        });

        // Skip to main content link
        const skipLink = document.querySelector('.skip-link');
        if (skipLink) {
            skipLink.addEventListener('click', (e) => {
                e.preventDefault();
                const mainContent = document.querySelector('#main-content');
                if (mainContent) {
                    mainContent.focus();
                    mainContent.scrollIntoView({ behavior: 'smooth' });
                }
            });
        }
    }

    // Dynamic breadcrumb generation
    setupBreadcrumbs() {
        const breadcrumbContainer = document.querySelector('.breadcrumb-container');
        if (!breadcrumbContainer) return;

        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const pageTitle = this.getPageTitle(currentPage);
        
        const breadcrumbHTML = `
            <nav aria-label="Breadcrumb" class="breadcrumb">
                <ol>
                    <li><a href="index.html">Home</a></li>
                    <li aria-current="page">${pageTitle}</li>
                </ol>
            </nav>
        `;
        
        breadcrumbContainer.innerHTML = breadcrumbHTML;
    }

    // Get page title for breadcrumbs
    getPageTitle(filename) {
        const titles = {
            'index.html': 'Home',
            'research.html': 'Research',
            'publications.html': 'Publications',
            'blog.html': 'Blog',
            'cv.html': 'CV',
            'contact.html': 'Contact'
        };
        
        return titles[filename] || filename.replace('.html', '').replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    }

    // Smooth scroll to element
    scrollToElement(element, offset = 80) {
        if (!element) return;
        
        const elementTop = element.offsetTop - offset;
        window.scrollTo({
            top: elementTop,
            behavior: 'smooth'
        });
    }

    // Update page title dynamically
    updatePageTitle(newTitle) {
        document.title = `${newTitle} - Yuting Zhang`;
        
        // Update meta description if needed
        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription) {
            metaDescription.content = `Yuting Zhang - ${newTitle}. PhD Student studying psycholinguistics and neurolinguistics at University of Washington.`;
        }
    }

    // Handle external links
    setupExternalLinks() {
        const externalLinks = document.querySelectorAll('a[href^="http"]');
        
        externalLinks.forEach(link => {
            // Skip if it's the same domain
            if (link.hostname === window.location.hostname) return;
            
            link.setAttribute('target', '_blank');
            link.setAttribute('rel', 'noopener noreferrer');
            
            // Add visual indicator for external links
            if (!link.querySelector('.external-icon')) {
                const icon = document.createElement('span');
                icon.className = 'external-icon';
                icon.innerHTML = '↗';
                icon.style.marginLeft = '0.25rem';
                icon.style.fontSize = '0.8em';
                link.appendChild(icon);
            }
        });
    }

    // Track page views (basic analytics)
    trackPageView() {
        const page = window.location.pathname;
        const timestamp = new Date().toISOString();
        
        // Store in localStorage for basic analytics
        const pageViews = JSON.parse(localStorage.getItem('pageViews') || '[]');
        pageViews.push({ page, timestamp });
        
        // Keep only last 100 views
        if (pageViews.length > 100) {
            pageViews.splice(0, pageViews.length - 100);
        }
        
        localStorage.setItem('pageViews', JSON.stringify(pageViews));
    }

    // Initialize analytics
    initAnalytics() {
        this.trackPageView();
        this.setupExternalLinks();
        
        // Track time on page
        let startTime = Date.now();
        window.addEventListener('beforeunload', () => {
            const timeSpent = Date.now() - startTime;
            console.log(`Time spent on ${window.location.pathname}: ${Math.round(timeSpent / 1000)}s`);
        });
    }
}

// Initialize navigation manager
document.addEventListener('DOMContentLoaded', () => {
    const navigation = new NavigationManager();
    navigation.initAnalytics();
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = NavigationManager;
}