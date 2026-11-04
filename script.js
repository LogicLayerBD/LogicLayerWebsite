/**
 * LogicLayer — header, mobile menu, services panel, contact form
 */
(function () {
    'use strict';

    const App = {
        elements: {},
        config: {
            headerScrollThreshold: 40,
            web3FormsAccessKey: '1e518edd-00a2-4b3e-bd90-1c1842bc34a9' // same key as LogicLayerWebsite-main
        },
        scroll: {
            current: 0,
            target: 0,
            velocity: 0,
            lerpSpeed: 16,
            anchorLerpSpeed: 24,
            wheelMultiplier: 1,
            momentumDecay: 0.88,
            lastFrameTime: 0,
            ticking: false,
            enabled: false,
            anchorMode: false
        },

        init() {
            this.repairIndustryCards();
            this.cacheDOMElements();
            this.bindEvents();
            this.setupServiceTabs();
            this.setupIndustryCards();
            this.setupProductTiles();
            this.setupScrollReveal();
            this.setupHeroChips();
            this.setupTeamPhotos();
            this.setupSmoothScroll();
            this.scrollToHash();
            this.handleScroll(window.scrollY, true);
            document.querySelectorAll('.hero .reveal, .trust-strip .reveal').forEach((el) => {
                requestAnimationFrame(() => el.classList.add('is-visible'));
            });
        },

        cacheDOMElements() {
            this.elements.header = document.getElementById('header');
            this.elements.mobileMenuToggle = document.getElementById('mobile-menu-toggle');
            this.elements.mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
            this.elements.mobileMenuClose = document.getElementById('mobile-menu-close');
            this.elements.contactForm = document.getElementById('contact-form');
            this.elements.toast = document.getElementById('toast');
            this.elements.heroBackground = document.querySelector('.hero-background');
            this.elements.mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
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
                    if (e.target === this.elements.mobileMenuOverlay) this.toggleMobileMenu(false);
                });
            }
            this.elements.mobileNavLinks.forEach((link) => {
                link.addEventListener('click', () => this.toggleMobileMenu(false));
            });

            document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
                anchor.addEventListener('click', (e) => this.handleSmoothScroll(e));
            });

            if (this.elements.contactForm) {
                this.elements.contactForm.addEventListener('submit', (e) => this.handleFormSubmit(e));
            }

            document.addEventListener('keydown', this.handleKeyboard.bind(this));
        },

        setupServiceTabs() {
            const tabs = document.querySelectorAll('.service-tab');
            const panels = document.querySelectorAll('.service-detail');
            if (!tabs.length || !panels.length) return;

            const activate = (key) => {
                tabs.forEach((tab) => {
                    const on = tab.dataset.service === key;
                    tab.classList.toggle('is-active', on);
                    tab.setAttribute('aria-selected', on ? 'true' : 'false');
                });
                panels.forEach((panel) => {
                    panel.classList.toggle('is-active', panel.dataset.service === key);
                });
            };

            tabs.forEach((tab) => {
                tab.addEventListener('click', () => activate(tab.dataset.service));
            });

            document.querySelectorAll('.hero-chip[data-service]').forEach((chip) => {
                chip.addEventListener('click', () => {
                    setTimeout(() => activate(chip.dataset.service), 0);
                });
            });
        },

        repairIndustryCards() {
            document.querySelectorAll('.industry-card').forEach((card) => {
                [...card.childNodes].forEach((node) => {
                    if (node.nodeType === Node.TEXT_NODE && /alt\s*=|loading\s*=|decoding\s*=/.test(node.textContent)) {
                        node.remove();
                    }
                });
                const title = card.querySelector('h3');
                if (title && /Education/i.test(title.textContent)) {
                    card.style.backgroundImage = "url('attached_assets/photos/industry-education.jpg')";
                    card.style.backgroundSize = 'cover';
                    card.style.backgroundPosition = 'center';
                    let img = card.querySelector('img');
                    if (!img) {
                        img = document.createElement('img');
                        card.insertBefore(img, card.firstChild);
                    }
                    img.src = 'attached_assets/photos/industry-education.jpg';
                    img.alt = '';
                    img.setAttribute('decoding', 'async');
                }
            });
        },

        setupIndustryCards() {
            const cards = document.querySelectorAll('.industry-card');
            if (!cards.length) return;

            const openCard = (target) => {
                cards.forEach((card) => card.classList.toggle('is-open', card === target));
            };

            cards.forEach((card) => {
                card.addEventListener('click', (e) => {
                    if (e.target.closest('a')) return;
                    openCard(card);
                });
                card.addEventListener('mouseenter', () => {
                    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
                        openCard(card);
                    }
                });
            });
        },

        setupProductTiles() {
            document.querySelectorAll('.products-mosaic').forEach((mosaic) => {
                const tiles = mosaic.querySelectorAll('.product-tile');
                if (!tiles.length) return;

                const openTile = (target) => {
                    tiles.forEach((tile) => tile.classList.toggle('is-open', tile === target));
                };

                if (![...tiles].some((tile) => tile.classList.contains('is-open'))) {
                    tiles[0].classList.add('is-open');
                }

                tiles.forEach((tile) => {
                    tile.addEventListener('mouseenter', () => {
                        if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
                            openTile(tile);
                        }
                    });
                });
            });
        },

        setupHeroChips() {
            const chips = document.querySelectorAll('.hero-chip[data-service]');
            if (!chips.length) return;

            const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            let index = [...chips].findIndex((chip) => chip.classList.contains('is-active'));
            if (index < 0) index = 0;

            const highlight = (i) => {
                const chip = chips[i];
                if (!chip) return;
                chips.forEach((c) => c.classList.toggle('is-active', c === chip));
                const key = chip.dataset.service;
                document.querySelectorAll('.service-tab').forEach((tab) => {
                    tab.classList.toggle('is-active', tab.dataset.service === key);
                    tab.setAttribute('aria-selected', tab.dataset.service === key ? 'true' : 'false');
                });
                document.querySelectorAll('.service-detail').forEach((panel) => {
                    panel.classList.toggle('is-active', panel.dataset.service === key);
                });
            };

            highlight(index);

            if (reducedMotion || chips.length < 2) return;

            let timer = window.setInterval(() => {
                index = (index + 1) % chips.length;
                highlight(index);
            }, 3200);

            chips.forEach((chip, i) => {
                chip.addEventListener('mouseenter', () => {
                    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
                    window.clearInterval(timer);
                    index = i;
                    highlight(index);
                });
                chip.addEventListener('mouseleave', () => {
                    window.clearInterval(timer);
                    timer = window.setInterval(() => {
                        index = (index + 1) % chips.length;
                        highlight(index);
                    }, 3200);
                });
            });
        },

        setupScrollReveal() {
            const items = document.querySelectorAll('.reveal');
            if (!items.length) return;

            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                items.forEach((el) => el.classList.add('is-visible'));
                return;
            }

            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.12, rootMargin: '0px 0px -48px 0px' });

            items.forEach((el) => observer.observe(el));
        },

        setupTeamPhotos() {
            document.querySelectorAll('.team-photo img').forEach((img) => {
                const showPhoto = () => {
                    img.closest('.team-photo')?.classList.add('has-photo');
                };
                if (img.complete && img.naturalWidth > 0) showPhoto();
                else {
                    img.addEventListener('load', showPhoto);
                    img.addEventListener('error', () => img.remove());
                }
            });
        },

        toggleMobileMenu(show) {
            document.body.classList.toggle('menu-open', show);
            if (this.scroll.enabled) {
                const y = this.getScrollY();
                this.scroll.target = y;
                this.scroll.current = y;
                this.scroll.velocity = 0;
            }
        },

        getScrollY() {
            return window.scrollY || document.documentElement.scrollTop || 0;
        },

        scrollToHash() {
            const id = (location.hash || '').replace('#', '');
            if (!id) return;
            const el = document.getElementById(id);
            if (!el) return;
            const y = el.getBoundingClientRect().top + this.getScrollY() - 88;
            if (this.scroll.enabled) {
                this.scroll.target = this.clampScrollTarget(y);
                this.scroll.current = this.scroll.target;
                this.scroll.anchorMode = true;
            } else {
                window.scrollTo(0, Math.max(0, y));
            }
        },

        getMaxScrollY() {
            return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        },

        normalizeWheelDelta(event) {
            let delta = event.deltaY;
            if (event.deltaMode === 1) delta *= 16;
            else if (event.deltaMode === 2) delta *= window.innerHeight;
            return delta * this.scroll.wheelMultiplier;
        },

        clampScrollTarget(value) {
            return Math.max(0, Math.min(this.getMaxScrollY(), value));
        },

        lerpFactor(speed, deltaMs) {
            return 1 - Math.exp(-speed * (deltaMs / 1000));
        },

        isScrollableAncestor(node) {
            return (
                node instanceof HTMLElement &&
                node !== document.body &&
                node !== document.documentElement &&
                node.scrollHeight > node.clientHeight + 4 &&
                ['auto', 'scroll', 'overlay'].includes(getComputedStyle(node).overflowY)
            );
        },

        setupSmoothScroll() {
            const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const finePointer = window.matchMedia('(pointer: fine)').matches;
            const y = this.getScrollY();

            this.scroll.current = y;
            this.scroll.target = y;
            this.scroll.lastFrameTime = performance.now();

            const onNativeScroll = () => {
                if (this.scroll.ticking) return;
                const nextY = this.getScrollY();
                this.scroll.current = nextY;
                this.scroll.target = nextY;
                this.scroll.velocity = 0;
                this.handleScroll(nextY);
            };

            if (reduceMotion || !finePointer) {
                window.addEventListener('scroll', onNativeScroll, { passive: true });
                document.documentElement.classList.add('native-scroll');
                return;
            }

            this.scroll.enabled = true;
            document.documentElement.classList.add('smooth-scroll');

            const tick = (now) => {
                const deltaMs = Math.min(48, Math.max(8, now - this.scroll.lastFrameTime));
                this.scroll.lastFrameTime = now;

                if (!document.body.classList.contains('menu-open')) {
                    if (Math.abs(this.scroll.velocity) > 0.15) {
                        this.scroll.target = this.clampScrollTarget(this.scroll.target + this.scroll.velocity);
                        this.scroll.velocity *= this.scroll.momentumDecay;
                    } else {
                        this.scroll.velocity = 0;
                    }
                } else {
                    this.scroll.velocity = 0;
                }

                const speed = this.scroll.anchorMode ? this.scroll.anchorLerpSpeed : this.scroll.lerpSpeed;
                const factor = this.lerpFactor(speed, deltaMs);
                const delta = this.scroll.target - this.scroll.current;

                if (Math.abs(delta) < 0.35 && Math.abs(this.scroll.velocity) < 0.15) {
                    this.scroll.current = this.scroll.target;
                    this.scroll.ticking = false;
                    this.scroll.anchorMode = false;
                    window.scrollTo(0, this.scroll.current);
                    this.handleScroll(this.scroll.current, true);
                    return;
                }

                this.scroll.current += delta * factor;
                window.scrollTo(0, this.scroll.current);
                this.handleScroll(this.scroll.current);

                requestAnimationFrame(tick);
            };

            const start = () => {
                if (this.scroll.ticking || document.body.classList.contains('menu-open')) return;
                this.scroll.ticking = true;
                this.scroll.lastFrameTime = performance.now();
                requestAnimationFrame(tick);
            };
            this.startSmoothTick = start;

            window.addEventListener('wheel', (event) => {
                if (document.body.classList.contains('menu-open')) return;
                if (event.ctrlKey) return;
                if (event.target.closest('textarea, select, [contenteditable="true"], [data-scroll-lock]')) return;

                const path = event.composedPath ? event.composedPath() : [];
                if (path.some((node) => this.isScrollableAncestor(node))) return;

                event.preventDefault();
                this.scroll.anchorMode = false;

                const delta = this.normalizeWheelDelta(event);
                this.scroll.target = this.clampScrollTarget(this.scroll.target + delta);
                this.scroll.velocity = delta * 0.35;
                start();
            }, { passive: false });

            window.addEventListener('keydown', (event) => {
                if (!this.scroll.enabled || document.body.classList.contains('menu-open')) return;
                if (event.target.closest('textarea, select, input, [contenteditable="true"]')) return;

                const step = event.key === 'PageDown' || (event.key === ' ' && !event.shiftKey)
                    ? window.innerHeight * 0.88
                    : event.key === 'PageUp' || (event.key === ' ' && event.shiftKey)
                        ? -window.innerHeight * 0.88
                        : event.key === 'Home'
                            ? -this.scroll.target
                            : event.key === 'End'
                                ? this.getMaxScrollY() - this.scroll.target
                                : event.key === 'ArrowDown'
                                    ? 72
                                    : event.key === 'ArrowUp'
                                        ? -72
                                        : 0;

                if (!step) return;
                event.preventDefault();
                this.scroll.anchorMode = false;
                this.scroll.velocity = 0;
                this.scroll.target = this.clampScrollTarget(this.scroll.target + step);
                start();
            });

            window.addEventListener('scroll', () => {
                if (this.scroll.ticking) return;
                const nextY = this.getScrollY();
                this.scroll.current = nextY;
                this.scroll.target = nextY;
                this.scroll.velocity = 0;
                this.handleScroll(nextY, true);
            }, { passive: true });

            window.addEventListener('resize', () => {
                this.scroll.target = this.clampScrollTarget(this.scroll.target);
                this.scroll.current = this.clampScrollTarget(this.scroll.current);
            }, { passive: true });
        },

        handleSmoothScroll(e) {
            const targetId = e.currentTarget.getAttribute('href');
            if (!targetId || !targetId.startsWith('#') || targetId.length === 1) return;

            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;

            e.preventDefault();
            const offset = 96;
            const top = targetId === '#top'
                ? 0
                : Math.max(0, targetElement.getBoundingClientRect().top + this.getScrollY() - offset);

            if (this.scroll.enabled) {
                this.scroll.anchorMode = true;
                this.scroll.velocity = 0;
                this.scroll.target = top;
                this.startSmoothTick();
                return;
            }

            window.scrollTo({ top, behavior: 'smooth' });
        },

        handleScroll(scrollY, forceParallax) {
            if (!this._scrollEffects) {
                this._scrollEffects = { raf: 0, lastY: -1, pendingY: 0 };
            }

            const state = this._scrollEffects;
            state.pendingY = typeof scrollY === 'number' ? scrollY : this.getScrollY();

            const apply = () => {
                state.raf = 0;
                const y = state.pendingY;
                if (Math.abs(state.lastY - y) < 0.5 && !forceParallax) return;
                state.lastY = y;

                if (this.elements.header && !this.elements.header.classList.contains('header--solid')) {
                    this.elements.header.classList.toggle('scrolled', y > this.config.headerScrollThreshold);
                }

                if (this.elements.heroBackground && y < window.innerHeight * 1.15) {
                    this.elements.heroBackground.style.transform = `translate3d(0, ${(y * 0.1).toFixed(1)}px, 0)`;
                } else if (this.elements.heroBackground) {
                    this.elements.heroBackground.style.transform = '';
                }
            };

            if (forceParallax) {
                if (state.raf) cancelAnimationFrame(state.raf);
                apply();
                return;
            }

            if (!state.raf) {
                state.raf = requestAnimationFrame(apply);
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
            formData.append('from_name', `${data.firstName} ${data.lastName}`.trim());
            formData.append('replyto', data.email);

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
                if (document.body.classList.contains('menu-open')) this.toggleMobileMenu(false);
                if (this.elements.toast) this.elements.toast.classList.remove('show');
            }
        }
    };

    document.addEventListener('DOMContentLoaded', () => App.init());
})();
