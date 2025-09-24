// Ultra-Lightweight Portfolio JavaScript - Maximum Performance

// ===== THROTTLE FUNCTION =====
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// ===== PRELOADER =====
class Preloader {
    constructor() {
        this.preloader = document.getElementById('preloader');
        this.init();
    }

    init() {
        if (!this.preloader) return;

        // Hide preloader after a short delay
        setTimeout(() => this.hidePreloader(), 1500);
        
        // Also hide when page is fully loaded
        if (document.readyState === 'complete') {
            this.hidePreloader();
        } else {
            window.addEventListener('load', () => this.hidePreloader());
        }
    }

    hidePreloader() {
        if (!this.preloader) return;
        
        this.preloader.style.opacity = '0';
        this.preloader.style.visibility = 'hidden';
        document.body.classList.add('loaded');
        
        setTimeout(() => {
            if (this.preloader.parentNode) {
                this.preloader.style.display = 'none';
            }
        }, 500);
    }
}

// ===== NAVIGATION WITH FIXED ACTIVE STATES =====
class Navigation {
    constructor() {
        this.navbar = document.getElementById('navbar');
        this.navToggle = document.getElementById('nav-toggle');
        this.navMenu = document.getElementById('nav-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.sections = document.querySelectorAll('section[id]');
        this.isScrolling = false;
        
        this.init();
    }

    init() {
        this.addScrollEffect();
        this.addMobileToggle();
        this.addSmoothScrolling();
        this.addActiveNavigation();
    }

    addScrollEffect() {
        window.addEventListener('scroll', throttle(() => {
            if (window.scrollY > 50) {
                this.navbar.classList.add('scrolled');
            } else {
                this.navbar.classList.remove('scrolled');
            }
        }, 100));
    }

    addMobileToggle() {
        if (!this.navToggle || !this.navMenu) return;

        const navClose = document.getElementById('nav-close');

        // Toggle menu when hamburger is clicked
        this.navToggle.addEventListener('click', () => {
            this.navMenu.classList.toggle('active');
            this.navToggle.classList.toggle('active');

            // Prevent body scroll when menu is open
            if (this.navMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });

        // Close menu when close button is clicked
        if (navClose) {
            navClose.addEventListener('click', () => {
                this.navMenu.classList.remove('active');
                this.navToggle.classList.remove('active');
                document.body.style.overflow = '';
            });
        }

        // Close menu when clicking nav links
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.navMenu.classList.remove('active');
                this.navToggle.classList.remove('active');
                document.body.style.overflow = '';
            });
        });

        // Close menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.navMenu.classList.contains('active')) {
                this.navMenu.classList.remove('active');
                this.navToggle.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    addSmoothScrolling() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    this.isScrolling = true;
                    const offsetTop = targetSection.offsetTop - 100;
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });

                    // Reset scrolling flag after animation
                    setTimeout(() => {
                        this.isScrolling = false;
                    }, 1000);
                }
            });
        });
    }

    addActiveNavigation() {
        const updateActiveNav = () => {
            if (this.isScrolling) return; // Don't update during smooth scrolling

            const scrollPosition = window.scrollY + 150;
            let currentSection = '';

            // Find which section is currently in view
            this.sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');

                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    currentSection = sectionId;
                }
            });

            // Update active nav link
            this.navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSection}`) {
                    link.classList.add('active');
                }
            });
        };

        // Use throttled scroll listener
        window.addEventListener('scroll', throttle(updateActiveNav, 200));
        
        // Run once on load
        updateActiveNav();
    }
}

// ===== SIMPLIFIED TYPEWRITER =====
class TypewriterEffect {
    constructor() {
        this.init();
    }

    init() {
        // Wait for page load then start animations
        setTimeout(() => this.startAnimations(), 2000);
    }

    startAnimations() {
        const nameElement = document.getElementById('typing-name');
        const subtitleElement = document.getElementById('typing-subtitle');

        if (nameElement) {
            this.typeText(nameElement, 'Ali Shan', 100, () => {
                if (subtitleElement) {
                    this.startSubtitleLoop(subtitleElement);
                }
            });
        }
    }

    typeText(element, text, speed, callback) {
        element.textContent = '';
        element.style.borderRight = '3px solid var(--accent-color)';
        
        let i = 0;
        const typing = () => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(typing, speed);
            } else {
                element.style.borderRight = 'none';
                if (callback) callback();
            }
        };
        typing();
    }

    startSubtitleLoop(element) {
        const phrases = [
            'Python Developer',
            'Full Stack Developer', 
            'Django Expert',
            'React.js Developer',
            'AI Specialist'
        ];
        
        let currentPhrase = 0;
        
        const typePhrase = () => {
            const text = phrases[currentPhrase];
            this.typeText(element, text, 80, () => {
                setTimeout(() => {
                    this.eraseText(element, () => {
                        currentPhrase = (currentPhrase + 1) % phrases.length;
                        setTimeout(typePhrase, 300);
                    });
                }, 2000);
            });
        };
        
        typePhrase();
    }

    eraseText(element, callback) {
        const text = element.textContent;
        let i = text.length;
        
        const erasing = () => {
            if (i > 0) {
                element.textContent = text.substring(0, i - 1);
                i--;
                setTimeout(erasing, 30);
            } else {
                if (callback) callback();
            }
        };
        erasing();
    }
}

// ===== CONTACT FORM =====
class ContactForm {
    constructor() {
        this.form = document.getElementById('contact-form');
        this.submitBtn = this.form?.querySelector('.submit-btn');
        this.init();
    }

    init() {
        if (!this.form) return;
        this.addSubmitHandler();
    }

    addSubmitHandler() {
        this.form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Add loading state
            this.submitBtn.classList.add('loading');
            
            try {
                // Check if we're running on a web server (not file://)
                const isWebServer = window.location.protocol !== 'file:';
                
                if (isWebServer) {
                    // Use FormSubmit for web servers
                    await this.submitToFormSubmit();
                } else {
                    // For local development, show alternative contact methods
                    await this.handleLocalSubmission();
                }
            } catch (error) {
                console.error('Form submission error:', error);
                this.showNotification('Please contact directly at alishankhanofficial@gmail.com', 'info');
            } finally {
                this.submitBtn.classList.remove('loading');
            }
        });
    }

    async submitToFormSubmit() {
        // Create a temporary form for FormSubmit
        const tempForm = document.createElement('form');
        tempForm.method = 'POST';
        tempForm.action = 'https://formsubmit.co/alishankhanofficial@gmail.com';
        tempForm.style.display = 'none';
        
        // Copy all form data
        const formData = new FormData(this.form);
        for (let [key, value] of formData.entries()) {
            const input = document.createElement('input');
            input.type = 'hidden';
            input.name = key;
            input.value = value;
            tempForm.appendChild(input);
        }
        
        // Add FormSubmit configuration
        const configs = [
            { name: '_subject', value: 'New Contact Form Submission from Portfolio' },
            { name: '_captcha', value: 'false' },
            { name: '_template', value: 'table' },
            { name: '_next', value: window.location.origin + window.location.pathname.replace('index.html', '') + 'success.html' }
        ];
        
        configs.forEach(config => {
            const input = document.createElement('input');
            input.type = 'hidden';
            input.name = config.name;
            input.value = config.value;
            tempForm.appendChild(input);
        });
        
        document.body.appendChild(tempForm);
        tempForm.submit();
    }
    
    async handleLocalSubmission() {
        const name = this.form.querySelector('#name').value;
        const email = this.form.querySelector('#email').value;
        const subject = this.form.querySelector('#subject').value;
        const message = this.form.querySelector('#message').value;
        
        // Create mailto link
        const mailtoLink = `mailto:alishankhanofficial@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
        
        // Show options to user
        const userChoice = confirm(
            'Since you\'re viewing this locally, the contact form needs a web server to work.\n\n' +
            'Choose an option:\n' +
            'OK - Open email client\n' +
            'Cancel - Copy details to clipboard'
        );
        
        if (userChoice) {
            // Open email client
            window.open(mailtoLink);
            this.showNotification('Email client opened! Please send the email.', 'success');
        } else {
            // Copy to clipboard
            const contactDetails = `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}\n\nContact Ali Shan at: alishankhanofficial@gmail.com`;
            
            try {
                if (navigator.clipboard) {
                    await navigator.clipboard.writeText(contactDetails);
                } else {
                    // Fallback for older browsers
                    const textArea = document.createElement('textarea');
                    textArea.value = contactDetails;
                    document.body.appendChild(textArea);
                    textArea.select();
                    document.execCommand('copy');
                    document.body.removeChild(textArea);
                }
                this.showNotification('Contact details copied to clipboard!', 'success');
            } catch (clipboardError) {
                this.showNotification('Please contact directly at alishankhanofficial@gmail.com', 'info');
            }
        }
        
        this.form.reset();
    }

    async sendEmail(data) {
        // The form is already set up with Netlify Forms in the HTML
        // When submitted, Netlify will handle the email sending automatically
        // We just need to return success for the notification
        return { success: true, method: 'netlify' };
    }

    showNotification(message, type) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : '#ef4444'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            z-index: 10000;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => notification.style.opacity = '1', 100);
        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => notification.remove(), 300);
        }, 4000);
    }
}

