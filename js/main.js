// Beijing Jingcheng Qice Enterprise Management Co., Ltd - Main JavaScript
// Rich Animations and Interactions

(function() {
    'use strict';

    // ===== Loading Animation =====
    window.addEventListener('load', function() {
        setTimeout(function() {
            document.querySelector('.loading-overlay').classList.add('loaded');
        }, 1500);
    });

    // ===== Header Scroll Effect =====
    const header = document.querySelector('.header');
    let lastScrollY = window.scrollY;

    function handleHeaderScroll() {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScrollY = currentScrollY;
    }

    window.addEventListener('scroll', handleHeaderScroll);

    // ===== Mobile Menu Toggle =====
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            this.classList.toggle('active');
            nav.classList.toggle('active');
        });
    }

    // ===== Close Mobile Menu on Link Click =====
    const navLinks = document.querySelectorAll('.nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenuBtn.classList.remove('active');
            nav.classList.remove('active');
        });
    });

    // ===== Back to Top Button =====
    const backToTopBtn = document.querySelector('.back-to-top');

    function handleBackToTop() {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    }

    window.addEventListener('scroll', handleBackToTop);

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ===== Reveal on Scroll Animation =====
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // ===== Counter Animation =====
    const statNumbers = document.querySelectorAll('.stat-number, .about-stat-number');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const targetValue = parseInt(target.getAttribute('data-value')) || parseInt(target.textContent);
                const suffix = target.getAttribute('data-suffix') || '';
                const prefix = target.getAttribute('data-prefix') || '';
                const duration = 2000;
                const step = targetValue / (duration / 16);
                let current = 0;

                const counter = setInterval(() => {
                    current += step;
                    if (current >= targetValue) {
                        target.textContent = prefix + targetValue + suffix;
                        clearInterval(counter);
                    } else {
                        target.textContent = prefix + Math.floor(current) + suffix;
                    }
                }, 16);

                counterObserver.unobserve(target);
            }
        });
    }, {
        threshold: 0.5
    });

    statNumbers.forEach(stat => {
        counterObserver.observe(stat);
    });

    // ===== Parallax Effect for Hero =====
    const hero = document.querySelector('.hero');
    const heroVisual = document.querySelector('.hero-visual');

    function handleParallax() {
        if (window.scrollY < window.innerHeight) {
            const scrolled = window.scrollY;
            if (heroVisual) {
                heroVisual.style.transform = `translateY(calc(-50% + ${scrolled * 0.3}px))`;
            }
        }
    }

    window.addEventListener('scroll', handleParallax);

    // ===== Service Cards Hover Effect =====
    const serviceCards = document.querySelectorAll('.service-card');

    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            this.style.setProperty('--mouse-x', `${x}px`);
            this.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // ===== Smooth Scroll for Anchor Links =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // ===== Active Navigation Link =====
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav a');

    function updateActiveNav() {
        const scrollPosition = window.scrollY + 150;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navItems.forEach(item => {
                    item.classList.remove('active');
                    if (item.getAttribute('href') === `#${sectionId}`) {
                        item.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav);

    // ===== Card Tilt Effect =====
    const tiltCards = document.querySelectorAll('.service-card, .why-card');

    tiltCards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-15px)`;
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });

    // ===== Floating Elements Animation =====
    const floatingElements = document.querySelectorAll('.floating-element');

    floatingElements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.5}s`;
    });

    // ===== Image Lazy Loading =====
    const lazyImages = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    lazyImages.forEach(img => {
        imageObserver.observe(img);
    });

    // ===== Form Input Animation =====
    const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');

    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });

        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });
    });

    // ===== Typing Animation for Hero =====
    const typingElement = document.querySelector('.typing-text');

    if (typingElement) {
        const text = typingElement.textContent;
        typingElement.textContent = '';
        typingElement.style.borderRight = '3px solid var(--primary-light)';

        let charIndex = 0;

        function typeWriter() {
            if (charIndex < text.length) {
                typingElement.textContent += text.charAt(charIndex);
                charIndex++;
                setTimeout(typeWriter, 100);
            } else {
                setTimeout(() => {
                    typingElement.style.borderRight = 'none';
                }, 1000);
            }
        }

        setTimeout(typeWriter, 2000);
    }

    // ===== Ripple Effect for Buttons =====
    const buttons = document.querySelectorAll('.btn');

    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const ripple = document.createElement('span');
            ripple.className = 'ripple';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';

            this.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // ===== Magnetic Effect for Buttons =====
    const magneticButtons = document.querySelectorAll('.store-btn, .service-link');

    magneticButtons.forEach(button => {
        button.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            this.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
        });

        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translate(0, 0)';
        });
    });

    // ===== Stagger Animation for Grid Items =====
    function staggerAnimation(selector, delay = 100) {
        const items = document.querySelectorAll(selector);
        
        items.forEach((item, index) => {
            item.style.animationDelay = `${index * delay}ms`;
            item.classList.add('animate');
        });
    }

    // Apply stagger animation after page load
    setTimeout(() => {
        staggerAnimation('.service-card', 150);
        staggerAnimation('.why-card', 150);
        staggerAnimation('.app-feature-item', 100);
    }, 2000);

    // ===== Scroll Progress Indicator =====
    const scrollProgress = document.createElement('div');
    scrollProgress.className = 'scroll-progress';
    document.body.appendChild(scrollProgress);

    function updateScrollProgress() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrollTop / docHeight) * 100;
        scrollProgress.style.width = `${progress}%`;
    }

    window.addEventListener('scroll', updateScrollProgress);

    // ===== Preloader Counter Animation =====
    const loaderCounter = document.querySelector('.loader-counter');
    
    if (loaderCounter) {
        let count = 0;
        const loadingInterval = setInterval(() => {
            count += Math.floor(Math.random() * 10) + 5;
            if (count >= 100) {
                count = 100;
                clearInterval(loadingInterval);
            }
            loaderCounter.textContent = `${count}%`;
        }, 100);
    }

    // ===== Page Transition Animation =====
    document.querySelectorAll('a:not([href^="#"]):not([target="_blank"])').forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href && !href.startsWith('http') && !href.startsWith('mailto') && !href.startsWith('tel')) {
                e.preventDefault();
                
                document.body.classList.add('page-transition');
                
                setTimeout(() => {
                    window.location.href = href;
                }, 300);
            }
        });
    });

    // ===== Custom Cursor Effect =====
    const cursor = document.querySelector('.custom-cursor');
    
    if (cursor) {
        document.addEventListener('mousemove', function(e) {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });

        document.querySelectorAll('a, button, .btn').forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('hover');
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('hover');
            });
        });
    }

    // ===== Accordion Animation =====
    const accordions = document.querySelectorAll('.accordion-header');

    accordions.forEach(accordion => {
        accordion.addEventListener('click', function() {
            const content = this.nextElementSibling;
            const isOpen = this.classList.contains('active');

            // Close all accordions
            accordions.forEach(acc => {
                acc.classList.remove('active');
                acc.nextElementSibling.style.maxHeight = null;
            });

            // Open clicked accordion if it was closed
            if (!isOpen) {
                this.classList.add('active');
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });

    // ===== Initialize All Animations =====
    function initAnimations() {
        // Add loaded class to body after all resources are loaded
        document.body.classList.add('loaded');
        
        // Trigger initial animations
        setTimeout(() => {
            document.querySelectorAll('.hero-badge, .hero-title, .hero-description, .hero-buttons, .hero-stats').forEach(el => {
                el.style.opacity = '1';
            });
        }, 100);
    }

    // Run initialization when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAnimations);
    } else {
        initAnimations();
    }

    // ===== Performance: Throttle Scroll Events =====
    let ticking = false;

    function throttledScroll() {
        if (!ticking) {
            window.requestAnimationFrame(function() {
                handleHeaderScroll();
                handleBackToTop();
                handleParallax();
                updateScrollProgress();
                ticking = false;
            });
            ticking = true;
        }
    }

    window.addEventListener('scroll', throttledScroll);

    // ===== Accessibility: Keyboard Navigation =====
    document.addEventListener('keydown', function(e) {
        // ESC key closes mobile menu
        if (e.key === 'Escape') {
            mobileMenuBtn.classList.remove('active');
            nav.classList.remove('active');
        }

        // Tab key shows focus outline
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-nav');
        }
    });

    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-nav');
    });

    // ===== Console Branding =====
    console.log('%c Beijing Jingcheng Qice Enterprise Management Co., Ltd ', 
        'background: linear-gradient(135deg, #0044cc, #00a0e9); color: white; padding: 10px 20px; font-size: 14px; border-radius: 5px;');
    console.log('%c Official Website - jingchengqice.com ', 
        'color: #666; font-size: 12px;');

})();
