/* ==========================================================================
   SynchroServe Website Interactions & Script Logic - Modern ES6
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Mobile Menu Drawer & Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            mobileToggle.classList.toggle('open');
            navMenu.classList.toggle('open');
        });

        // Close menu when clicking navigation links
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('open');
                navMenu.classList.remove('open');
            });
        });

        // Close menu when clicking outside of the navbar area
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
                mobileToggle.classList.remove('open');
                navMenu.classList.remove('open');
            }
        });
    }

    // 2. Sticky frosted Header Scroll effect
    const header = document.getElementById('header');
    const backToTopBtn = document.getElementById('back-to-top');

    const handleScrollEffects = () => {
        const scrollPos = window.scrollY;
        
        // Sticky Header styling
        if (scrollPos > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Float back-to-top button
        if (scrollPos > 500) {
            backToTopBtn.classList.add('active');
        } else {
            backToTopBtn.classList.remove('active');
        }
    };

    window.addEventListener('scroll', handleScrollEffects, { passive: true });
    handleScrollEffects(); // Trigger once on load

    // 3. Active Link Moving Underline Indicator
    const indicator = document.querySelector('.active-indicator');
    
    const updateActiveIndicator = (activeLink) => {
        if (!activeLink || !indicator || !navMenu) return;
        
        // Only trigger indicator on desktop layouts where menu is not inside mobile drawer
        if (window.innerWidth > 768) {
            const navMenuRect = navMenu.getBoundingClientRect();
            const linkRect = activeLink.getBoundingClientRect();
            indicator.style.opacity = '1';
            indicator.style.width = `${linkRect.width}px`;
            indicator.style.left = `${linkRect.left - navMenuRect.left}px`;
        } else {
            indicator.style.opacity = '0';
        }
    };

    // Position indicator under the default active link (on DOM ready and after fonts/images load)
    const syncActiveIndicator = () => {
        const currentActive = document.querySelector('.nav-link.active');
        updateActiveIndicator(currentActive);
    };
    setTimeout(syncActiveIndicator, 200);
    window.addEventListener('load', syncActiveIndicator);

    // Re-align indicator on window resizing
    window.addEventListener('resize', syncActiveIndicator);

    // 4. Scroll Spy: Auto Highlight Navigation Links based on page position (homepage only)
    const sections = document.querySelectorAll('section[id]');
    
    const scrollSpy = () => {
        if (document.body.classList.contains('subpage')) return;
        const scrollY = window.pageYOffset;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120; // Offset for sticky navbar height
            const sectionId = current.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                        updateActiveIndicator(link);
                    }
                });
            }
        });
    };
    
    window.addEventListener('scroll', scrollSpy, { passive: true });

    // Smooth scroll for internal hash links; allow normal navigation for multi-page links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (!targetId || !targetId.startsWith('#')) {
                return;
            }
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                e.preventDefault();
                window.scrollTo({
                    top: targetSection.offsetTop - 80, // Offset matching sticky height
                    behavior: 'smooth'
                });
            }
        });
    });

    // 5. Scroll Reveal Animation using Intersection Observer API
    const revealElements = document.querySelectorAll('.reveal-on-scroll');

    if ('IntersectionObserver' in window) {
        // Hide elements initially only when IntersectionObserver is active and supported
        revealElements.forEach(element => {
            element.classList.add('reveal-hidden');
        });

        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.remove('reveal-hidden');
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target); // Stop tracking once animated
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -20px 0px'
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    } else {
        // Fallback for older browsers: make everything visible
        revealElements.forEach(element => {
            element.classList.remove('reveal-hidden');
            element.classList.add('revealed');
        });
    }

    // 6. Interactive FAQ & Syllabus Accordion Panels
    const faqTriggers = document.querySelectorAll('.faq-trigger');

    faqTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const faqItem = trigger.parentElement;
            const faqPanel = trigger.nextElementSibling;
            const container = faqItem.parentElement;
            const isCurrentlyActive = faqItem.classList.contains('active');

            // Close active sibling items within the same accordion container
            container.querySelectorAll(':scope > .faq-item').forEach(item => {
                item.classList.remove('active');
                const panel = item.querySelector('.faq-panel');
                const btn = item.querySelector('.faq-trigger');
                if (panel) panel.style.maxHeight = null;
                if (btn) btn.setAttribute('aria-expanded', 'false');
            });

            // Toggle selected panel
            if (!isCurrentlyActive) {
                faqItem.classList.add('active');
                faqPanel.style.maxHeight = faqPanel.scrollHeight + 'px';
                trigger.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // 7. Form Submission Handling (Mock APIs & Premium notifications)
    const mainForm = document.getElementById('main-contact-form');
    const subscribeForm = document.getElementById('newsletter-subscribe');

    // Helper for beautiful custom toast alerts
    const showToastAlert = (message, isSuccess = true) => {
        const toast = document.createElement('div');
        toast.className = `custom-toast ${isSuccess ? 'success' : 'error'}`;
        toast.innerHTML = `
            <div class="toast-content">
                <span class="toast-icon">${isSuccess ? '✅' : '❌'}</span>
                <span class="toast-msg">${message}</span>
            </div>
        `;
        
        // Toast custom styles injection dynamically to prevent global clutter
        Object.assign(toast.style, {
            position: 'fixed',
            bottom: '40px',
            left: '50%',
            transform: 'translateX(-50%) translateY(100px)',
            background: isSuccess ? '#16a34a' : '#dc2626',
            color: '#ffffff',
            padding: '1rem 2rem',
            borderRadius: '12px',
            boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.2)',
            zIndex: '9999',
            fontFamily: "'Outfit', sans-serif",
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            opacity: '0',
            transition: 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
        });

        document.body.appendChild(toast);

        // Slide up and fade in
        setTimeout(() => {
            toast.style.transform = 'translateX(-50%) translateY(0)';
            toast.style.opacity = '1';
        }, 100);

        // Slide down, fade out, and destroy
        setTimeout(() => {
            toast.style.transform = 'translateX(-50%) translateY(100px)';
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 500);
        }, 4000);
    };

    if (mainForm) {
        mainForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form inputs for feedback
            const firstName = document.getElementById('first-name').value;
            const courseInterest = document.getElementById('course-interest');
            const courseText = courseInterest.options[courseInterest.selectedIndex].text;

            // Animate submit button text dynamically
            const submitBtn = mainForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.disabled = true;
            submitBtn.textContent = 'Submitting...';

            setTimeout(() => {
                showToastAlert(`Thank you, ${firstName}! Our advisers will contact you shortly regarding ${courseText}.`);
                mainForm.reset();
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
            }, 1200);
        });
    }

    if (subscribeForm) {
        subscribeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = subscribeForm.querySelector('input');
            const emailVal = emailInput.value;

            // Animate subscribe button
            const subBtn = subscribeForm.querySelector('button');
            subBtn.disabled = true;
            subBtn.textContent = 'Done';

            setTimeout(() => {
                showToastAlert(`Successfully subscribed ${emailVal} to SynchroServe news!`);
                subscribeForm.reset();
                subBtn.disabled = false;
                subBtn.textContent = 'Subscribe';
            }, 850);
        });
    }

    // 8. Pre-select enquiry interest when navigated from Test Prep or Study Abroad CTAs
    const courseInterestSelect = document.getElementById('course-interest');
    if (courseInterestSelect) {
        const params = new URLSearchParams(window.location.search);
        const interestParam = params.get('interest');
        if (interestParam) {
            const matchingOption = Array.from(courseInterestSelect.options).find(
                opt => opt.value === interestParam
            );
            if (matchingOption) {
                courseInterestSelect.value = interestParam;
            }
        }
    }

    // 9. Homepage Promotional Carousel (GRE, TOEFL, GMAT, Study Abroad)
    const promoCarousel = document.getElementById('promo-carousel');
    if (promoCarousel) {
        const track = promoCarousel.querySelector('.promo-carousel-track');
        const slides = Array.from(promoCarousel.querySelectorAll('.promo-slide'));
        const tabBtns = Array.from(promoCarousel.querySelectorAll('.promo-tab-btn'));
        const prevBtn = document.getElementById('promo-prev');
        const nextBtn = document.getElementById('promo-next');
        const counterEl = document.getElementById('promo-counter');
        let currentIndex = 0;
        let autoTimer = null;

        const updateCarousel = (index) => {
            if (!slides.length || !track) return;
            currentIndex = (index + slides.length) % slides.length;
            track.style.transform = `translateX(-${currentIndex * 100}%)`;

            slides.forEach((slide, i) => {
                slide.setAttribute('aria-hidden', i !== currentIndex ? 'true' : 'false');
            });

            tabBtns.forEach((btn, i) => {
                const isActive = i === currentIndex;
                btn.classList.toggle('active', isActive);
                btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
            });

            if (counterEl) {
                counterEl.textContent = `${currentIndex + 1} / ${slides.length}`;
            }
        };

        const startAutoPlay = () => {
            stopAutoPlay();
            if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                return;
            }
            autoTimer = setInterval(() => updateCarousel(currentIndex + 1), 5500);
        };

        const stopAutoPlay = () => {
            if (autoTimer) {
                clearInterval(autoTimer);
                autoTimer = null;
            }
        };

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                updateCarousel(currentIndex - 1);
                startAutoPlay();
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                updateCarousel(currentIndex + 1);
                startAutoPlay();
            });
        }

        tabBtns.forEach((btn, idx) => {
            btn.addEventListener('click', () => {
                updateCarousel(idx);
                startAutoPlay();
            });
        });

        promoCarousel.addEventListener('mouseenter', stopAutoPlay);
        promoCarousel.addEventListener('mouseleave', startAutoPlay);
        promoCarousel.addEventListener('focusin', stopAutoPlay);
        promoCarousel.addEventListener('focusout', startAutoPlay);

        updateCarousel(0);
        startAutoPlay();
    }
});