// ===== SKILLS ANIMATION =====
class SkillsAnimation {
    constructor() {
        this.skillBars = document.querySelectorAll('.skill-progress[data-width]');
        this.init();
    }

    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    const width = bar.getAttribute('data-width');
                    setTimeout(() => {
                        bar.style.width = width + '%';
                    }, 300);
                    observer.unobserve(bar);
                }
            });
        }, { threshold: 0.3 });

        this.skillBars.forEach(bar => observer.observe(bar));
    }
}

// ===== PROJECT FILTER =====
class ProjectFilter {
    constructor() {
        this.filterButtons = document.querySelectorAll('.filter-btn');
        this.projectCards = document.querySelectorAll('.project-card');
        this.init();
    }

    init() {
        this.filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const filter = button.getAttribute('data-filter');
                this.filterProjects(filter);
                this.updateActiveButton(button);
            });
        });
    }

    filterProjects(filter) {
        this.projectCards.forEach(card => {
            const category = card.getAttribute('data-category');
            
            if (filter === 'all' || category === filter) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 50);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                setTimeout(() => card.style.display = 'none', 300);
            }
        });
    }

    updateActiveButton(activeButton) {
        this.filterButtons.forEach(button => button.classList.remove('active'));
        activeButton.classList.add('active');
    }
}

