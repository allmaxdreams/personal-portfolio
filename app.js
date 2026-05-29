document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // ==========================================================================
    // MOBILE NAV MENU TOGGLE
    // ==========================================================================
    const mobileNavToggle = document.getElementById('mobile-nav-toggle');
    const mainNav = document.getElementById('main-nav');
    const toggleIcon = mobileNavToggle ? mobileNavToggle.querySelector('i') : null;

    if (mobileNavToggle && mainNav) {
        mobileNavToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            
            // Toggle between hamburger and close icons if lucide is available
            if (toggleIcon && typeof lucide !== 'undefined') {
                const isOpened = mainNav.classList.contains('active');
                toggleIcon.setAttribute('data-lucide', isOpened ? 'x' : 'menu');
                lucide.createIcons();
            }
        });

        // Close mobile nav when clicking a nav link
        const navLinks = mainNav.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('active');
                if (toggleIcon && typeof lucide !== 'undefined') {
                    toggleIcon.setAttribute('data-lucide', 'menu');
                    lucide.createIcons();
                }
            });
        });
    }

    // ==========================================================================
    // SCROLL REVEAL (INTERSECTION OBSERVER)
    // ==========================================================================
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    if ('IntersectionObserver' in window && revealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    // Stop observing once animated
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    } else {
        // Fallback for older browsers
        revealElements.forEach(element => element.classList.add('active'));
    }

    // ==========================================================================
    // DYNAMIC TILT EFFECT (PREMIUM UX)
    // ==========================================================================
    const tiltCards = document.querySelectorAll('.about-card, .project-card, .visual-card-wrapper');
    
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // x coordinate inside element
            const y = e.clientY - rect.top;  // y coordinate inside element
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Calculate tilt angle (max 6 degrees)
            const rotateX = ((centerY - y) / centerY) * 6;
            const rotateY = ((x - centerX) / centerX) * 6;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
            card.style.transition = 'none';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
            card.style.transition = 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        });
    });

    // ==========================================================================
    // METRICS COUNT-UP ANIMATION
    // ==========================================================================
    const animateCounters = () => {
        const duration = 2500; // 2.5 seconds for animation

        // Standard numerical counters (e.g. Reach)
        const counters = document.querySelectorAll('.counter');
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const startTime = performance.now();

            const updateValue = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Ease out cubic
                const ease = 1 - Math.pow(1 - progress, 3);
                const currentVal = Math.floor(ease * target);

                if (currentVal >= 1000000) {
                    counter.innerText = (currentVal / 1000000).toFixed(1) + 'M+';
                } else if (currentVal >= 1000) {
                    counter.innerText = (currentVal / 1000).toFixed(0) + 'k+';
                } else {
                    counter.innerText = currentVal + '+';
                }

                if (progress < 1) {
                    requestAnimationFrame(updateValue);
                }
            };
            requestAnimationFrame(updateValue);
        });

        // Percentage counters (e.g. Engagement)
        const percentageCounters = document.querySelectorAll('.counter-pct');
        percentageCounters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const startTime = performance.now();

            const updateValue = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Ease out cubic
                const ease = 1 - Math.pow(1 - progress, 3);
                const currentVal = Math.floor(ease * target);

                counter.innerText = '+' + currentVal + '%';

                if (progress < 1) {
                    requestAnimationFrame(updateValue);
                }
            };
            requestAnimationFrame(updateValue);
        });
    };

    // Trigger counters after a small initial load delay
    setTimeout(animateCounters, 300);

    // ==========================================================================
    // CONTACT FORM HANDLING
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm && formStatus) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnContent = submitBtn.innerHTML;
            
            // Show loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span>Надсилання...</span><div class="loader"></div>';
            
            // Simulate API request (since it's static)
            setTimeout(() => {
                // Success feedback
                formStatus.className = 'form-status success';
                formStatus.innerText = 'Дякую! Ваш запит успішно надіслано. Я зв\'яжуся з вами найближчим часом.';
                
                // Clear form
                contactForm.reset();
                
                // Reset button state
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnContent;
                
                // Clear success message after 5 seconds
                setTimeout(() => {
                    formStatus.innerText = '';
                    formStatus.className = 'form-status';
                }, 5000);
            }, 1500);
        });
    }

    // Add dynamic CSS loader on-the-fly for form submit
    const styleSheet = document.createElement("style");
    styleSheet.innerText = `
        .loader {
            border: 2px solid rgba(255,255,255,0.3);
            border-radius: 50%;
            border-top: 2px solid #fff;
            width: 16px;
            height: 16px;
            animation: spin 0.8s linear infinite;
        }
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(styleSheet);
});
