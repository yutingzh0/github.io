// Animations and Effects for Academic Website
// Provides smooth animations, hover effects, and visual enhancements

class AnimationManager {
    constructor() {
        this.observers = [];
        this.init();
    }

    init() {
        this.setupScrollAnimations();
        this.setupHoverEffects();
        this.setupParallaxEffects();
        this.setupCounterAnimations();
        this.setupProgressAnimations();
        this.setupParticleBackground();
        this.setupTextAnimations();
        this.setupImageAnimations();
    }

    // Setup scroll-triggered animations
    setupScrollAnimations() {
        // Animate elements on scroll
        const animateOnScroll = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    
                    // Add stagger delay for multiple elements
                    const delay = element.dataset.delay || 0;
                    setTimeout(() => {
                        element.classList.add('animate-in');
                    }, delay);
                    
                    // Stop observing once animated
                    animateOnScroll.unobserve(element);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        });

        // Observe elements with animation classes
        document.querySelectorAll('.animate-on-scroll').forEach(el => {
            animateOnScroll.observe(el);
        });

        this.observers.push(animateOnScroll);
    }

    // Setup hover effects for interactive elements
    setupHoverEffects() {
        // Card hover effects
        document.querySelectorAll('.card, .project-card, .teaching-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                this.addHoverEffect(card);
            });
            
            card.addEventListener('mouseleave', () => {
                this.removeHoverEffect(card);
            });
        });

        // Button hover effects
        document.querySelectorAll('.btn').forEach(btn => {
            btn.addEventListener('mouseenter', (e) => {
                this.createRippleEffect(e);
            });
        });

        // Image hover effects
        document.querySelectorAll('img').forEach(img => {
            img.addEventListener('mouseenter', () => {
                this.addImageHover(img);
            });
            
            img.addEventListener('mouseleave', () => {
                this.removeImageHover(img);
            });
        });
    }

    // Add hover effect to element
    addHoverEffect(element) {
        element.style.transform = 'translateY(-8px) scale(1.02)';
        element.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
        element.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    }

    // Remove hover effect
    removeHoverEffect(element) {
        element.style.transform = 'translateY(0) scale(1)';
        element.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    }

    // Create ripple effect on buttons
    createRippleEffect(e) {
        const button = e.currentTarget;
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        const ripple = document.createElement('span');
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    // Add image hover effects
    addImageHover(img) {
        img.style.transform = 'scale(1.05)';
        img.style.filter = 'brightness(1.1)';
        img.style.transition = 'all 0.3s ease';
    }

    // Remove image hover effects
    removeImageHover(img) {
        img.style.transform = 'scale(1)';
        img.style.filter = 'brightness(1)';
    }

    // Setup parallax effects
    setupParallaxEffects() {
        const parallaxElements = document.querySelectorAll('.parallax');
        
        if (parallaxElements.length === 0) return;

        const parallaxObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateParallax(entry.target);
                }
            });
        });

        parallaxElements.forEach(el => {
            parallaxObserver.observe(el);
        });

        this.observers.push(parallaxObserver);
    }

    // Animate parallax element
    animateParallax(element) {
        const speed = element.dataset.speed || 0.5;
        
        window.addEventListener('scroll', () => {
            const rect = element.getBoundingClientRect();
            const scrolled = window.pageYOffset;
            const rate = scrolled * -speed;
            
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                element.style.transform = `translateY(${rate}px)`;
            }
        });
    }

    // Setup counter animations
    setupCounterAnimations() {
        const counters = document.querySelectorAll('.counter');
        
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        });

        counters.forEach(counter => {
            counterObserver.observe(counter);
        });

        this.observers.push(counterObserver);
    }

    // Animate counter
    animateCounter(element) {
        const target = parseInt(element.dataset.target);
        const duration = parseInt(element.dataset.duration) || 2000;
        const increment = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                element.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        };

        updateCounter();
    }

    // Setup progress bar animations
    setupProgressAnimations() {
        const progressBars = document.querySelectorAll('.progress-bar');
        
        const progressObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateProgressBar(entry.target);
                    progressObserver.unobserve(entry.target);
                }
            });
        });

        progressBars.forEach(bar => {
            progressObserver.observe(bar);
        });

        this.observers.push(progressObserver);
    }

    // Animate progress bar
    animateProgressBar(element) {
        const progress = element.dataset.progress || 0;
        const bar = element.querySelector('.progress-fill') || element;
        
        setTimeout(() => {
            bar.style.width = `${progress}%`;
            bar.style.transition = 'width 1.5s cubic-bezier(0.4, 0, 0.2, 1)';
        }, 200);
    }

    // Setup particle background effect
    setupParticleBackground() {
        const particleContainer = document.querySelector('#particles-js');
        if (!particleContainer) return;

        // Simple particle system
        const particleCount = 50;
        const particles = [];

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.cssText = `
                position: absolute;
                width: 2px;
                height: 2px;
                background: rgba(74, 85, 104, 0.3);
                border-radius: 50%;
                pointer-events: none;
            `;
            
            this.resetParticle(particle);
            particleContainer.appendChild(particle);
            particles.push(particle);
        }

        this.animateParticles(particles);
    }

    // Reset particle position
    resetParticle(particle) {
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.opacity = Math.random() * 0.5 + 0.2;
        particle.style.animationDuration = (Math.random() * 20 + 10) + 's';
    }

    // Animate particles
    animateParticles(particles) {
        const animate = () => {
            particles.forEach(particle => {
                const currentTop = parseFloat(particle.style.top);
                particle.style.top = (currentTop - 0.1) + '%';
                
                if (currentTop < -5) {
                    this.resetParticle(particle);
                }
            });
            
            requestAnimationFrame(animate);
        };
        
        animate();
    }

    // Setup text animations
    setupTextAnimations() {
        // Split text animation
        document.querySelectorAll('.split-text').forEach(element => {
            this.splitText(element);
        });

        // Color cycling animation
        document.querySelectorAll('.color-cycle').forEach(element => {
            this.setupColorCycle(element);
        });
    }

    // Split text into characters for animation
    splitText(element) {
        const text = element.textContent;
        element.innerHTML = '';
        
        [...text].forEach((char, index) => {
            const span = document.createElement('span');
            span.textContent = char === ' ' ? '\u00A0' : char;
            span.style.display = 'inline-block';
            span.style.animationDelay = `${index * 0.05}s`;
            element.appendChild(span);
        });
    }

    // Setup color cycling animation
    setupColorCycle(element) {
        const colors = ['#4C51BF', '#38A169', '#D69E2E', '#E53E3E', '#805AD5'];
        let colorIndex = 0;
        
        setInterval(() => {
            element.style.color = colors[colorIndex];
            colorIndex = (colorIndex + 1) % colors.length;
        }, 2000);
    }

    // Setup image animations
    setupImageAnimations() {
        // Ken Burns effect for hero images
        document.querySelectorAll('.ken-burns').forEach(img => {
            this.setupKenBurns(img);
        });

        // Image reveal animation
        document.querySelectorAll('.reveal-image').forEach(img => {
            this.setupImageReveal(img);
        });
    }

    // Setup Ken Burns effect
    setupKenBurns(img) {
        let scale = 1;
        let direction = 0.001;
        
        const animate = () => {
            scale += direction;
            
            if (scale > 1.1) direction = -0.001;
            if (scale < 1) direction = 0.001;
            
            img.style.transform = `scale(${scale})`;
            requestAnimationFrame(animate);
        };
        
        animate();
    }

    // Setup image reveal animation
    setupImageReveal(img) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(img);
        this.observers.push(observer);
    }

    // Cleanup observers
    cleanup() {
        this.observers.forEach(observer => {
            observer.disconnect();
        });
        this.observers = [];
    }
}

