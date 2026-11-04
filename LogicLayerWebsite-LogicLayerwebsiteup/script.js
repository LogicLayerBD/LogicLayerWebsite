/**
 * LogicLayer Website Script
 * Mobile menu, smooth scroll, animations, contact form, toast
 */
(function() {
    'use strict';

    const App = {
        elements: {},
        config: {
            headerScrollThreshold: 50,
            animationThreshold: 0.1,
            scrollThrottleLimit: 16,
            web3FormsAccessKey: '1e518edd-00a2-4b3e-bd90-1c1842bc34a9'
        },

        init() {
            this.cacheDOMElements();
            this.bindEvents();
            this.setupObservers();
            this.setupAbout3D();
            this.preloadAssets();
            this.pageLoadAnimation();
        },

        cacheDOMElements() {
            this.elements.header = document.getElementById('header');
            this.elements.mobileMenuToggle = document.getElementById('mobile-menu-toggle');
            this.elements.mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
            this.elements.mobileMenuClose = document.getElementById('mobile-menu-close');
            this.elements.contactForm = document.getElementById('contact-form');
            this.elements.toast = document.getElementById('toast');
            this.elements.heroBackground = document.querySelector('.hero-background');
            this.elements.navLinks = document.querySelectorAll('a[href^="#"]');
            this.elements.mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
            this.elements.animatedElements = document.querySelectorAll(
                '.service-card, .portfolio-card, .about-story-card, .stat-card, .team-card, .how-card, .proof-item'
            );
            this.elements.about3DCards = document.querySelectorAll('.about .card-3d');
        },

        bindEvents() {
            if (this.elements.mobileMenuToggle) {
                this.elements.mobileMenuToggle.addEventListener('click', () => this.toggleMobileMenu(true));
            }
            if (this.elements.mobileMenuClose) {
                this.elements.mobileMenuClose.addEventListener('click', () => this.toggleMobileMenu(false));
            }
            if (this.elements.mobileMenuOverlay) {
                this.elements.mobileMenuOverlay.addEventListener('click', (e) => {
                    if (e.target === this.elements.mobileMenuOverlay) {
                        this.toggleMobileMenu(false);
                    }
                });
            }
            this.elements.mobileNavLinks.forEach(link => link.addEventListener('click', () => this.toggleMobileMenu(false)));
            this.elements.navLinks.forEach(anchor => anchor.addEventListener('click', this.handleSmoothScroll));

            if (this.elements.contactForm) {
                this.elements.contactForm.addEventListener('submit', (e) => this.handleFormSubmit(e));
            }

            const throttledScrollHandler = this.throttle(this.handleScroll.bind(this), this.config.scrollThrottleLimit);
            window.addEventListener('scroll', throttledScrollHandler);
            document.addEventListener('keydown', this.handleKeyboard.bind(this));
        },

        toggleMobileMenu(show) {
            document.body.classList.toggle('menu-open', show);
        },

        handleSmoothScroll(e) {
            const targetId = e.currentTarget.getAttribute('href');
            if (!targetId || !targetId.startsWith('#')) return;

            e.preventDefault();

            if (targetId === '#' || targetId === '#top') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
            }

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        },

        handleScroll() {
            const scrollY = window.scrollY;
            if (this.elements.header) {
                this.elements.header.classList.toggle('scrolled', scrollY > this.config.headerScrollThreshold);
            }
            if (this.elements.heroBackground) {
                this.elements.heroBackground.style.transform = `translateY(${scrollY * 0.4}px)`;
            }
        },

        async handleFormSubmit(e) {
            e.preventDefault();
            const form = e.currentTarget;
            const submitButton = form.querySelector('button[type="submit"]');
            const formData = new FormData(form);

            if (formData.get('botcheck')) return;

            const data = Object.fromEntries(formData);

            if (!data.firstName || !data.lastName || !data.email || !data.message) {
                this.showToast({ title: 'Error', message: 'Please fill in all required fields.', type: 'error' });
                return;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
                this.showToast({ title: 'Error', message: 'Please enter a valid email address.', type: 'error' });
                return;
            }

            const originalButtonText = submitButton.textContent;
            submitButton.textContent = 'Sending...';
            submitButton.disabled = true;
            formData.append('access_key', this.config.web3FormsAccessKey);

            try {
                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    body: formData
                });
                const result = await response.json();

                if (result.success) {
                    this.showToast({ title: 'Success', message: 'Your message has been sent successfully!' });
                    form.reset();
                } else {
                    this.showToast({ title: 'Error', message: result.message || 'Something went wrong. Please try again.', type: 'error' });
                }
            } catch (error) {
                console.error('Form submission error:', error);
                this.showToast({ title: 'Error', message: 'Something went wrong. Please try again.', type: 'error' });
            } finally {
                submitButton.textContent = originalButtonText;
                submitButton.disabled = false;
            }
        },

        showToast({ title, message, type = 'success' }) {
            if (!this.elements.toast) return;
            this.elements.toast.querySelector('.toast-title').textContent = title;
            this.elements.toast.querySelector('.toast-description').textContent = message;
            this.elements.toast.dataset.toastType = type;
            this.elements.toast.classList.add('show');
            setTimeout(() => this.elements.toast.classList.remove('show'), 5000);
        },

        handleKeyboard(e) {
            if (e.key === 'Escape') {
                if (document.body.classList.contains('menu-open')) {
                    this.toggleMobileMenu(false);
                }
                if (this.elements.toast && this.elements.toast.classList.contains('show')) {
                    this.elements.toast.classList.remove('show');
                }
            }
        },

        setupAbout3D() {
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            if (!this.elements.about3DCards.length) return;

            this.elements.about3DCards.forEach(card => {
                card.addEventListener('mousemove', (e) => {
                    const rect = card.getBoundingClientRect();
                    const x = (e.clientX - rect.left) / rect.width - 0.5;
                    const y = (e.clientY - rect.top) / rect.height - 0.5;
                    card.style.transform = `perspective(900px) rotateX(${-y * 16}deg) rotateY(${x * 16}deg) translateZ(14px) scale(1.02)`;
                });
                card.addEventListener('mouseleave', () => {
                    card.style.transform = '';
                });
            });
        },

        setupObservers() {
            const observer = new IntersectionObserver((entries, obs) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        obs.unobserve(entry.target);
                    }
                });
            }, {
                threshold: this.config.animationThreshold,
                rootMargin: '0px 0px -50px 0px'
            });

            this.elements.animatedElements.forEach(el => observer.observe(el));
        },

        preloadAssets() {
            [
                'attached_assets/logiclayer-logo.png',
                'attached_assets/software-illustration.svg'
            ].forEach(src => {
                const img = new Image();
                img.src = src;
            });
        },

        pageLoadAnimation() {
            document.body.style.opacity = '0';
            requestAnimationFrame(() => {
                document.body.style.transition = 'opacity 0.4s ease-in';
                document.body.style.opacity = '1';
            });
        },

        throttle(func, limit) {
            let inThrottle;
            return function() {
                if (!inThrottle) {
                    func.apply(this, arguments);
                    inThrottle = true;
                    setTimeout(() => { inThrottle = false; }, limit);
                }
            };
        }
    };

    document.addEventListener('DOMContentLoaded', () => App.init());
})();
