/* ==========================================================================
   SynchroServe — Enhanced Visual Effects Engine (effects.js)
   Particles, 3D tilt, magnetic buttons, ripples, wipe reveals, ticker
   ========================================================================== */

(function () {
    'use strict';

    /* ══════════════════════════════════════════════════════════════════════
       1. PARTICLE CANVAS — hero background
    ══════════════════════════════════════════════════════════════════════ */
    function initParticles() {
        const heroSection = document.querySelector('.hero-section');
        if (!heroSection) return;

        const canvas = document.createElement('canvas');
        canvas.id = 'particle-canvas';
        heroSection.insertBefore(canvas, heroSection.firstChild);

        const ctx = canvas.getContext('2d');
        const particles = [];
        const PARTICLE_COUNT = 60;

        const resize = () => {
            canvas.width  = heroSection.offsetWidth;
            canvas.height = heroSection.offsetHeight;
        };
        resize();
        window.addEventListener('resize', resize, { passive: true });

        for (let i = 0; i < PARTICLE_COUNT; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                r: Math.random() * 2.5 + 0.5,
                dx: (Math.random() - 0.5) * 0.5,
                dy: (Math.random() - 0.5) * 0.5,
                alpha: Math.random() * 0.6 + 0.1,
                color: Math.random() > 0.5 ? '37,99,235' : '124,58,237',
            });
        }

        function drawParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
                ctx.fill();

                p.x += p.dx;
                p.y += p.dy;

                if (p.x < 0 || p.x > canvas.width)  p.dx *= -1;
                if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
            });

            // Draw connecting lines between close particles
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 110) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(37,99,235,${0.15 * (1 - dist / 110)})`;
                        ctx.lineWidth = 0.6;
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }

            requestAnimationFrame(drawParticles);
        }
        drawParticles();
    }

    /* ══════════════════════════════════════════════════════════════════════
       2. FLOATING ORB ELEMENTS — hero & about
    ══════════════════════════════════════════════════════════════════════ */
    function injectOrbs() {
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            ['orb orb-1', 'orb orb-2', 'orb orb-3'].forEach(cls => {
                const div = document.createElement('div');
                div.className = cls;
                heroSection.insertBefore(div, heroSection.firstChild);
            });
            // Hero morphing blob
            const blob = document.createElement('div');
            blob.className = 'hero-blob';
            heroSection.insertBefore(blob, heroSection.firstChild);
        }

        const aboutSection = document.querySelector('.about-section');
        if (aboutSection) {
            ['orb orb-a1', 'orb orb-a2'].forEach(cls => {
                const div = document.createElement('div');
                div.className = cls;
                aboutSection.insertBefore(div, aboutSection.firstChild);
            });
        }
    }

    /* ══════════════════════════════════════════════════════════════════════
       3. FLOATING TECH ICONS — hero decoration
    ══════════════════════════════════════════════════════════════════════ */
    function injectFloatingIcons() {
        const heroSection = document.querySelector('.hero-section');
        if (!heroSection) return;

        const icons = ['☁️', '⚙️', '📊', '🔧', '💻', '🚀', '🐳', '🔗'];
        const wrapper = document.createElement('div');
        wrapper.className = 'floating-icons';
        icons.forEach(icon => {
            const span = document.createElement('span');
            span.className = 'float-icon';
            span.textContent = icon;
            wrapper.appendChild(span);
        });
        heroSection.insertBefore(wrapper, heroSection.firstChild);
    }

    /* ══════════════════════════════════════════════════════════════════════
       4. MESH GRID BACKGROUND on select sections
    ══════════════════════════════════════════════════════════════════════ */
    function injectMeshBg() {
        ['.courses-section', '.contact-section', '.faq-section'].forEach(sel => {
            const el = document.querySelector(sel);
            if (el) el.classList.add('mesh-bg');
        });
    }

    /* ══════════════════════════════════════════════════════════════════════
       5. TICKER STRIP — inject between placements and support sections
    ══════════════════════════════════════════════════════════════════════ */
    function injectTicker() {
        const support = document.querySelector('.support-section');
        if (!support) return;

        const items = [
            '20,000+ Students Trained', 'Cloud & DevOps', '95% Placement Rate',
            'AI & Data Science', '500+ Hiring Partners', 'Full Stack Development',
            '12 LPA Highest Package', 'Government Programs', 'Industry-Ready Skills',
            'Expert Mentorship', '20+ Years Excellence', 'Hyderabad Campus',
        ];
        // Duplicate for seamless loop
        const allItems = [...items, ...items];

        const strip = document.createElement('div');
        strip.className = 'ticker-strip';
        strip.setAttribute('aria-hidden', 'true');

        const inner = document.createElement('div');
        inner.className = 'ticker-inner';

        allItems.forEach(text => {
            const span = document.createElement('span');
            const dot  = document.createElement('span');
            dot.className = 'ticker-dot';
            span.appendChild(dot);
            span.appendChild(document.createTextNode(' ' + text));
            inner.appendChild(span);
        });

        strip.appendChild(inner);
        support.before(strip);
    }

    /* ══════════════════════════════════════════════════════════════════════
       6. NEW RICH WAVE / CURVE SECTION DIVIDERS
          Replace existing flat section-divider divs and add more variety
    ══════════════════════════════════════════════════════════════════════ */
    function enhanceDividers() {
        // Replace existing wave-divider alt-X SVG paths with animated multi-layer versions
        const dividers = document.querySelectorAll('.wave-divider');
        dividers.forEach((div, idx) => {
            // Add wrapper for multi-layer rendering
            div.style.height = 'auto';
            div.style.overflow = 'hidden';

            const svg = div.querySelector('.wave-svg');
            if (!svg) return;

            // Add a second subtle wave layer
            const path2 = svg.querySelector('path');
            if (!path2) return;

            const path1Clone = path2.cloneNode();
            path1Clone.setAttribute('opacity', '0.35');
            path1Clone.setAttribute('style', `
                animation: waveShiftSub${idx} ${6 + idx}s ease-in-out infinite alternate;
            `);

            // Inject a style for this clone
            if (!document.getElementById(`wsd-${idx}`)) {
                const styleEl = document.createElement('style');
                styleEl.id = `wsd-${idx}`;
                styleEl.textContent = `
                    @keyframes waveShiftSub${idx} {
                        0%   { transform: translateX(0) scaleY(1); }
                        100% { transform: translateX(${idx % 2 === 0 ? '' : '-'}${20 + idx * 5}px) scaleY(${0.9 + (idx % 3) * 0.06}); }
                    }
                    .wave-divider:nth-of-type(${idx + 1}) .wave-layer-extra {
                        animation: waveShiftSub${idx} ${6 + idx}s ease-in-out infinite alternate;
                    }
                `;
                document.head.appendChild(styleEl);
            }
            path1Clone.classList.add('wave-layer-extra');
            svg.insertBefore(path1Clone, path2);
        });
    }

    /* ══════════════════════════════════════════════════════════════════════
       7. ADD EXTRA CURVE / TRIANGLE DIVIDERS between sections
    ══════════════════════════════════════════════════════════════════════ */
    function injectExtraDividers() {
        // Inject a triangle divider before footer
        const footer = document.querySelector('.footer-section');
        if (footer) {
            const tri = document.createElement('div');
            tri.className = 'triangle-divider';
            tri.setAttribute('aria-hidden', 'true');
            tri.innerHTML = `
            <svg viewBox="0 0 1440 70" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
                <polygon points="0,70 720,0 1440,70" fill="#1e293b" opacity="0.9"/>
                <polygon points="0,70 360,20 720,60 1080,10 1440,70" fill="#2563eb" opacity="0.15"/>
            </svg>`;
            footer.before(tri);
        }

        // Inject a zigzag before gallery
        const gallery = document.querySelector('.gallery-section');
        if (gallery) {
            const zz = document.createElement('div');
            zz.className = 'zigzag-divider';
            zz.setAttribute('aria-hidden', 'true');
            // Already styled with CSS ::after pseudo
            gallery.before(zz);
        }
    }

    /* ══════════════════════════════════════════════════════════════════════
       8. 3D CARD TILT on course-cards, why-cards, support-cards
    ══════════════════════════════════════════════════════════════════════ */
    function initTiltCards() {
        const cards = document.querySelectorAll(
            '.course-card, .why-card, .support-card, .program-card, .p-stat-card, .program-stat-card'
        );

        cards.forEach(card => {
            card.classList.add('tilt-card');

            // Inject shine layer
            const shine = document.createElement('div');
            shine.className = 'tilt-shine';
            card.style.position = 'relative';
            card.appendChild(shine);

            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const cx = rect.left + rect.width / 2;
                const cy = rect.top  + rect.height / 2;
                const dx = (e.clientX - cx) / (rect.width  / 2);
                const dy = (e.clientY - cy) / (rect.height / 2);

                const tiltX = dy * -10; // pitch
                const tiltY = dx * 10;  // yaw

                card.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-6px) scale(1.02)`;

                // Update shine position
                const mx = ((e.clientX - rect.left) / rect.width)  * 100;
                const my = ((e.clientY - rect.top)  / rect.height) * 100;
                shine.style.setProperty('--mx', `${mx}%`);
                shine.style.setProperty('--my', `${my}%`);
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    }

    /* ══════════════════════════════════════════════════════════════════════
       9. MAGNETIC BUTTON EFFECT on CTAs
    ══════════════════════════════════════════════════════════════════════ */
    function initMagneticButtons() {
        const btns = document.querySelectorAll('.btn-primary, .btn-secondary');
        btns.forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const cx = rect.left + rect.width  / 2;
                const cy = rect.top  + rect.height / 2;
                const dx = (e.clientX - cx) * 0.25;
                const dy = (e.clientY - cy) * 0.25;
                btn.style.transform = `translate(${dx}px, ${dy}px)`;
            });
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = '';
            });
        });
    }

    /* ══════════════════════════════════════════════════════════════════════
       10. RIPPLE CLICK EFFECT on buttons
    ══════════════════════════════════════════════════════════════════════ */
    function initRipple() {
        document.addEventListener('click', (e) => {
            const btn = e.target.closest('.btn');
            if (!btn) return;

            const ripple = document.createElement('span');
            const rect   = btn.getBoundingClientRect();
            const size   = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top  - size / 2;

            Object.assign(ripple.style, {
                position: 'absolute',
                width:  size + 'px',
                height: size + 'px',
                left:   x + 'px',
                top:    y + 'px',
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.3)',
                transform: 'scale(0)',
                animation: 'rippleOut 0.6s ease-out forwards',
                pointerEvents: 'none',
                zIndex: '99',
            });

            if (!document.getElementById('ripple-style')) {
                const s = document.createElement('style');
                s.id = 'ripple-style';
                s.textContent = `@keyframes rippleOut { to { transform: scale(3); opacity: 0; } }`;
                document.head.appendChild(s);
            }

            const pos = getComputedStyle(btn).position;
            if (pos === 'static') btn.style.position = 'relative';
            btn.style.overflow = 'hidden';
            btn.appendChild(ripple);
            ripple.addEventListener('animationend', () => ripple.remove());
        });
    }

    /* ══════════════════════════════════════════════════════════════════════
       11. WIPE-REVEAL ENTRANCE for why-us section
    ══════════════════════════════════════════════════════════════════════ */
    function initWipeReveals() {
        const wipeEls = document.querySelectorAll('.why-us-section, .programs-section');
        wipeEls.forEach(el => {
            el.classList.add('wipe-reveal');
            const obs = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setTimeout(() => el.classList.add('wipe-done'), 100);
                        obs.disconnect();
                    }
                });
            }, { threshold: 0.15 });
            obs.observe(el);
        });
    }

    /* ══════════════════════════════════════════════════════════════════════
       12. GLASS-SHIMMER on review cards & student cards
    ══════════════════════════════════════════════════════════════════════ */
    function initGlassShimmer() {
        document.querySelectorAll('.review-card, .student-card, .glass-card').forEach(el => {
            el.classList.add('glass-shimmer');
        });
    }

    /* ══════════════════════════════════════════════════════════════════════
       13. SPOTLIGHT EFFECT on placements & contact sections
    ══════════════════════════════════════════════════════════════════════ */
    function initSpotlight() {
        ['.placements-section', '.contact-section'].forEach(sel => {
            const el = document.querySelector(sel);
            if (el) el.classList.add('spotlight-section');
        });
    }

    /* ══════════════════════════════════════════════════════════════════════
       14. ANIMATED LINE DECORATORS in about section features
    ══════════════════════════════════════════════════════════════════════ */
    function injectLineDecorators() {
        const aboutFeatures = document.querySelector('.about-features');
        if (!aboutFeatures) return;

        const items = aboutFeatures.querySelectorAll('.about-feature-item');
        items.forEach((item, i) => {
            if (i < items.length - 1) {
                const ld = document.createElement('div');
                ld.className = 'line-decorator';
                ld.setAttribute('aria-hidden', 'true');
                ld.innerHTML = `
                    <div class="ld-line"></div>
                    <div class="ld-dot"></div>
                    <div class="ld-line"></div>
                `;
                item.after(ld);
            }
        });
    }

    /* ══════════════════════════════════════════════════════════════════════
       15. MOUSE-TRACK PARALLAX on hero image
    ══════════════════════════════════════════════════════════════════════ */
    function initMouseParallax() {
        const heroImg = document.querySelector('.hero-img');
        if (!heroImg) return;

        document.addEventListener('mousemove', (e) => {
            const xFrac = (e.clientX / window.innerWidth  - 0.5) * 12;
            const yFrac = (e.clientY / window.innerHeight - 0.5) * 8;
            heroImg.style.transform = `scale(1.05) translate(${xFrac}px, ${yFrac}px)`;
        }, { passive: true });
    }

    /* ══════════════════════════════════════════════════════════════════════
       16. STAGGER IN support cards with pulse-ring on icons
    ══════════════════════════════════════════════════════════════════════ */
    function initSupportIconPulse() {
        document.querySelectorAll('.support-icon, .c-icon-wrapper').forEach(icon => {
            icon.classList.add('pulse-ring');
        });
    }

    /* ══════════════════════════════════════════════════════════════════════
       17. SMOOTH HERO STATS GLOW on viewport enter
    ══════════════════════════════════════════════════════════════════════ */
    function initStatGlow() {
        const stats = document.querySelectorAll('.stat-item');
        const obs = new IntersectionObserver((entries) => {
            entries.forEach((entry, i) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.background = 'rgba(37,99,235,0.08)';
                        entry.target.style.borderRadius = '12px';
                        entry.target.style.transition = 'background 0.5s ease';
                        setTimeout(() => { entry.target.style.background = ''; }, 1200);
                    }, i * 150);
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        stats.forEach(s => obs.observe(s));
    }

    /* ══════════════════════════════════════════════════════════════════════
       18. HERO SECTION — inject decorative SVG wave at the bottom
    ══════════════════════════════════════════════════════════════════════ */
    function injectHeroBottomWave() {
        // The wave divider after hero already exists in HTML, just add class
        const firstDivider = document.querySelector('.wave-divider.alt-1');
        if (firstDivider) {
            firstDivider.style.marginTop = '-2px';
        }
    }

    /* ══════════════════════════════════════════════════════════════════════
       INIT ALL
    ══════════════════════════════════════════════════════════════════════ */
    function init() {
        injectOrbs();
        injectFloatingIcons();
        injectMeshBg();
        injectTicker();
        enhanceDividers();
        injectExtraDividers();
        injectLineDecorators();
        initSpotlight();
        initGlassShimmer();
        initWipeReveals();
        initStatGlow();
        injectHeroBottomWave();

        // Delay slightly to not block render
        setTimeout(() => {
            initParticles();
            initTiltCards();
            initMagneticButtons();
            initRipple();
            initMouseParallax();
            initSupportIconPulse();
        }, 300);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
