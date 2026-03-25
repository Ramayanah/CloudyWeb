/* =========================================================================
   PREMIUM CA FIRM WEBSITE - ORGANIC FLUID JS LOGIC
   ========================================================================= */

document.addEventListener('DOMContentLoaded', () => {

    /* -----------------------------------------------------------------------
       1. FLOATING NAVBAR SCROLL EFFECT
       ----------------------------------------------------------------------- */
    const navbar = document.querySelector('.navbar');
    
    const handleScroll = () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
  
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
  
    /* -----------------------------------------------------------------------
       2. MOBILE MENU TOGGLE
       ----------------------------------------------------------------------- */
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
  
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            navToggle.classList.toggle('open');
        });
    }
  
    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(item => {
        item.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                navToggle.classList.remove('open');
            }
        });
    });
  
    /* -----------------------------------------------------------------------
       3. "FLOAT FROM SPACE" RANDOM DIRECTIONAL ENTRANCE ANIMATIONS
       ----------------------------------------------------------------------- */
    const revealElements = document.querySelectorAll('.reveal');
    const directions = ['from-left', 'from-right', 'from-bottom'];
    
    // Assign a random entry direction to each element, breaking grid monotony
    revealElements.forEach((el, index) => {
        // Special logic: center text always comes from bottom, cards stagger from sides
        if (el.tagName === 'H1' || el.tagName === 'H2' || el.tagName === 'P') {
            el.classList.add('from-bottom');
        } else {
            // cycle through directions or pick randomly, alternating sides is nice
            const dir = directions[index % directions.length];
            el.classList.add(dir);
        }
    });

    const revealOptions = {
        root: null, // viewport
        rootMargin: '0px 0px -10% 0px',
        threshold: 0.1 // trigger when 10% is visible
    };
  
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // To avoid CSS specificity overriding dynamic parallax, we add a hard delay
                // before finalizing the active class. 
                setTimeout(() => {
                    entry.target.classList.add('active');
                }, 50);
                
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);
  
    revealElements.forEach(el => revealObserver.observe(el));

    /* -----------------------------------------------------------------------
       4. SERVICES CATEGORY FILTERING (Fluid Tabs)
       ----------------------------------------------------------------------- */
    const categoryTabs = document.querySelectorAll('.category-tab');
    const serviceCapsules = document.querySelectorAll('.service-capsule');

    if (categoryTabs.length > 0 && serviceCapsules.length > 0) {
        categoryTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                categoryTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');

                const targetCategory = tab.getAttribute('data-target');

                serviceCapsules.forEach(capsule => {
                    // Start fading out
                    capsule.classList.remove('active');
                    
                    setTimeout(() => {
                        capsule.style.display = 'none'; 
                        const capsuleCategory = capsule.getAttribute('data-category');

                        if (targetCategory === 'all' || capsuleCategory === targetCategory) {
                            capsule.style.display = 'flex';
                            
                            // Re-randomize direction for fun organic feel
                            capsule.classList.remove('from-left', 'from-right', 'from-bottom');
                            capsule.classList.add(directions[Math.floor(Math.random() * directions.length)]);
                            
                            void capsule.offsetWidth; // Force reflow
                            capsule.classList.add('active');
                        }
                    }, 400); // Wait for CSS transition out before toggling display
                });
            });
        });
    }

    /* -----------------------------------------------------------------------
       5. SUBTLE PARALLAX FLOATING ON CARDS 
       ----------------------------------------------------------------------- */
    const floatCards = document.querySelectorAll('.capsule-card, .service-capsule, .testimonial-item');
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                // Only on desktop to avoid weird mobile jumping
                if (window.innerWidth > 1024) {
                    const scrolled = window.scrollY;
                    floatCards.forEach((card, i) => {
                        // calculate offset based on scroll relative to element top
                        const rect = card.getBoundingClientRect();
                        // only parallax if in viewport
                        if (rect.top < window.innerHeight && rect.bottom > 0) {
                            const offset = (window.innerHeight - rect.top) * (i % 2 === 0 ? -0.05 : 0.05);
                            card.style.transform = `translateY(${offset}px)`;
                        }
                    });
                } else {
                    // Clean transforms on mobile stack
                    floatCards.forEach(card => card.style.transform = '');
                }
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
});