// CSS animations for the JavaScript effects
const animationStyles = `
    <style>
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes fadeInLeft {
            from {
                opacity: 0;
                transform: translateX(-30px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        @keyframes fadeInRight {
            from {
                opacity: 0;
                transform: translateX(30px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        @keyframes scaleIn {
            from {
                opacity: 0;
                transform: scale(0.8);
            }
            to {
                opacity: 1;
                transform: scale(1);
            }
        }
        
        @keyframes slideInUp {
            from {
                opacity: 0;
                transform: translateY(50px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes typewriter {
            from { width: 0; }
            to { width: 100%; }
        }
        
        @keyframes blink {
            0%, 50% { opacity: 1; }
            51%, 100% { opacity: 0; }
        }
        
        @keyframes colorPulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.7; }
        }
        
        @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
        }
        
        @keyframes glow {
            0%, 100% { box-shadow: 0 0 5px rgba(76, 81, 191, 0.5); }
            50% { box-shadow: 0 0 20px rgba(76, 81, 191, 0.8); }
        }
        
        .animate-on-scroll {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .animate-on-scroll.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        .animate-on-scroll.from-left {
            transform: translateX(-30px);
        }
        
        .animate-on-scroll.from-left.animate-in {
            transform: translateX(0);
        }
        
        .animate-on-scroll.from-right {
            transform: translateX(30px);
        }
        
        .animate-on-scroll.from-right.animate-in {
            transform: translateX(0);
        }
        
        .animate-on-scroll.scale {
            transform: scale(0.8) translateY(30px);
        }
        
        .animate-on-scroll.scale.animate-in {
            transform: scale(1) translateY(0);
        }
        
        .animate-on-scroll.stagger {
            transition-delay: 0.1s;
        }
        
        .animate-on-scroll.stagger:nth-child(2) {
            transition-delay: 0.2s;
        }
        
        .animate-on-scroll.stagger:nth-child(3) {
            transition-delay: 0.3s;
        }
        
        .animate-on-scroll.stagger:nth-child(4) {
            transition-delay: 0.4s;
        }
        
        .keyboard-focus {
            outline: 2px solid #4C51BF !important;
            outline-offset: 2px;
        }
        
        .revealed {
            opacity: 1;
            transform: scale(1);
        }
        
        .revealed img {
            opacity: 1;
            transform: scale(1);
        }
        
        .navbar-hidden {
            transform: translateY(-100%);
        }
        
        .navbar.scrolled {
            background: rgba(255, 255, 255, 0.98);
            box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
        }
        
        .page-loading-overlay {
            backdrop-filter: blur(10px);
        }
        
        .split-text span {
            animation: fadeInUp 0.6s ease forwards;
            opacity: 0;
            transform: translateY(20px);
        }
        
        .color-cycle {
            transition: color 0.5s ease;
        }
        
        .ken-burns {
            transition: transform 0.3s ease;
        }
        
        .reveal-image {
            opacity: 0;
            transform: scale(0.9);
            transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .reveal-image.revealed {
            opacity: 1;
            transform: scale(1);
        }
        
        .reveal-image img {
            opacity: 0;
            transform: scale(1.1);
            transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.2s;
        }
        
        .reveal-image.revealed img {
            opacity: 1;
            transform: scale(1);
        }
        
        .float-animation {
            animation: float 3s ease-in-out infinite;
        }
        
        .glow-effect {
            animation: glow 2s ease-in-out infinite;
        }
        
        .pulse-opacity {
            animation: colorPulse 2s ease-in-out infinite;
        }
        
        .typewriter {
            overflow: hidden;
            border-right: 2px solid #4C51BF;
            white-space: nowrap;
            animation: typewriter 3s steps(40, end), blink 0.75s step-end infinite;
        }
        
        @media (prefers-reduced-motion: reduce) {
            .animate-on-scroll {
                transition: none;
            }
            
            .animate-on-scroll.animate-in {
                transition: none;
            }
            
            .ken-burns {
                animation: none;
            }
            
            .float-animation {
                animation: none;
            }
            
            .glow-effect {
                animation: none;
            }
            
            .pulse-opacity {
                animation: none;
            }
            
            .typewriter {
                animation: none;
                border: none;
                white-space: normal;
            }
        }
    </style>
`;

// Add styles to document
document.addEventListener('DOMContentLoaded', () => {
    document.head.insertAdjacentHTML('beforeend', animationStyles);
});

// Initialize animation manager
document.addEventListener('DOMContentLoaded', () => {
    new AnimationManager();
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AnimationManager;
}