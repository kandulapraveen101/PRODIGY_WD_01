/* ==========================================================================
   AETHERIA AI - NEXT-GEN RESPONSIVE PLATFORM
   INTERACTIVE NAVIGATION MENU & LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // DOM Element References
    const navbar = document.getElementById('main-navbar');
    const scrollProgress = document.getElementById('scroll-progress');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    const themeToggleBtn = document.getElementById('theme-toggle');
    const hamburgerBtn = document.getElementById('hamburger-toggle');
    const navMenu = document.getElementById('nav-menu');
    const blurSlider = document.getElementById('blur-slider');
    const blurVal = document.getElementById('blur-val');
    const colorDots = document.querySelectorAll('.color-dot');
    const currentNavStateText = document.getElementById('current-nav-state');
    const presetGlassBtn = document.getElementById('preset-glass');
    const presetMinimalBtn = document.getElementById('preset-minimal');
    const presetGradientBtn = document.getElementById('preset-gradient');
    const contactForm = document.getElementById('contact-form');
    const copyRepoBadge = document.getElementById('copy-repo-badge');
    const toastContainer = document.getElementById('toast-container');

    /* --------------------------------------------------------------------------
       1. SCROLL INTERACTION & NAVIGATION BAR STATE TRANSFORMATION
       -------------------------------------------------------------------------- */
    function handleScroll() {
        const scrollY = window.scrollY;
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progressPercentage = (scrollY / totalHeight) * 100;

        // Update top scroll progress bar indicator
        if (scrollProgress) {
            scrollProgress.style.width = `${progressPercentage}%`;
        }

        // Change Navbar Color & Background Style on Scroll
        if (scrollY > 40) {
            navbar.classList.add('scrolled');
            if (currentNavStateText) {
                currentNavStateText.textContent = `Scrolled Glass State (${Math.round(scrollY)}px scrolled)`;
            }
        } else {
            navbar.classList.remove('scrolled');
            if (currentNavStateText) {
                currentNavStateText.textContent = 'Default Top State (Transparent)';
            }
        }
    }

    // Attach optimized scroll listener
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial execution

    /* --------------------------------------------------------------------------
       2. ACTIVE SECTION TRACKING (INTERSECTION OBSERVER)
       -------------------------------------------------------------------------- */
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const currentId = entry.target.getAttribute('id');
                updateActiveNavLink(currentId);
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    function updateActiveNavLink(activeSectionId) {
        navLinks.forEach(link => {
            const sectionTarget = link.getAttribute('data-section');
            if (sectionTarget === activeSectionId) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    /* --------------------------------------------------------------------------
       3. SMOOTH NAVIGATION LINK CLICK & MOBILE DRAWER TOGGLE
       -------------------------------------------------------------------------- */
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Close mobile menu if active
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    hamburgerBtn.classList.remove('active');
                }

                // Smooth scroll offset adjustment for fixed navbar height
                const navHeight = navbar.offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - navHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Hamburger Mobile Menu Toggle
    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener('click', () => {
            hamburgerBtn.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    /* --------------------------------------------------------------------------
       4. DARK / LIGHT THEME TOGGLE
       -------------------------------------------------------------------------- */
    // Check saved theme preference or default to dark
    const savedTheme = localStorage.getItem('aetheria-theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('aetheria-theme', newTheme);
            showToast(`Switched to ${newTheme.toUpperCase()} theme`, 'info');
        });
    }

    /* --------------------------------------------------------------------------
       5. LIVE NAVBAR PLAYGROUND & STYLE CUSTOMIZER
       -------------------------------------------------------------------------- */
    // Glass Blur Slider
    if (blurSlider && blurVal) {
        blurSlider.addEventListener('input', (e) => {
            const val = e.target.value;
            blurVal.textContent = `${val}px`;
            document.documentElement.style.setProperty('--blur-strength', `${val}px`);
        });
    }

    // Color Accent Switcher
    colorDots.forEach(dot => {
        dot.addEventListener('click', () => {
            colorDots.forEach(d => d.classList.remove('active'));
            dot.classList.add('active');
            const newColor = dot.getAttribute('data-color');
            document.documentElement.style.setProperty('--accent-color', newColor);
            document.documentElement.style.setProperty('--accent-hover', adjustColor(newColor, -20));
            showToast(`Accent color updated!`, 'success');
        });
    });

    // Preset Style Buttons
    if (presetGlassBtn && presetMinimalBtn && presetGradientBtn) {
        const presets = [presetGlassBtn, presetMinimalBtn, presetGradientBtn];

        presetGlassBtn.addEventListener('click', () => {
            setActivePreset(presetGlassBtn, presets);
            navbar.className = 'navbar scrolled preset-glass';
            showToast('Preset: Floating Glass Navbar', 'info');
        });

        presetMinimalBtn.addEventListener('click', () => {
            setActivePreset(presetMinimalBtn, presets);
            navbar.className = 'navbar scrolled';
            showToast('Preset: Minimal Clean Border', 'info');
        });

        presetGradientBtn.addEventListener('click', () => {
            setActivePreset(presetGradientBtn, presets);
            navbar.className = 'navbar scrolled';
            document.documentElement.style.setProperty('--accent-color', '#ec4899');
            showToast('Preset: Vibrant Pink Gradient', 'info');
        });
    }

    function setActivePreset(selected, group) {
        group.forEach(btn => btn.classList.remove('active'));
        selected.classList.add('active');
    }

    // Color adjustment helper function
    function adjustColor(hex, amount) {
        let usePound = false;
        if (hex[0] == "#") {
            hex = hex.slice(1);
            usePound = true;
        }
        let num = parseInt(hex, 16);
        let r = (num >> 16) + amount;
        if (r > 255) r = 255; else if (r < 0) r = 0;
        let b = ((num >> 8) & 0x00FF) + amount;
        if (b > 255) b = 255; else if (b < 0) b = 0;
        let g = (num & 0x0000FF) + amount;
        if (g > 255) g = 255; else if (g < 0) g = 0;
        return (usePound ? "#" : "") + (g | (b << 8) | (r << 16)).toString(16).padStart(6, '0');
    }

    /* --------------------------------------------------------------------------
       6. HERO STATS ANIMATED COUNTER
       -------------------------------------------------------------------------- */
    const statNumbers = document.querySelectorAll('.stat-number');
    let animated = false;

    function animateStats() {
        if (animated) return;
        const heroSection = document.getElementById('hero');
        const rect = heroSection.getBoundingClientRect();

        if (rect.top <= window.innerHeight && rect.bottom >= 0) {
            animated = true;
            statNumbers.forEach(counter => {
                const target = parseFloat(counter.getAttribute('data-target'));
                const duration = 1500; // ms
                const steps = 40;
                const stepTime = duration / steps;
                let current = 0;
                const increment = target / steps;

                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        counter.textContent = target % 1 === 0 ? target : target.toFixed(1);
                        clearInterval(timer);
                    } else {
                        counter.textContent = current % 1 === 0 ? Math.floor(current) : current.toFixed(1);
                    }
                }, stepTime);
            });
        }
    }

    window.addEventListener('scroll', animateStats);
    animateStats(); // Initial check

    /* --------------------------------------------------------------------------
       7. CONTACT FORM SUBMISSION HANDLER
       -------------------------------------------------------------------------- */
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('✨ Message submitted successfully! Thank you.', 'success');
            contactForm.reset();
        });
    }

    /* --------------------------------------------------------------------------
       8. URL BADGE COPY TO CLIPBOARD
       -------------------------------------------------------------------------- */
    if (copyRepoBadge) {
        copyRepoBadge.addEventListener('click', () => {
            const siteUrl = 'https://aetheria.cloud';
            navigator.clipboard.writeText(siteUrl).then(() => {
                showToast(`Copied site URL: "${siteUrl}" to clipboard!`, 'success');
            }).catch(() => {
                showToast(`URL: ${siteUrl}`, 'info');
            });
        });
    }

    /* --------------------------------------------------------------------------
       9. TOAST NOTIFICATION UTILITY
       -------------------------------------------------------------------------- */
    function showToast(message, type = 'info') {
        if (!toastContainer) return;

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;

        const iconClass = type === 'success' ? 'fa-circle-check' : 'fa-circle-info';
        toast.innerHTML = `
            <i class="fa-solid ${iconClass}" style="color: ${type === 'success' ? '#10b981' : '#6366f1'};"></i>
            <span>${message}</span>
        `;

        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(100%)';
            toast.style.transition = 'all 0.3s ease';
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, 3500);
    }
});
