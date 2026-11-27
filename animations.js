/* ==========================================================================
   SynchroServe — Scroll Animation Engine (animations.js)
   Adds data-anim attributes to every section element, then drives
   a single IntersectionObserver to apply the .ss-visible class.
   ========================================================================== */

(function () {
    'use strict';

    /* ── Scroll Progress Bar ── */
    const progressBar = document.createElement('div');
    progressBar.id = 'scroll-progress';
    document.body.prepend(progressBar);

    /* ── Scroll progress ── */
    window.addEventListener('scroll', () => {
        const docH = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const prog = (window.scrollY / docH) * 100;
        progressBar.style.width = prog + '%';
    }, { passive: true });

    /* ────────────────────────────────────────────────────────────────
       REGISTER ANIMATIONS ON EVERY ELEMENT
       We walk the DOM and tag each element with data-anim + data-delay
    ──────────────────────────────────────────────────────────────── */

    function tag(el, anim, delay) {
        if (!el) return;
        el.setAttribute('data-anim', anim || 'up');
        if (delay) el.setAttribute('data-delay', delay);
    }

    function tagAll(selector, anim, baseDelay, stepDelay) {
        document.querySelectorAll(selector).forEach((el, i) => {
            tag(el, anim, baseDelay + i * (stepDelay || 100));
        });
    }

    /* ── HERO SECTION ── */
    // Apply named classes for CSS-only animation (fires on page load)
    const heroTagline = document.querySelector('.hero-section .tagline');
    const heroTitle   = document.querySelector('.hero-section .hero-title');
    const heroDesc    = document.querySelector('.hero-section .hero-description');
    const heroCtas    = document.querySelector('.hero-section .hero-ctas');
    const heroStats   = document.querySelector('.hero-section .hero-stats');
    const heroVisual  = document.querySelector('.hero-section .hero-visual');
    const heroBadge   = document.querySelector('.hero-section .badge-card');

    if (heroTagline) heroTagline.classList.add('hero-tagline-anim');
    if (heroTitle)   heroTitle.classList.add('hero-title-anim');
    if (heroDesc)    heroDesc.classList.add('hero-desc-anim');
    if (heroCtas)    heroCtas.classList.add('hero-ctas-anim');
    if (heroStats)   heroStats.classList.add('hero-stats-anim');
    if (heroVisual)  heroVisual.classList.add('hero-image-anim');

    // Stats individual bounce (also observer-driven for reload)
    document.querySelectorAll('.hero-stats .stat-item').forEach((el, i) => {
        tag(el, 'bounce', 200 + i * 100);
    });

    /* ── ABOUT SECTION ── */
    tag(document.querySelector('.about-section .section-tag'), 'up', 0);
    tag(document.querySelector('.about-section .section-title'), 'up', 100);
    tag(document.querySelector('.about-section .section-description'), 'up', 200);
    tag(document.querySelector('.about-visual'), 'left', 0);
    tag(document.querySelector('.circular-badge'), 'zoom', 500);
    tagAll('.about-feature-item', 'left', 100, 120);

    /* ── COURSES SECTION ── */
    tag(document.querySelector('.courses-section .section-tag'), 'up', 0);
    tag(document.querySelector('.courses-section .section-title'), 'up', 100);
    tag(document.querySelector('.courses-section .section-subtitle'), 'up', 200);
    document.querySelectorAll('.course-card').forEach((el, i) => {
        tag(el, 'flip-up', 150 + i * 150);
    });

    /* ── WHY CHOOSE US ── */
    tag(document.querySelector('.why-us-section .section-tag'), 'up', 0);
    tag(document.querySelector('.why-us-section .section-title'), 'up', 100);
    tag(document.querySelector('.why-us-section .section-subtitle'), 'up', 200);
    document.querySelectorAll('.why-card').forEach((el, i) => {
        tag(el, i % 2 === 0 ? 'left' : 'right', 100 + i * 100);
    });

    /* ── PLACEMENTS SECTION ── */
    tag(document.querySelector('.placements-section .section-tag'), 'up', 0);
    tag(document.querySelector('.placements-section .section-title'), 'up', 100);
    tag(document.querySelector('.placements-section .section-subtitle'), 'up', 200);
    // Company logos
    document.querySelectorAll('.placements-section img, .placement-logo, .company-logo').forEach((el, i) => {
        tag(el, 'bounce', 50 + i * 60);
    });

    /* ── SUPPORT / CAREER SERVICES SECTION ── */
    tag(document.querySelector('.support-section .section-tag'), 'up', 0);
    tag(document.querySelector('.support-section .section-title'), 'up', 100);
    tag(document.querySelector('.support-section .section-subtitle'), 'up', 200);
    document.querySelectorAll('.support-card').forEach((el, i) => {
        tag(el, i % 2 === 0 ? 'left' : 'right', 100 + i * 100);
    });

    /* ── GOVERNMENT PROGRAMS SECTION ── */
    tag(document.querySelector('.programs-section .section-tag'), 'up', 0);
    tag(document.querySelector('.programs-section .section-title'), 'up', 100);
    tag(document.querySelector('.programs-section .section-subtitle'), 'up', 200);
    document.querySelectorAll('.program-stat-card').forEach((el, i) => {
        tag(el, 'bounce', 100 + i * 120);
    });
    document.querySelectorAll('.program-card').forEach((el, i) => {
        tag(el, 'up-zoom', 150 + i * 100);
    });

    /* ── PROGRAM LOGO SECTION ── */
    tag(document.querySelector('.program-logo-section .section-tag'), 'up', 0);
    tag(document.querySelector('.program-logo-section .section-title'), 'up', 100);
    document.querySelectorAll('.program-logo-item').forEach((el, i) => {
        tag(el, 'bounce', 50 + i * 80);
    });

    /* ── REVIEWS / TESTIMONIALS SECTION ── */
    tag(document.querySelector('#services .section-tag, #reviews .section-tag'), 'up', 0);
    tag(document.querySelector('#services .section-title, #reviews .section-title'), 'up', 100);
    tag(document.querySelector('#services .section-subtitle, #reviews .section-subtitle'), 'up', 200);
    document.querySelectorAll('.review-card, .testimonial-card').forEach((el, i) => {
        tag(el, 'up-zoom', 100 + i * 120);
    });

    /* ── GALLERY SECTION ── */
    tag(document.querySelector('#gallery .section-tag'), 'up', 0);
    tag(document.querySelector('#gallery .section-title'), 'up', 100);
    document.querySelectorAll('.gallery-item, .gallery-img, .gallery-grid img').forEach((el, i) => {
        tag(el, 'zoom', 50 + i * 70);
    });

    /* ── FAQ SECTION ── */
    tag(document.querySelector('.faq-section .section-tag'), 'up', 0);
    tag(document.querySelector('.faq-section .section-title'), 'up', 100);
    document.querySelectorAll('.faq-item').forEach((el, i) => {
        tag(el, 'up', 100 + i * 80);
    });

    /* ── CONTACT SECTION ── */
    tag(document.querySelector('#contact .section-tag'), 'up', 0);
    tag(document.querySelector('#contact .section-title'), 'up', 100);
    tag(document.querySelector('#contact .section-subtitle, #contact .contact-intro'), 'up', 200);
    tag(document.querySelector('.contact-info, .contact-details'), 'left', 200);
    document.querySelectorAll('.contact-info-item, .contact-detail-item').forEach((el, i) => {
        tag(el, 'left', 200 + i * 100);
    });
    document.querySelectorAll('.form-group').forEach((el, i) => {
        tag(el, 'up', 200 + i * 80);
    });
    tag(document.querySelector('#contact button[type="submit"], .contact-form .btn'), 'bounce', 600);

    /* ── MAP SECTION ── */
    tag(document.querySelector('.map-section .section-tag'), 'up', 0);
    tag(document.querySelector('.map-section .section-title'), 'up', 100);
    tag(document.querySelector('.map-section .section-subtitle'), 'up', 200);
    tag(document.querySelector('.google-map-container'), 'zoom', 200);
    tag(document.querySelector('.location-card'), 'up', 400);

    /* ── FOOTER ── */
    tag(document.querySelector('.footer-brand-col'), 'up', 0);
    document.querySelectorAll('.footer-links-col').forEach((el, i) => {
        tag(el, 'up', 100 + i * 100);
    });

    /* ────────────────────────────────────────────────────────────────
       INTERSECTION OBSERVER ENGINE
       Fires .ss-visible when element crosses the viewport threshold
    ──────────────────────────────────────────────────────────────── */

    const THRESHOLD  = 0.1;
    const ROOT_MARGIN = '0px 0px -60px 0px';

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('ss-visible');
                observer.unobserve(entry.target); // animate once
            }
        });
    }, { threshold: THRESHOLD, rootMargin: ROOT_MARGIN });

    // Observe every element that has data-anim
    document.querySelectorAll('[data-anim]').forEach(el => observer.observe(el));

    /* ────────────────────────────────────────────────────────────────
       ANIMATED NUMBER COUNTER
       Elements with class .count-up and data-target="1234"
    ──────────────────────────────────────────────────────────────── */

    function animateCounter(el) {
        const raw = el.textContent.trim();
        const num = parseFloat(raw.replace(/[^0-9.]/g, ''));
        const suffix = raw.replace(/[0-9.,]/g, '').trim(); // e.g. "+", "%", "K"
        if (isNaN(num)) return;

        const duration = 1800;
        const start = performance.now();

        function step(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(eased * num);
            el.textContent = (num % 1 !== 0 ? current.toFixed(0) : current) + suffix;
            if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
    }

    // Counter observer — runs on stat numbers
    const statObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                statObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    // Apply to hero stats and program stats
    document.querySelectorAll('.stat-num, .program-stat-card h3').forEach(el => {
        statObserver.observe(el);
    });

    /* ────────────────────────────────────────────────────────────────
       SECTION HEADER TYPING EFFECT on .gradient-text spans
       Runs once when first visible
    ──────────────────────────────────────────────────────────────── */

    /* Simple char-reveal on gradient headings */
    const gradientTextObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const text = el.textContent;
                el.textContent = '';
                el.style.opacity = '1';
                let i = 0;
                const interval = setInterval(() => {
                    el.textContent += text[i];
                    i++;
                    if (i >= text.length) clearInterval(interval);
                }, 40);
                gradientTextObserver.unobserve(el);
            }
        });
    }, { threshold: 0.8 });

    document.querySelectorAll('.section-title .gradient-text').forEach(el => {
        el.style.opacity = '0';
        gradientTextObserver.observe(el);
    });

    /* ────────────────────────────────────────────────────────────────
       PARALLAX on hero background shapes / section backgrounds
    ──────────────────────────────────────────────────────────────── */
    const heroSection = document.querySelector('.hero-section');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        // Subtle hero parallax
        if (heroSection && scrollY < window.innerHeight * 1.5) {
            const heroImg = heroSection.querySelector('.hero-img');
            if (heroImg) {
                heroImg.style.transform = `scale(1.05) translateY(${scrollY * 0.08}px)`;
            }
        }
    }, { passive: true });

    /* ────────────────────────────────────────────────────────────────
       SECTION ENTRANCE UNDERLINE ACCENT
       Draws an animated underline under section titles when visible
    ──────────────────────────────────────────────────────────────── */
    document.querySelectorAll('.section-header').forEach(header => {
        // Only inject if not already injected
        if (header.querySelector('.section-underline')) return;
        const div = document.createElement('div');
        div.className = 'section-underline';
        Object.assign(div.style, {
            height: '3px',
            width: '60px',
            background: 'linear-gradient(90deg, #2563eb, #7c3aed)',
            borderRadius: '4px',
            margin: '12px auto 0',
            transform: 'scaleX(0)',
            transformOrigin: 'left',
            transition: 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.3s',
            opacity: '0',
        });
        header.appendChild(div);

        const underlineObserver = new IntersectionObserver((entries) => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    div.style.opacity = '1';
                    div.style.transform = 'scaleX(1)';
                    underlineObserver.disconnect();
                }
            });
        }, { threshold: 0.5 });
        underlineObserver.observe(header);
    });

    /* ────────────────────────────────────────────────────────────────
       STAGGER GRID CHILDREN AUTOMATICALLY
       Any .ss-stagger-grid has its direct children staggered
    ──────────────────────────────────────────────────────────────── */
    document.querySelectorAll('.courses-grid, .why-us-grid, .programs-grid, .support-grid').forEach(grid => {
        Array.from(grid.children).forEach((child, i) => {
            if (!child.hasAttribute('data-anim')) {
                tag(child, 'up', 100 + i * 100);
                observer.observe(child);
            }
        });
    });

    /* ────────────────────────────────────────────────────────────────
       RE-OBSERVE any newly added [data-anim] elements
       (handles dynamically injected content)
    ──────────────────────────────────────────────────────────────── */
    document.querySelectorAll('[data-anim]').forEach(el => {
        if (!el.classList.contains('ss-visible')) {
            observer.observe(el);
        }
    });

})();