// ===== STATISTICS COUNTER =====
class StatisticsCounter {
    constructor() {
        this.counters = document.querySelectorAll('.stat-number[data-count]');
        this.init();
    }

    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.getAttribute('data-count'));
                    this.animateCounter(counter, target);
                    observer.unobserve(counter);
                }
            });
        }, { threshold: 0.5 });

        this.counters.forEach(counter => observer.observe(counter));
    }

    animateCounter(element, target) {
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current) + (element.textContent.includes('+') ? '+' : '');
        }, 40);
    }
}

// ===== THEME TOGGLE =====
class ThemeToggle {
    constructor() {
        this.toggle = document.getElementById('theme-toggle');
        this.init();
    }

    init() {
        if (!this.toggle) return;

        this.toggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            if (newTheme === 'dark') {
                document.documentElement.setAttribute('data-theme', 'dark');
            } else {
                document.documentElement.removeAttribute('data-theme');
            }
            
            localStorage.setItem('theme', newTheme);
            
            const icon = this.toggle.querySelector('i');
            if (icon) {
                icon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
            }
        });

        // Load saved theme
        const savedTheme = localStorage.getItem('theme') || 'light';
        if (savedTheme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            const icon = this.toggle.querySelector('i');
            if (icon) icon.className = 'fas fa-sun';
        }
    }
}

// ===== SCROLL TO TOP =====
class ScrollToTop {
    constructor() {
        this.button = document.getElementById('scroll-top');
        this.init();
    }

    init() {
        if (!this.button) return;

        this.button.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        window.addEventListener('scroll', throttle(() => {
            if (window.scrollY > 500) {
                this.button.classList.add('visible');
            } else {
                this.button.classList.remove('visible');
            }
        }, 100));
    }
}

// ===== CUSTOM CURSOR =====
class CustomCursor {
    constructor() {
        this.cursorDot = document.getElementById('cursor-dot');
        this.cursorOutline = document.getElementById('cursor-outline');
        this.init();
    }

    init() {
        // Only enable on desktop
        if (!this.cursorDot || !this.cursorOutline || window.innerWidth <= 768) {
            if (this.cursorDot) this.cursorDot.style.display = 'none';
            if (this.cursorOutline) this.cursorOutline.style.display = 'none';
            return;
        }

        // Mouse move event
        document.addEventListener('mousemove', (e) => {
            const x = e.clientX;
            const y = e.clientY;
            
            this.cursorDot.style.left = x + 'px';
            this.cursorDot.style.top = y + 'px';
            
            // Slightly delayed outline for smooth effect
            requestAnimationFrame(() => {
                this.cursorOutline.style.left = x + 'px';
                this.cursorOutline.style.top = y + 'px';
            });
        });

        // Hide cursor when leaving window
        document.addEventListener('mouseleave', () => {
            this.cursorDot.style.opacity = '0';
            this.cursorOutline.style.opacity = '0';
        });

        // Show cursor when entering window
        document.addEventListener('mouseenter', () => {
            this.cursorDot.style.opacity = '1';
            this.cursorOutline.style.opacity = '0.5';
        });

        // Hover effects on interactive elements
        const hoverElements = document.querySelectorAll('a, button, .btn, .project-card, .skill-item');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.cursorDot.style.transform = 'scale(2)';
                this.cursorOutline.style.transform = 'scale(1.5)';
            });
            
            el.addEventListener('mouseleave', () => {
                this.cursorDot.style.transform = 'scale(1)';
                this.cursorOutline.style.transform = 'scale(1)';
            });
        });
    }
}

// ===== SIMPLE PARTICLES =====
class SimpleParticles {
    constructor() {
        this.container = document.getElementById('particles');
        this.init();
    }

    init() {
        if (!this.container || window.innerWidth < 768) return;
        
        this.createParticles();
    }

    createParticles() {
        const particleCount = 30;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: var(--primary-color);
                border-radius: 50%;
                opacity: 0.3;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: float-particle ${3 + Math.random() * 3}s ease-in-out infinite;
                animation-delay: ${Math.random() * 3}s;
            `;
            this.container.appendChild(particle);
        }
    }
}

// ===== INITIALIZE EVERYTHING =====
document.addEventListener('DOMContentLoaded', () => {
    try {
        new Preloader();
        new Navigation();
        new CustomCursor();
        new ContactForm();
        new SkillsAnimation();
        new ProjectFilter();
        new StatisticsCounter();
        new ThemeToggle();
        new ScrollToTop();
        new SimpleParticles();
        
        // Initialize typewriter after everything else to prevent hanging
        setTimeout(() => {
            new TypewriterEffect();
        }, 1000);
        
        console.log('Portfolio initialized successfully');
    } catch (error) {
        console.error('Error initializing portfolio:', error);
    }
});
